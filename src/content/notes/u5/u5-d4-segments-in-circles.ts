import type { TopicNotes } from "@/lib/content/notes-types";
import { chordSegments, r, secantSegments, tangentSecantSegments } from "@/content/lessons/u5/diagrams";

export const notes: TopicNotes = {
  id: "u5-d4-segments-in-circles",
  unitId: "u5",
  title: "Segments in Circles",
  subtitle: r`When lines cross a circle, the lengths they cut off multiply to the same answer.`,
  bigIdea: r`Draw two lines through the same point and across a circle. The lengths of the pieces change as you move the lines, but one **product** of lengths stays the same. This gives you three rules: chord-chord, secant-secant and tangent-secant. Each rule turns a picture with a missing length into an equation you can solve.`,
  before: ["f-geometry-basics", "f-solving-equations", "f-factoring", "f-quadratics", "f-right-triangles"],
  videos: [
    {
      youtubeId: "KFV70dj5OMw",
      title: "Power Theorems - Chords, Secants & Tangents - Circle Theorems - Geometry",
      seconds: 1380,
      why: r`A video on the power theorems for chords, secants and tangents. It covers the same three rules as these notes: see **Rule 1: two chords**, **Rule 2: two secants** and **Rule 3: a tangent and a secant**.`,
    },
    {
      youtubeId: "Bczg2VIDfhE",
      title: "Circles - Chords, Radius & Diameter - Basic Introduction - Geometry",
      seconds: 1043,
      why: r`A basic introduction to chords, radius and diameter. It is a gentler start for the words in **The words you need**.`,
    },
    {
      youtubeId: "XWqP9T7-HXM",
      title: "Tangent Lines & Secant Lines of Circles, Walk Around Problem - Geometry",
      seconds: 1156,
      why: r`A video on tangent lines and secant lines of circles. It goes with **Tangent facts you also need** and **Rule 3: a tangent and a secant**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this topic is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Take a point and draw straight lines from it through a circle. Measure the pieces of each line. Now multiply some of those pieces together. No matter which lines you draw through that point, the product comes out the same. Mathematicians call this constant product the **power of the point**.`,
        },
        {
          type: "list",
          items: [
            r`The point can be **inside** the circle (where two chords cross) or **outside** it (where two lines leave from one spot).`,
            r`There are three cases, and each gives one equation: **chord-chord**, **secant-secant** and **tangent-secant**.`,
            r`The equations are short. The skill is to read the picture, decide which pieces to multiply, and then solve the equation. (Words like equation and quadratic are explained in **The words you need**.)`,
            r`This is a regular question type on Mr. Gloade's Unit 5 test and on the EOC (the NC end-of-course exam).`,
          ],
        },
        {
          type: "text",
          text: r`You will need to multiply, solve equations such as $4x=60$, and sometimes factor a quadratic. The notes linked in "read first" cover those, and each step is explained again below. Read the words section next, because every later section uses those words.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Circle and center",
          meaning: r`A **circle** is every point that is the same distance from one fixed point, called the **center**.`,
          example: r`A coin's rim is a circle. Its middle is the center.`,
        },
        {
          type: "term",
          term: "Segment",
          meaning: r`A **segment** is a piece of a straight line with two end points. It has a length you can measure.`,
          example: r`A segment from point $A$ to point $B$ is written $AB$, and its length is also written $AB$.`,
        },
        {
          type: "term",
          term: "Chord",
          meaning: r`A **chord** is a segment whose two end points are both on the circle.`,
          example: r`Draw two points on a circle and join them with a straight edge. That is a chord.`,
        },
        {
          type: "term",
          term: "Secant",
          meaning: r`A **secant** is a line that cuts through a circle and touches it at **two** points. The part of a secant inside the circle is a chord.`,
          example: r`A ruler laid across a plate, crossing the rim twice, is a secant.`,
        },
        {
          type: "term",
          term: "Tangent and point of tangency",
          meaning: r`A **tangent** is a line that touches a circle at exactly **one** point and does not go inside. That one point is the **point of tangency**.`,
          example: r`A ruler laid against the side of a plate, touching the rim once, is a tangent.`,
        },
        {
          type: "term",
          term: "External point",
          meaning: r`A point that is **outside** the circle. In two of the three rules, the lines leave from an external point.`,
          example: r`In the secant picture below, the point $P$ is the external point.`,
        },
        {
          type: "term",
          term: "Outside part and whole secant",
          meaning: r`The **outside part** of a secant is the piece from the external point to the first place it meets the circle. The **whole secant** runs from the external point to the **far** place where it leaves the circle. So whole secant $=$ outside part $+$ inside part.`,
          example: r`If the outside part is $5$ and the inside part (the chord) is $7$, the whole secant is $5+7=12$.`,
        },
        {
          type: "term",
          term: "Product",
          meaning: r`The answer to a multiplication. "The product of $6$ and $10$" is $6\cdot 10=60$. The dot $\cdot$ means multiply.`,
          example: r`The product of $4$ and $5$ is $20$.`,
        },
        {
          type: "term",
          term: "Length cannot be negative",
          meaning: r`A distance is $0$ or more, and a real segment has length more than $0$. Any negative answer for a length is **rejected** (thrown out).`,
          example: r`If an equation gives $x=9$ or $x=-16$, only $x=9$ can be a length.`,
        },
      ],
    },
    {
      id: "words-algebra",
      title: "Algebra words used in this topic",
      blocks: [
        {
          type: "term",
          term: "Variable and equation",
          meaning: r`A **variable** is a letter, such as $x$, that stands for a number you do not know yet. An **equation** is two quantities joined by $=$. Solving it means finding the number that makes it true.`,
          example: r`In $4x=60$, the letter $x$ is the unknown. Here $4x$ means $4\cdot x$. The answer is $x=15$, because $4\cdot 15=60$.`,
        },
        {
          type: "term",
          term: "Squared",
          meaning: r`A number **squared** is that number times itself. It is written with a small raised $2$. The reverse is the **square root**.`,
          example: r`$12^2=12\cdot 12=144$, so the square root of $144$ is $12$.`,
        },
        {
          type: "term",
          term: "Distribute",
          meaning: r`To **distribute** is to multiply the number in front of brackets by **every** term inside.`,
          example: r`$5(5+x)=5\cdot 5+5\cdot x=25+5x$.`,
        },
        {
          type: "term",
          term: "Quadratic, factor and root",
          meaning: r`A **quadratic** equation has an $x^2$ term. To **factor** it is to rewrite it as two brackets multiplied together. A **root** is a number that solves the equation.`,
          example: r`$x^2+3x-40=0$ factors into $(x+8)(x-5)=0$. Its roots are $-8$ and $5$.`,
        },
        {
          type: "term",
          term: "Radius and hypotenuse",
          meaning: r`The **radius** is a segment from the center to the circle. In a triangle with a right angle (a square corner), the **hypotenuse** is the longest side, the one across from the right angle.`,
          example: r`A circle with radius $6$ has every point $6$ away from its center.`,
        },
        {
          type: "term",
          term: "Pythagorean theorem",
          meaning: r`In a right triangle, the longest side squared equals the other two sides squared and added.`,
          example: r`Sides $3$, $4$ and $5$: $5^2=25$ and $3^2+4^2=9+16=25$.`,
        },
        {
          type: "term",
          term: "Arc",
          meaning: r`An **arc** is a piece of the circle itself, like a bent part of the rim.`,
          example: r`Cut a pizza along two lines from the middle. The crust between the cuts is an arc.`,
        },
      ],
    },
    {
      id: "picture-three-cases",
      title: "The picture: three cases",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture before the rule. Each case below shows which pieces get multiplied. The interactive figure lets you move the point and watch the products stay equal while the pieces change.`,
        },
        {
          type: "visual",
          visual: {
            kind: "circle-segments",
            props: { case: "chord-chord" },
            caption: r`Two chords crossing inside the circle. Drag the crossing point: the pieces change, the two products stay equal.`,
          },
        },
        {
          type: "table",
          headers: ["Case", "Where the lines meet", "What you multiply", "Rule"],
          rows: [
            [r`**Chord-chord**`, r`Inside the circle`, r`The two pieces of one chord, and the two pieces of the other chord`, r`$a\cdot b=c\cdot d$`],
            [r`**Secant-secant**`, r`Outside the circle`, r`For each secant: outside part times whole secant`, r`$a(a+b)=c(c+d)$`],
            [r`**Tangent-secant**`, r`Outside the circle`, r`Tangent times itself, and outside part times whole secant`, r`$a^2=b(b+c)$`],
          ],
          caption: r`The same idea three times: build a product for each line, set the products equal.`,
        },
      ],
    },
    {
      id: "rule-chords",
      title: "Rule 1: two chords crossing inside a circle",
      blocks: [
        {
          type: "text",
          text: r`When two chords cross, the crossing point cuts each chord into two pieces. In the figure, chord $AC$ is cut into pieces $6$ and $10$, and chord $BD$ is cut into pieces $4$ and $x$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: chordSegments({ ae: "6", ec: "10", be: "4", ed: "x" }),
            caption: r`Chord $AC$ has pieces $6$ and $10$. Chord $BD$ has pieces $4$ and $x$. The figure is not drawn to scale.`,
          },
        },
        {
          type: "equation",
          name: "Chord-chord product",
          latex: r`a\cdot b = c\cdot d`,
          inWords: r`Multiply the two pieces of one chord. Multiply the two pieces of the other chord. The two products are equal.`,
          symbols: [
            { symbol: "a", meaning: r`The length of one piece of the first chord.` },
            { symbol: "b", meaning: r`The length of the other piece of the **same** first chord.` },
            { symbol: "c", meaning: r`The length of one piece of the second chord.` },
            { symbol: "d", meaning: r`The length of the other piece of the **same** second chord.` },
            { symbol: r`\cdot`, meaning: r`A dot between two numbers means multiply.` },
            { symbol: "=", meaning: r`Equals: the left product has the same value as the right product.` },
          ],
          use: r`Use it when two chords cross **inside** a circle. Multiply the pieces **within** each chord, never across chords. All lengths are positive.`,
          example: r`Pieces $6$ and $10$ on one chord, and $4$ and $x$ on the other. Write $6\cdot 10=4\cdot x$. Multiply the left side: $6\cdot 10=60$. So $60=4x$. Divide both sides by $4$: $x=60\div 4=15$.`,
          formulaId: "u5.chord-chord-product",
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why the rule works.** Chords $AC$ and $BD$ cross at $E$. Join $A$ to $B$ and $D$ to $C$. Triangles $AEB$ and $DEC$ have two equal angles. The angles at $E$ are equal because they are opposite each other. The angle at $A$ and the angle at $D$ are equal because both look at the same arc $BC$. Two equal angles make the triangles the same shape, so matching sides have equal ratios: $\dfrac{AE}{DE}=\dfrac{BE}{CE}$. Multiplying both sides by $DE\cdot CE$ gives $AE\cdot CE=BE\cdot DE$. That is piece times piece on each chord.`,
        },
      ],
      subsections: [
        {
          id: "solve-for-missing-piece",
          title: "Solving for the missing piece",
          blocks: [
            {
              type: "text",
              text: r`Most chord problems give three pieces and ask for the fourth. Solve $a\cdot b=c\cdot x$ for $x$ by dividing both sides by $c$. Dividing both sides by the same number keeps the equation true.`,
            },
            {
              type: "equation",
              name: "Missing piece of a chord",
              latex: r`x = \dfrac{a\cdot b}{c}`,
              inWords: r`The missing piece equals the product of the two pieces on the other chord, divided by the known piece of this chord.`,
              symbols: [
                { symbol: "x", meaning: r`The missing piece, on the same chord as $c$.` },
                { symbol: "a,\\ b", meaning: r`The two pieces of the other chord.` },
                { symbol: "c", meaning: r`The known piece on the chord that contains $x$. It cannot be $0$, because you cannot divide by $0$.` },
                { symbol: r`\dfrac{\ }{\ }`, meaning: r`A fraction bar means divide: top divided by bottom.` },
              ],
              use: r`Use it after you have set up $a\cdot b=c\cdot x$ and want the number quickly. The setup step is still the important one.`,
              example: r`Pieces $12$ and $8$ on one chord, and $10$ and $x$ on the other. $x=\dfrac{12\cdot 8}{10}=\dfrac{96}{10}=9.6$.`,
            },
          ],
        },
      ],
    },
    {
      id: "rule-secants",
      title: "Rule 2: two secants from one outside point",
      blocks: [
        {
          type: "text",
          text: r`Now the lines meet **outside** the circle at an external point $P$. Each secant has an outside part (from $P$ to the near edge of the circle) and an inside part (the chord). The rule uses the **whole** secant, from $P$ to the far edge.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: secantSegments({ out1: "5", in1: "x", out2: "6", in2: "4" }),
            caption: r`Two secants from $P$. First secant: outside part $5$, inside part $x$. Second secant: outside part $6$, inside part $4$.`,
          },
        },
        {
          type: "equation",
          name: "Secant-secant product",
          latex: r`a\,(a+b) = c\,(c+d)`,
          inWords: r`Outside part times whole secant, for the first secant, equals outside part times whole secant, for the second secant.`,
          symbols: [
            { symbol: "a", meaning: r`The outside part of the first secant.` },
            { symbol: "b", meaning: r`The inside part (the chord) of the first secant.` },
            { symbol: "a+b", meaning: r`The **whole** first secant: outside part plus inside part.` },
            { symbol: "c", meaning: r`The outside part of the second secant.` },
            { symbol: "d", meaning: r`The inside part (the chord) of the second secant.` },
            { symbol: "c+d", meaning: r`The **whole** second secant.` },
            { symbol: "( \\ )", meaning: r`Parentheses group a sum. The number in front multiplies the **whole** sum.` },
          ],
          use: r`Use it when two secants leave the same external point. The outside part must be multiplied by the whole secant, not by the inside part alone.`,
          example: r`First secant: outside $5$, inside $x$. Second secant: outside $6$, inside $4$. Write $5(5+x)=6(6+4)$. The right side is $6\cdot 10=60$. So $5(5+x)=60$. Divide both sides by $5$: $5+x=12$. Subtract $5$: $x=7$.`,
          formulaId: "u5.secant-secant-product",
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why the rule works.** Join the end points to make two triangles that share the angle at $P$. Each also has an angle that sees the same arc, so they are the same shape. Their matching sides are in equal ratio. Multiplying both sides of the ratio equation by the bottom numbers (cross-multiplying) gives outside part times whole secant on each side. The chord-chord rule works the same way, with the lines meeting inside instead.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Use the **whole** secant, not just the inside chord. Writing $5\cdot x$ instead of $5(5+x)$ is the most common mistake on this topic. Before you write the equation, label each secant with its outside part and its whole length.`,
        },
      ],
    },
    {
      id: "rule-tangent-secant",
      title: "Rule 3: a tangent and a secant from one outside point",
      blocks: [
        {
          type: "text",
          text: r`A tangent touches the circle once. You can picture it as a secant whose two meeting points have slid together into one. Then its outside part and its whole length are the same segment. So instead of outside times whole, the tangent gives its length times itself, which is a **square**.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: tangentSecantSegments({ tan: "12", out: "8", inside: "x" }),
            caption: r`A tangent of length $12$, and a secant from the same point with outside part $8$ and inside part $x$.`,
          },
        },
        {
          type: "equation",
          name: "Tangent-secant product",
          latex: r`a^2 = b\,(b+c)`,
          inWords: r`The tangent length times itself equals the secant's outside part times the whole secant.`,
          symbols: [
            { symbol: "a", meaning: r`The length of the tangent segment, from the external point to the point of tangency.` },
            { symbol: "a^2", meaning: r`$a$ squared: $a\cdot a$. The small raised $2$ means multiply $a$ by itself once.` },
            { symbol: "b", meaning: r`The outside part of the secant.` },
            { symbol: "c", meaning: r`The inside part (the chord) of the secant.` },
            { symbol: "b+c", meaning: r`The whole secant.` },
          ],
          use: r`Use it when one line is tangent and the other is a secant, both from the same external point. The line for $a$ must be tangent. Reject negative roots.`,
          example: r`Tangent $12$. Secant outside part $8$, inside part $x$. Write $12^2=8(8+x)$. Compute $12^2=12\cdot 12=144$. So $144=8(8+x)$. Divide both sides by $8$: $18=8+x$. Subtract $8$: $x=10$.`,
          formulaId: "u5.tangent-secant-product",
        },
        {
          type: "equation",
          name: "Inside part of the secant",
          latex: r`c = \dfrac{a^2}{b} - b`,
          inWords: r`The inside part equals the tangent squared divided by the outside part, minus the outside part.`,
          symbols: [
            { symbol: "c", meaning: r`The inside part of the secant.` },
            { symbol: "a", meaning: r`The tangent length.` },
            { symbol: "b", meaning: r`The outside part of the secant. It cannot be $0$.` },
          ],
          use: r`Use it to check an answer or to go faster. It comes from dividing $a^2=b(b+c)$ by $b$ and then subtracting $b$.`,
          example: r`$a=12$, $b=8$: $c=\dfrac{144}{8}-8=18-8=10$.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Mr. Gloade's notes say: assume that a line which looks tangent is tangent. Use the tangent-secant rule only for a line that is tangent (stated, or drawn touching the circle once).`,
        },
      ],
      subsections: [
        {
          id: "tangent-facts",
          title: "Tangent facts you also need",
          blocks: [
            {
              type: "text",
              text: r`Two more facts about tangents appear in the same problems. They are not part of the three product rules, but they help you find a tangent length.`,
            },
            {
              type: "equation",
              name: "Two tangent segments from one point",
              latex: r`PA = PB`,
              inWords: r`Two tangent segments drawn from the same outside point to the circle have equal length.`,
              symbols: [
                { symbol: "P", meaning: r`The external point both tangents start from.` },
                { symbol: "A,\\ B", meaning: r`The two points where the tangents touch the circle.` },
                { symbol: "PA,\\ PB", meaning: r`The lengths of the two tangent segments.` },
              ],
              use: r`Use it when two tangents start at one point. Set their expressions equal and solve. It does **not** apply to secants.`,
              example: r`$PA=3x+5$ and $PB=5x-9$. Set equal: $3x+5=5x-9$. Subtract $3x$: $5=2x-9$. Add $9$: $14=2x$. Divide by $2$: $x=7$. Then $PA=3(7)+5=21+5=26$.`,
              formulaId: "u5.tangent-segments-equal",
            },
            {
              type: "equation",
              name: "Tangent is perpendicular to the radius",
              latex: r`OP^2 = OT^2 + PT^2`,
              inWords: r`A tangent meets the radius at the point of tangency in a right angle, so the Pythagorean theorem holds in that triangle: the longest side $OP$, squared, equals the other two sides squared and added.`,
              symbols: [
                { symbol: "O", meaning: r`The center of the circle.` },
                { symbol: "T", meaning: r`The point of tangency.` },
                { symbol: "P", meaning: r`The external point on the tangent line.` },
                { symbol: "OT", meaning: r`The radius to the point of tangency (a leg of the right triangle).` },
                { symbol: "PT", meaning: r`The tangent segment (the other leg).` },
                { symbol: "OP", meaning: r`The distance from the center to $P$. It is the **hypotenuse** (the side across from the right angle).` },
              ],
              use: r`Use it when a tangent and a radius share the point of tangency. The right angle is at $T$.`,
              example: r`Radius $6$ and $OP=10$. Then $10^2=6^2+PT^2$, so $100=36+PT^2$. Subtract $36$: $PT^2=64$. The positive square root gives $PT=8$.`,
              formulaId: "u5.tangent-radius",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "The step-by-step method",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            r`**Find the meeting point.** Inside the circle means chord-chord. Outside means secant-secant or tangent-secant.`,
            r`**Label the pieces.** For each secant write the outside part and the whole secant. For each chord write its two pieces.`,
            r`**Say the rule in words**, as Mr. Gloade does, then write the equation. For example: "piece times piece equals piece times piece".`,
            r`**Simplify** numbers first (such as $16\cdot 40$) and keep the parentheses on any whole secant.`,
            r`**Solve.** If $x$ appears once, divide. If $x$ appears with $x^2$, move everything to one side and factor.`,
            r`**Reject negative lengths.** List both roots, then cross out any negative one and say why.`,
            r`**Answer the question asked.** If it asks for a segment such as $2x+5$, substitute $x$ back in.`,
          ],
        },
      ],
      subsections: [
        {
          id: "quadratics",
          title: "When the equation is a quadratic",
          blocks: [
            {
              type: "text",
              text: r`If the unknown appears twice, such as $12^2=x(x+7)$, distributing makes an $x^2$ term. A **quadratic** equation has an $x^2$ term. Move every term to one side so the other side is $0$, then factor.`,
            },
            {
              type: "equation",
              name: "Zero-product property",
              latex: r`(x+p)(x+q)=0 \ \Rightarrow\ x=-p \ \text{ or }\ x=-q`,
              inWords: r`If two things multiply to zero, at least one of them is zero. So set each bracket equal to zero.`,
              symbols: [
                { symbol: "x", meaning: r`The unknown length.` },
                { symbol: "p,\\ q", meaning: r`Two numbers found by factoring. They multiply to the constant term and add to the number in front of $x$.` },
                { symbol: r`\Rightarrow`, meaning: r`An arrow meaning "so" or "which gives".` },
                { symbol: "-p,\\ -q", meaning: r`The two roots (solutions). Each is the value that makes its bracket zero.` },
              ],
              use: r`Use it after factoring. A length must be positive, so you keep only a positive root.`,
              example: r`$(x+16)(x-9)=0$. Here $p=16$ and $q=-9$. Set $x+16=0$ to get $x=-16$. Set $x-9=0$ to get $x=9$. Only $9$ can be a length.`,
            },
            {
              type: "text",
              text: r`If the equation is only $x^2=$ a number, take the square root of both sides. Write $\pm$ (plus or minus), because both a positive and a negative number give the same square. Then reject the negative one.`,
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Chord-chord with a decimal answer",
          problem: r`Two chords cross inside a circle. One is cut into pieces $12$ and $8$. The other is cut into pieces $10$ and $x$. Find $x$.`,
          steps: [
            { text: r`The chords cross inside, so use chord-chord. Multiply the pieces within each chord.`, math: r`12\cdot 8 = 10\cdot x` },
            { text: r`Multiply the left side so only one product is left.`, math: r`96 = 10x` },
            { text: r`$x$ is multiplied by $10$. Divide both sides by $10$ to undo that.`, math: r`x = \dfrac{96}{10} = 9.6` },
            { text: r`Check: $10\cdot 9.6=96$ and $12\cdot 8=96$.`, math: r`96=96` },
          ],
          answer: r`$x=9.6$. An answer does not have to be a whole number.`,
        },
        {
          type: "example",
          title: "Secant-secant with a repeating decimal",
          problem: r`Two secants leave $P$. The first has outside part $18$ and inside part $x$. The second has outside part $16$ and inside part $24$. Find $x$.`,
          steps: [
            { text: r`Write outside part times whole secant for each. The first whole secant is $18+x$. The second whole secant is $16+24$.`, math: r`18(18+x) = 16(16+24)` },
            { text: r`Add inside the right bracket first, so the whole secant is one number.`, math: r`18(18+x) = 16\cdot 40` },
            { text: r`Multiply the right side.`, math: r`18(18+x) = 640` },
            { text: r`Distribute the $18$ to **both** terms in the bracket: $18\cdot 18=324$.`, math: r`324 + 18x = 640` },
            { text: r`Subtract $324$ from both sides to get $18x$ alone.`, math: r`18x = 316` },
            { text: r`Divide both sides by $18$ and simplify the fraction by $2$.`, math: r`x = \dfrac{316}{18} = \dfrac{158}{9} = 17.\overline{5}` },
            { text: r`The bar over the $5$ means $5$ repeats forever: $17.5555\ldots$. Check: $18+17.5\overline{5}=35.\overline{5}$ and $18\cdot 35.\overline{5}=640$.` },
          ],
          answer: r`$x=\dfrac{158}{9}=17.\overline{5}$ (about $17.56$). Mr. Gloade's key has the expansion written as $254+384=638$, but $16\cdot 16=256$ and $256+384=640$. His final answer is right.`,
        },
        {
          type: "example",
          title: "Tangent-secant, solving for the outside part",
          problem: r`A tangent from a point has length $x$. A secant from the same point has outside part $4$ and whole length $4+12$. Find $x$.`,
          steps: [
            { text: r`One line is tangent, so use tangent squared equals outside part times whole secant.`, math: r`x^2 = 4(4+12)` },
            { text: r`Add inside the bracket first.`, math: r`x^2 = 4\cdot 16` },
            { text: r`Multiply.`, math: r`x^2 = 64` },
            { text: r`Take the square root of both sides. Write $\pm$ because $8\cdot 8=64$ and $(-8)(-8)=64$.`, math: r`x = \pm 8` },
            { text: r`A length cannot be negative, so reject $-8$.`, math: r`x = 8` },
          ],
          answer: r`$x=8$.`,
        },
        {
          type: "example",
          title: "A quadratic from the tangent-secant rule",
          problem: r`A tangent of length $20$ and a secant leave the same point. The secant has outside part $y$ and inside part $30$. Find $y$.`,
          steps: [
            { text: r`Tangent squared equals outside part times whole secant. The whole secant is $y+30$.`, math: r`20^2 = y(y+30)` },
            { text: r`Compute $20^2=400$ and distribute $y$ to both terms.`, math: r`400 = y^2 + 30y` },
            { text: r`Subtract $400$ from both sides so one side is $0$. A quadratic must be set to zero before you factor it.`, math: r`y^2 + 30y - 400 = 0` },
            { text: r`Find two numbers that multiply to $-400$ and add to $30$. They are $40$ and $-10$, since $40\cdot(-10)=-400$ and $40+(-10)=30$.`, math: r`(y+40)(y-10) = 0` },
            { text: r`Set each bracket to zero.`, math: r`y = -40 \ \text{ or }\ y = 10` },
            { text: r`Reject $-40$ (a length cannot be negative). Check: whole secant $10+30=40$, and $10\cdot 40=400=20^2$.`, math: r`y = 10` },
          ],
          answer: r`$y=10$.`,
        },
        {
          type: "example",
          title: "The same variable in several segments",
          problem: r`Two secants leave $P$. The first has outside part $x$ and inside part $x$. The second has outside part $9$ and inside part $23$. Find $x$.`,
          steps: [
            { text: r`The first whole secant is $x+x=2x$. The second is $9+23=32$.`, math: r`x(x+x) = 9(9+23)` },
            { text: r`Simplify both brackets.`, math: r`x\cdot 2x = 9\cdot 32` },
            { text: r`Multiply $x\cdot 2x=2x^2$ and $9\cdot 32=288$.`, math: r`2x^2 = 288` },
            { text: r`Divide both sides by $2$.`, math: r`x^2 = 144` },
            { text: r`Take square roots with $\pm$, since $12\cdot 12=144$.`, math: r`x = \pm 12` },
            { text: r`Reject $-12$. Check: whole first secant is $24$, and $12\cdot 24=288=9\cdot 32$.`, math: r`x = 12` },
          ],
          answer: r`$x=12$.`,
        },
        {
          type: "example",
          title: "Asked for a length, not for x",
          problem: r`Two chords cross inside a circle. The first chord is cut into pieces $x$ and $x+3$. The second is cut into pieces $4$ and $10$. Find the length of the **first chord**.`,
          steps: [
            { text: r`Chord-chord: pieces of one chord multiplied equal pieces of the other multiplied.`, math: r`x(x+3) = 4\cdot 10` },
            { text: r`Distribute $x$ and multiply $4\cdot 10=40$.`, math: r`x^2 + 3x = 40` },
            { text: r`Subtract $40$ from both sides to make one side zero.`, math: r`x^2 + 3x - 40 = 0` },
            { text: r`Find two numbers that multiply to $-40$ and add to $3$: they are $8$ and $-5$.`, math: r`(x+8)(x-5) = 0` },
            { text: r`The roots are $-8$ and $5$. Reject $-8$ because a piece cannot be negative.`, math: r`x = 5` },
            { text: r`The question asks for the whole first chord, which is the two pieces added: $x=5$ and $x+3=8$.`, math: r`5 + 8 = 13` },
            { text: r`Check: $5\cdot 8=40$ and $4\cdot 10=40$.` },
          ],
          answer: r`The first chord has length $13$ (not $5$).`,
        },
        {
          type: "example",
          title: "Finding a tangent length first, then using it",
          problem: r`A circle has center $O$ and radius $6$. A tangent from $P$ touches the circle at $T$, and $OP=10$. A secant from $P$ has outside part $4$ and inside part $x$. Find $x$.`,
          steps: [
            { text: r`The radius $OT$ meets the tangent at a right angle, so triangle $OTP$ is a right triangle with hypotenuse $OP$.`, math: r`10^2 = 6^2 + PT^2` },
            { text: r`Compute the squares: $100=36+PT^2$. Subtract $36$ from both sides.`, math: r`PT^2 = 64` },
            { text: r`Take the positive square root, since $PT$ is a length.`, math: r`PT = 8` },
            { text: r`Now use tangent-secant with tangent $8$ and secant outside part $4$.`, math: r`8^2 = 4(4+x)` },
            { text: r`Compute $8^2=64$ and divide both sides by $4$.`, math: r`16 = 4 + x` },
            { text: r`Subtract $4$. Check: whole secant is $16$ and $4\cdot 16=64=8^2$.`, math: r`x = 12` },
          ],
          answer: r`$PT=8$ and $x=12$.`,
        },
      ],
    },
    {
      id: "examples-more",
      title: "More worked examples: named segments and two unknowns",
      blocks: [
        {
          type: "example",
          title: "Finding a segment given as an expression",
          problem: r`Two chords cross inside a circle. The first is cut into pieces $6$ and $2x-2$. The second is cut into pieces $3$ and $8$. Find the length of the piece $2x-2$.`,
          steps: [
            { text: r`Chords cross inside, so multiply the pieces within each chord.`, math: r`6(2x-2) = 3\cdot 8` },
            { text: r`Distribute the $6$ to both terms and multiply $3\cdot 8=24$.`, math: r`12x - 12 = 24` },
            { text: r`Add $12$ to both sides.`, math: r`12x = 36` },
            { text: r`Divide both sides by $12$.`, math: r`x = 3` },
            { text: r`The question asks for the piece, not $x$. Put $x=3$ into $2x-2$.`, math: r`2(3)-2 = 4` },
            { text: r`Check: $6\cdot 4=24$ and $3\cdot 8=24$.` },
          ],
          answer: r`The piece has length $4$ (not $3$).`,
        },
        {
          type: "example",
          title: "Two unknowns in one circle",
          problem: r`A tangent from $P$ has length $x$. A secant from $P$ has outside part $4$ and inside part $5$ (this inside part is a chord). Another chord crosses that chord and cuts it into pieces $2$ and $3$. The other chord is cut into pieces $6$ and $y$. Find $x$ and $y$.`,
          steps: [
            { text: r`Solve one rule at a time. First the tangent-secant rule, with whole secant $4+5=9$.`, math: r`x^2 = 4\cdot 9 = 36` },
            { text: r`Take the positive square root, since $x$ is a length.`, math: r`x = 6` },
            { text: r`Now the chord-chord rule for the crossing chords.`, math: r`2\cdot 3 = 6\cdot y` },
            { text: r`Multiply, then divide both sides by $6$.`, math: r`6 = 6y \ \Rightarrow\ y = 1` },
          ],
          answer: r`$x=6$ and $y=1$.`,
        },
      ],
    },
    {
      id: "practice-checks",
      title: "Check yourself",
      blocks: [
        {
          type: "try",
          prompt: r`Two chords cross inside a circle. One has pieces $8$ and $3$. The other has pieces $4$ and $x$. Find $x$.`,
          answer: r`$8\cdot 3=4x$, so $24=4x$ and $x=6$.`,
          hint: r`Multiply the two pieces of each chord, then set the products equal.`,
        },
        {
          type: "try",
          prompt: r`Two secants leave $P$. The first has outside part $3$ and whole length $15$. The second has outside part $5$. Find the **whole** length of the second secant.`,
          answer: r`$3\cdot 15=5\cdot w$, so $45=5w$ and $w=9$. The inside part would be $9-5=4$, but the question asks for the whole secant, so the answer is $9$.`,
          hint: r`Outside part times whole secant is the same for both secants. Here the whole lengths are given or asked for directly.`,
        },
        {
          type: "try",
          prompt: r`A tangent of length $10$ and a secant leave the same point. The secant's outside part is $4$ and its inside part is $x$. Find $x$.`,
          answer: r`$10^2=4(4+x)$, so $100=4(4+x)$. Divide by $4$: $25=4+x$. So $x=21$.`,
          hint: r`The whole secant is $4+x$. Divide both sides by $4$ before you subtract.`,
        },
        {
          type: "try",
          prompt: r`A tangent of length $x$ and a secant leave the same point. The secant has outside part $4$ and inside part $5$. Find $x$.`,
          answer: r`$x^2=4(4+5)=4\cdot 9=36$. So $x=\pm 6$, and a length cannot be negative, so $x=6$.`,
          hint: r`The whole secant is $4+5$.`,
        },
        {
          type: "try",
          prompt: r`Two chords cross. One has pieces $x$ and $x+2$. The other has pieces $3$ and $8$. Find $x$ and the length of the first chord.`,
          answer: r`$x(x+2)=24$, so $x^2+2x-24=0$ and $(x+6)(x-4)=0$. Reject $-6$, so $x=4$. The first chord is $4+6=10$. Check: $4\cdot 6=24=3\cdot 8$.`,
          hint: r`Factor: find two numbers that multiply to $-24$ and add to $2$.`,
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
            [r`Using only the inside part of a secant`, r`The rule uses outside part times the **whole** secant.`, r`Label outside part and whole length ($a$ and $a+b$) before writing.`],
            [r`Multiplying across chords (a piece of one times a piece of the other)`, r`The equal products are made **within** each chord.`, r`Put brackets around each chord's two pieces and multiply inside each bracket.`],
            [r`Keeping a negative root, such as both $x=9$ and $x=-16$`, r`A length cannot be negative.`, r`List both roots, cross out the negative one, say why.`],
            [r`Dropping the brackets, writing $5(5+x)$ as $5+x$ or $25+x$`, r`The outside part multiplies **every** term of the whole secant.`, r`Simplify inside the bracket first, then distribute to both terms.`],
            [r`Stopping at $x$ when the question asks for a segment such as $UW=2x+5$`, r`$x$ is a helper letter. The question asks for a length.`, r`Underline what is asked. Substitute $x$ back before you box the answer.`],
            [r`Using the tangent rule for a line that is not tangent`, r`Only a tangent has the form $a^2=b(b+c)$.`, r`Check that the line is stated or drawn as tangent.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Check one detail every time. When you divide by a number in front of a bracket, such as $5(5+x)=60$, you get $5+x=12$. You do **not** get $x=12$. Subtract the $5$ as a separate step.`,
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
            r`**Pick the rule from the picture.** Questions often show a circle with labels and expect you to choose between chord-chord, secant-secant and tangent-secant.`,
            r`**Linear first, then quadratic.** Early problems give $a\cdot b=c\cdot x$. Harder ones put $x$ in more than one segment, so you must factor or take a square root.`,
            r`**Reject negatives.** Mr. Gloade writes "can we have a negative length? no!" beside a rejected root. Do the same and say why.`,
            r`**Named segments.** Homework asks for a segment like $UW$ or an expression like $2x+5$. Find $x$, then compute the segment.`,
            r`**Mixed figures.** Some figures have two unknowns, such as a tangent $x$ and a chord $y$ in the same circle. Solve one rule at a time.`,
            r`**Not to scale.** Figures are drawn roughly. Trust the labels, not how long the segment looks.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "What to remember"],
    rows: [
      [r`**Chord-chord** (cross inside)`, r`$a\cdot b=c\cdot d$`, r`Multiply the two pieces **within** each chord.`],
      [r`**Secant-secant** (meet outside)`, r`$a(a+b)=c(c+d)$`, r`Outside part times **whole** secant, for each line.`],
      [r`**Tangent-secant** (meet outside)`, r`$a^2=b(b+c)$`, r`Tangent squared equals outside part times whole secant.`],
      [r`**Two tangents from one point**`, r`$PA=PB$`, r`Equal lengths. Set the expressions equal and solve.`],
      [r`**Tangent and radius**`, r`$OP^2=OT^2+PT^2$`, r`The right angle is at the point of tangency; $OP$ is the hypotenuse.`],
      [r`**Quadratic case**`, r`Move everything to one side, factor, set each bracket to $0$`, r`Reject any negative root. Use $\pm$ with square roots, then reject the negative.`],
      [r`**Answer the question**`, r`Substitute $x$ back`, r`If it asks for a segment (such as $2x+5$ or a whole chord), compute that.`],
    ],
    caption: r`Build a product for each line through the point, set the products equal, solve, and keep only positive lengths.`,
  },
  practice: [
    "u5.segments-in-circles.chord-chord",
    "u5.segments-in-circles.secant-tangent",
    "u5.tangent-properties.length",
    "u5.tangent-properties.two-tangents",
  ],
};
