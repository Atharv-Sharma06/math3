import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-right-triangles",
  unitId: "f",
  title: "Right Triangles and Trigonometry",
  subtitle: "How the sides and angles of a right triangle are tied together.",
  bigIdea:
    "A **right triangle** is a triangle with one square corner, and its three sides always obey the **Pythagorean theorem**. Two special right triangles have side lengths you can write down without a calculator, and the ratios **sine, cosine and tangent** connect an angle to the sides. You need this in Math 3 for slant heights and distances (Unit 4) and for the unit circle and trig models (Unit 7).",
  before: ["f-fractions", "f-exponents-roots", "f-variables-expressions", "f-solving-equations", "f-geometry-basics"],
  videos: [
    {
      youtubeId: "QM1T6eL8t48",
      title: "Trigonometry - How To Solve Right Triangles",
      seconds: 617,
      why: "Watch this to see right triangles solved with trigonometry, step by step. It matches the sections **Sine, cosine and tangent** and **Finding a missing side or angle**.",
    },
    {
      youtubeId: "pbf4lcJhIfI",
      title: "Pythagorean Theorem - Basic Introduction",
      seconds: 734,
      why: "Watch this for a basic introduction to the Pythagorean theorem. It matches the section **The Pythagorean theorem**.",
    },
    {
      youtubeId: "uyKvSe6Ltgs",
      title: "Angle of Elevation and Depression Word Problems Trigonometry, Finding Sides, Angles, Right Triangles",
      seconds: 633,
      why: "Watch this to practice word problems that use angles of elevation and depression. It matches the section **Angles of elevation and depression**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What right triangles are and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose a ladder leans against a wall. The wall is straight up, the ground is flat, so the wall and the ground meet at a square corner. The ladder, the wall and the ground make a triangle with that square corner. If you know how far the foot of the ladder is from the wall and how high it reaches, you can work out how long the ladder is, and the angle it makes with the ground.",
        },
        {
          type: "list",
          items: [
            "A **right triangle** has one **right angle**, a square corner of exactly $90^\\circ$.",
            "Its three sides are tied together by one equation, the **Pythagorean theorem**.",
            "Its angles are tied to its side lengths by three ratios called **sine, cosine and tangent**. This subject is called **trigonometry**.",
            "Heights, distances and slopes in the real world are often found by building a right triangle around them.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will use these ideas to find the slant height of a cone, the distance between two points, and the coordinates of a point on the unit circle.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Right angle",
          meaning: "A square corner. It measures $90^\\circ$. The symbol ${}^\\circ$ means **degrees**, a unit for measuring angles. A small square drawn in the corner marks it.",
          example: "The corner of a sheet of paper is a right angle.",
        },
        {
          type: "term",
          term: "Hypotenuse",
          meaning: "The side **across from** the right angle. It is always the **longest** side of a right triangle.",
          example: "On the ladder, the ladder itself is the hypotenuse.",
        },
        {
          type: "term",
          term: "Legs",
          meaning: "The two sides that **form** the right angle. They are shorter than the hypotenuse.",
          example: "On the ladder, the wall and the ground are the legs.",
        },
        {
          type: "term",
          term: "Square root",
          meaning: "A number that gives the first number when multiplied by itself. The sign $\\sqrt{\\ \\ }$ asks for the positive one. See the notes on exponents and roots.",
          example: "$\\sqrt{49}=7$ because $7\\cdot7=49$.",
        },
        {
          type: "term",
          term: "Acute angle",
          meaning: "An angle smaller than $90^\\circ$. The angles of a triangle add up to $180^\\circ$, so a right triangle has two acute angles that add up to $90^\\circ$.",
          example: "If one acute angle is $35^\\circ$, the other is $90^\\circ-35^\\circ=55^\\circ$.",
        },
      ],
      subsections: [
        {
          id: "picture-parts",
          title: "Picture: naming the parts",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 320,
                  height: 240,
                  elements: [
                    { kind: "polygon", points: [[40, 200], [260, 200], [260, 50]], tone: "accent", fill: false },
                    { kind: "angle", vertex: [260, 200], from: [40, 200], to: [260, 50], right: true, tone: "success" },
                    { kind: "label", at: [150, 222], text: "leg", tone: "default", size: "md" },
                    { kind: "label", at: [286, 125], text: "leg", tone: "default", size: "md" },
                    { kind: "label", at: [130, 108], text: "hypotenuse", tone: "accent", size: "md" },
                    { kind: "label", at: [238, 186], text: "90°", tone: "success", size: "sm" },
                  ],
                },
                caption: "The hypotenuse faces the right angle and is the longest side. The two legs touch the right angle.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "pythagorean",
      title: "The Pythagorean theorem",
      blocks: [
        {
          type: "text",
          text: "Picture a square drawn on each side of a right triangle. The theorem says the areas of the two small squares add up to the area of the big square on the hypotenuse. A square with side $s$ has area $s\\cdot s=s^2$, so this is a statement about squared side lengths.",
        },
      ],
      subsections: [
        {
          id: "theorem",
          title: "The rule",
          blocks: [
            {
              type: "equation",
              name: "Pythagorean theorem",
              latex: "a^2+b^2=c^2",
              formulaId: "u4.pythagorean",
              inWords: "In a right triangle, the square of one leg plus the square of the other leg equals the square of the hypotenuse.",
              symbols: [
                { symbol: "a", meaning: "The length of one leg." },
                { symbol: "b", meaning: "The length of the other leg. It does not matter which leg you call $a$ and which $b$." },
                { symbol: "c", meaning: "The length of the hypotenuse. It must be the side across from the right angle." },
                { symbol: "a^2", meaning: "$a$ squared, which means $a\\cdot a$." },
              ],
              use: "Use it when you know two sides of a **right** triangle and want the third. It does not work for triangles without a right angle.",
              example: "Legs $3$ and $4$: $3^2+4^2=9+16=25$, so $c^2=25$ and $c=\\sqrt{25}=5$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why the rule works: put four copies of the same right triangle inside a big square of side $a+b$. The leftover area is a tilted square of side $c$, so it is $c^2$. Adding the four triangles back, each of area $\\frac12ab$, gives $(a+b)^2=c^2+4\\cdot\\frac12ab=c^2+2ab$. Since $(a+b)^2=a^2+2ab+b^2$, subtracting $2ab$ from both sides leaves $a^2+b^2=c^2$.",
            },
          ],
        },
        {
          id: "solving-pyth",
          title: "Solving for the missing side",
          blocks: [
            {
              type: "text",
              text: "To undo a square, take a square root. Start from $a^2+b^2=c^2$ and get the missing side alone.",
            },
            {
              type: "equation",
              name: "Hypotenuse from the two legs",
              latex: "c=\\sqrt{a^2+b^2}",
              inWords: "The hypotenuse is the square root of the sum of the squared legs.",
              symbols: [
                { symbol: "c", meaning: "The hypotenuse, the unknown." },
                { symbol: "a,\\ b", meaning: "The two legs, both known." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "The positive square root. A length cannot be negative, so only the positive root is used." },
              ],
              use: "Use it when both legs are known. **Add** the squares.",
              example: "Legs $6$ and $8$: $c=\\sqrt{36+64}=\\sqrt{100}=10$.",
            },
            {
              type: "equation",
              name: "A leg from the hypotenuse and the other leg",
              latex: "a=\\sqrt{c^2-b^2}",
              inWords: "A leg is the square root of the squared hypotenuse minus the squared other leg.",
              symbols: [
                { symbol: "a", meaning: "The leg you are looking for." },
                { symbol: "c", meaning: "The hypotenuse, known. It must be larger than $b$." },
                { symbol: "b", meaning: "The leg you already know." },
              ],
              use: "Use it when the hypotenuse and one leg are known. **Subtract** the squares. It comes from $a^2=c^2-b^2$, which is $a^2+b^2=c^2$ with $b^2$ subtracted from both sides.",
              example: "Hypotenuse $13$, leg $5$: $a=\\sqrt{169-25}=\\sqrt{144}=12$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Before you add or subtract, decide which side is the hypotenuse. The hypotenuse is across from the right angle. If you are looking for it, **add** the squares. If it is given, **subtract**. A leg can never come out longer than the hypotenuse, so check that your answer is smaller than $c$.",
            },
          ],
        },
        {
          id: "converse",
          title: "Testing for a right angle: the converse",
          blocks: [
            {
              type: "text",
              text: "The **converse** of a statement swaps its two halves. The theorem says: right triangle, then $a^2+b^2=c^2$. The converse says: if the sides satisfy $a^2+b^2=c^2$, then the triangle is a right triangle. Both directions are true.",
            },
            {
              type: "equation",
              name: "Converse of the Pythagorean theorem",
              latex: "a^2+b^2=c^2\\;\\Longleftrightarrow\\;\\text{the triangle is a right triangle}",
              inWords: "The squares of the two shorter sides add to the square of the longest side exactly when the triangle has a right angle.",
              symbols: [
                { symbol: "a,\\ b", meaning: "The two shorter sides." },
                { symbol: "c", meaning: "The longest side. Always test the longest side as $c$." },
                { symbol: "\\Longleftrightarrow", meaning: "\"If and only if\": the statement works in both directions." },
              ],
              use: "Use it to decide whether three side lengths make a right triangle. If $a^2+b^2>c^2$ the triangle is acute (all angles under $90^\\circ$). If $a^2+b^2<c^2$ it is obtuse (one angle over $90^\\circ$).",
              example: "Sides $5,12,13$: $5^2+12^2=25+144=169=13^2$. Yes, it is a right triangle.",
            },
            {
              type: "text",
              text: "Whole-number triples that work are called **Pythagorean triples**. Common ones are $3,4,5$ and $5,12,13$ and $8,15,17$ and $7,24,25$. Any multiple of a triple works too, such as $6,8,10$.",
            },
          ],
        },
      ],
    },
    {
      id: "special-triangles",
      title: "Special right triangles",
      blocks: [
        {
          type: "text",
          text: "Two right triangles come up so often that you should know their side patterns by heart. They let you find sides **exactly**, with square roots instead of rounded decimals.",
        },
      ],
      subsections: [
        {
          id: "45-45-90",
          title: "The 45-45-90 triangle",
          blocks: [
            {
              type: "text",
              text: "Cut a square along its **diagonal** (a straight line from one corner to the opposite corner). You get a right triangle with two equal legs. Equal sides face equal angles, and the two acute angles add to $90^\\circ$, so each is $45^\\circ$. Say each leg is $1$. Then $c=\\sqrt{1^2+1^2}=\\sqrt2$. Scale that up and you get the pattern below.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 300,
                  height: 240,
                  elements: [
                    { kind: "polygon", points: [[40, 200], [220, 200], [220, 20]], tone: "accent", fill: false },
                    { kind: "angle", vertex: [220, 200], from: [40, 200], to: [220, 20], right: true, tone: "success" },
                    { kind: "label", at: [130, 224], text: "x", size: "md" },
                    { kind: "label", at: [246, 112], text: "x", size: "md" },
                    { kind: "label", at: [110, 96], text: "x√2", tone: "accent", size: "md" },
                    { kind: "label", at: [78, 190], text: "45°", tone: "warning", size: "sm" },
                    { kind: "label", at: [200, 56], text: "45°", tone: "warning", size: "sm" },
                  ],
                },
                caption: "A 45-45-90 triangle: the two legs are equal, and the hypotenuse is the leg times the square root of 2.",
              },
            },
            {
              type: "equation",
              name: "45-45-90 triangle",
              latex: "\\text{hypotenuse}=x\\sqrt{2},\\qquad x=\\dfrac{\\text{hypotenuse}}{\\sqrt{2}}=\\dfrac{\\text{hypotenuse}\\cdot\\sqrt{2}}{2}",
              inWords: "The hypotenuse is a leg times the square root of 2. To get a leg from the hypotenuse, divide by the square root of 2.",
              symbols: [
                { symbol: "x", meaning: "The length of each leg. The two legs are equal." },
                { symbol: "\\sqrt{2}", meaning: "The square root of 2, about $1.414$. It is the hypotenuse of a triangle with legs 1." },
                { symbol: "\\dfrac{\\text{hypotenuse}\\cdot\\sqrt{2}}{2}", meaning: "The same leg, with the root moved out of the bottom by multiplying top and bottom by $\\sqrt2$. This is called rationalizing the denominator, from the notes on exponents and roots." },
              ],
              use: "Use it for any right triangle with a $45^\\circ$ angle. That is any right triangle with two equal legs.",
              example: "Leg $5$: hypotenuse $=5\\sqrt2\\approx7.071$. Hypotenuse $10$: leg $=\\dfrac{10}{\\sqrt2}=\\dfrac{10\\sqrt2}{2}=5\\sqrt2\\approx7.071$.",
            },
          ],
        },
        {
          id: "30-60-90",
          title: "The 30-60-90 triangle",
          blocks: [
            {
              type: "text",
              text: "Cut an equilateral triangle (all sides equal, all angles $60^\\circ$) in half down the middle. The cut makes two right triangles. Each has angles $30^\\circ$, $60^\\circ$ and $90^\\circ$. Say the original sides are $2s$. The cut splits the bottom into two pieces of $s$. So the **short leg** is $s$ and the **hypotenuse** is $2s$. The other leg is $\\sqrt{(2s)^2-s^2}=\\sqrt{4s^2-s^2}=\\sqrt{3s^2}=s\\sqrt3$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 320,
                  height: 240,
                  elements: [
                    { kind: "polygon", points: [[40, 200], [260, 200], [260, 73]], tone: "accent", fill: false },
                    { kind: "angle", vertex: [260, 200], from: [40, 200], to: [260, 73], right: true, tone: "success" },
                    { kind: "label", at: [150, 224], text: "s√3", size: "md" },
                    { kind: "label", at: [290, 138], text: "s", size: "md" },
                    { kind: "label", at: [130, 118], text: "2s", tone: "accent", size: "md" },
                    { kind: "label", at: [90, 190], text: "30°", tone: "warning", size: "sm" },
                    { kind: "label", at: [236, 100], text: "60°", tone: "warning", size: "sm" },
                  ],
                },
                caption: "A 30-60-90 triangle. The short leg $s$ is across from $30^\\circ$, the long leg $s\\sqrt3$ is across from $60^\\circ$, and the hypotenuse is $2s$.",
              },
            },
            {
              type: "equation",
              name: "30-60-90 triangle",
              latex: "\\text{short leg}=s,\\qquad \\text{long leg}=s\\sqrt{3},\\qquad \\text{hypotenuse}=2s",
              inWords: "The hypotenuse is twice the short leg, and the long leg is the short leg times the square root of 3.",
              symbols: [
                { symbol: "s", meaning: "The short leg, which is across from the $30^\\circ$ angle." },
                { symbol: "s\\sqrt{3}", meaning: "The long leg, across from the $60^\\circ$ angle. $\\sqrt3\\approx1.732$." },
                { symbol: "2s", meaning: "The hypotenuse, across from the right angle." },
              ],
              use: "Use it for any right triangle with a $30^\\circ$ or $60^\\circ$ angle. Always find the short leg $s$ first, then fill in the other two sides.",
              example: "Short leg $4$: long leg $=4\\sqrt3\\approx6.928$ and hypotenuse $=2\\cdot4=8$. Check: $4^2+(4\\sqrt3)^2=16+48=64=8^2$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Remember the sizes by the angles. The smallest angle faces the shortest side, and the largest angle faces the longest side. So the $30^\\circ$ angle faces $s$, the $60^\\circ$ angle faces $s\\sqrt3\\approx1.73s$, and the $90^\\circ$ angle faces $2s$.",
            },
          ],
        },
        {
          id: "special-compare",
          title: "The two special triangles side by side",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "45-45-90", "30-60-90"],
              rows: [
                ["Angles", "$45^\\circ,\\ 45^\\circ,\\ 90^\\circ$", "$30^\\circ,\\ 60^\\circ,\\ 90^\\circ$"],
                ["Sides (smallest to largest)", "$x,\\ x,\\ x\\sqrt2$", "$s,\\ s\\sqrt3,\\ 2s$"],
                ["Where it comes from", "A square cut along its diagonal", "An equilateral triangle cut in half"],
                ["Start from the hypotenuse", "Leg $=\\dfrac{\\text{hyp}}{\\sqrt2}$", "Short leg $=\\dfrac{\\text{hyp}}{2}$, then long leg $=s\\sqrt3$"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "trig",
      title: "Sine, cosine and tangent",
      blocks: [
        {
          type: "text",
          text: "The Pythagorean theorem needs two sides to find the third. What if you know one side and an **angle**? Look at two right triangles that have the same acute angle. They have the same shape, one just larger. The **ratio** of two sides (one side divided by another) is the same in both. Trigonometry gives these ratios names.",
        },
        {
          type: "term",
          term: "Ratio",
          meaning: "One number divided by another. It compares two sizes.",
          example: "The ratio of $3$ to $4$ is $\\dfrac34=0.75$.",
        },
      ],
      subsections: [
        {
          id: "naming-sides",
          title: "Opposite and adjacent",
          blocks: [
            {
              type: "text",
              text: "Pick one of the two acute angles. Call it $\\theta$ (the Greek letter theta, a common name for an angle). The names of the legs depend on which angle you picked.",
            },
            {
              type: "term",
              term: "Opposite side",
              meaning: "The leg **across from** the angle $\\theta$. It does not touch $\\theta$.",
              example: "In the picture below, the opposite side is the vertical leg.",
            },
            {
              type: "term",
              term: "Adjacent side",
              meaning: "The leg that **touches** the angle $\\theta$ and is not the hypotenuse. \"Adjacent\" means \"next to\".",
              example: "In the picture below, the adjacent side is the bottom leg.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 340,
                  height: 240,
                  elements: [
                    { kind: "polygon", points: [[40, 200], [260, 200], [260, 50]], tone: "accent", fill: false },
                    { kind: "angle", vertex: [260, 200], from: [40, 200], to: [260, 50], right: true, tone: "success" },
                    { kind: "angle", vertex: [40, 200], from: [260, 200], to: [260, 50], label: "θ", tone: "warning" },
                    { kind: "label", at: [150, 224], text: "adjacent", size: "md" },
                    { kind: "label", at: [304, 125], text: "opposite", size: "md" },
                    { kind: "label", at: [120, 100], text: "hypotenuse", tone: "accent", size: "md" },
                  ],
                },
                caption: "For the angle $\\theta$: the opposite side is across from it, the adjacent side touches it, and the hypotenuse is across from the right angle.",
              },
            },
            {
              type: "callout",
              tone: "warning",
              text: "Opposite and adjacent change when you switch to the **other** acute angle. The hypotenuse never changes. Always mark the angle you are using before you label the sides.",
            },
          ],
        },
        {
          id: "three-ratios",
          title: "The three ratios",
          blocks: [
            {
              type: "text",
              text: "There are three ways to pick two of the three sides. Each gets a name. Use $\\theta$ for the angle and write each ratio as a fraction.",
            },
            {
              type: "equation",
              name: "Sine",
              latex: "\\sin\\theta=\\dfrac{\\text{opposite}}{\\text{hypotenuse}}",
              inWords: "The sine of theta is the opposite side divided by the hypotenuse.",
              symbols: [
                { symbol: "\\sin\\theta", meaning: "\"Sine of theta\". It is a number that depends on the angle $\\theta$. It is not $\\sin$ times $\\theta$." },
                { symbol: "\\theta", meaning: "The acute angle you chose, in degrees." },
                { symbol: "\\text{opposite}", meaning: "The length of the leg across from $\\theta$." },
                { symbol: "\\text{hypotenuse}", meaning: "The length of the side across from the right angle." },
              ],
              use: "Use it when the sides involved are the opposite and the hypotenuse.",
              example: "A triangle has opposite $3$, adjacent $4$, hypotenuse $5$. Then $\\sin\\theta=\\dfrac35=0.6$.",
            },
            {
              type: "equation",
              name: "Cosine",
              latex: "\\cos\\theta=\\dfrac{\\text{adjacent}}{\\text{hypotenuse}}",
              inWords: "The cosine of theta is the adjacent side divided by the hypotenuse.",
              symbols: [
                { symbol: "\\cos\\theta", meaning: "\"Cosine of theta\", a number that depends on the angle $\\theta$." },
                { symbol: "\\theta", meaning: "The acute angle you chose." },
                { symbol: "\\text{adjacent}", meaning: "The length of the leg that touches $\\theta$." },
                { symbol: "\\text{hypotenuse}", meaning: "The length of the side across from the right angle." },
              ],
              use: "Use it when the sides involved are the adjacent and the hypotenuse.",
              example: "Same triangle: $\\cos\\theta=\\dfrac45=0.8$.",
            },
            {
              type: "equation",
              name: "Tangent",
              latex: "\\tan\\theta=\\dfrac{\\text{opposite}}{\\text{adjacent}}",
              inWords: "The tangent of theta is the opposite side divided by the adjacent side.",
              symbols: [
                { symbol: "\\tan\\theta", meaning: "\"Tangent of theta\", a number that depends on the angle $\\theta$." },
                { symbol: "\\theta", meaning: "The acute angle you chose." },
                { symbol: "\\text{opposite}", meaning: "The length of the leg across from $\\theta$." },
                { symbol: "\\text{adjacent}", meaning: "The length of the leg that touches $\\theta$." },
              ],
              use: "Use it when the sides involved are the two legs, and the hypotenuse is not involved.",
              example: "Same triangle: $\\tan\\theta=\\dfrac34=0.75$.",
            },
            {
              type: "text",
              text: "To remember them, use the word **SOH-CAH-TOA**:\n\n- **S**in = **O**pposite over **H**ypotenuse\n- **C**os = **A**djacent over **H**ypotenuse\n- **T**an = **O**pposite over **A**djacent",
            },
            {
              type: "table",
              headers: ["Ratio", "Uses sides", "Memory", "Example (opp 3, adj 4, hyp 5)"],
              rows: [
                ["Sine", "opposite, hypotenuse", "SOH", "$\\dfrac35=0.6$"],
                ["Cosine", "adjacent, hypotenuse", "CAH", "$\\dfrac45=0.8$"],
                ["Tangent", "opposite, adjacent", "TOA", "$\\dfrac34=0.75$"],
              ],
              caption: "A calculator in **degree mode** gives these numbers for any angle. For example $\\sin35^\\circ\\approx0.5736$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why a ratio depends only on the angle: a bigger triangle with the same angles is the same shape scaled up. Every side is multiplied by the same number, so that number cancels when you divide one side by another. That is why $\\sin35^\\circ$ is the same number for a tiny triangle and a huge one.",
            },
          ],
        },
        {
          id: "exact-values",
          title: "Exact values from the special triangles",
          blocks: [
            {
              type: "text",
              text: "The special triangles give exact trig values. Read them off with SOH-CAH-TOA. In the 45-45-90 triangle with legs $1$ and hypotenuse $\\sqrt2$: $\\sin45^\\circ=\\dfrac{1}{\\sqrt2}=\\dfrac{\\sqrt2}{2}$. In the 30-60-90 triangle with $s=1$ (sides $1$, $\\sqrt3$, $2$): $\\sin30^\\circ=\\dfrac12$ because the opposite side to $30^\\circ$ is $1$ and the hypotenuse is $2$. In the same way $\\cos30^\\circ=\\dfrac{\\sqrt3}{2}$ (adjacent over hypotenuse) and $\\tan30^\\circ=\\dfrac{1}{\\sqrt3}$ (opposite over adjacent). For the $60^\\circ$ angle the opposite and adjacent sides swap.",
            },
            {
              type: "table",
              headers: ["Angle", "$\\sin$", "$\\cos$", "$\\tan$"],
              rows: [
                ["$30^\\circ$", "$\\dfrac12$", "$\\dfrac{\\sqrt3}{2}$", "$\\dfrac{1}{\\sqrt3}=\\dfrac{\\sqrt3}{3}$"],
                ["$45^\\circ$", "$\\dfrac{\\sqrt2}{2}$", "$\\dfrac{\\sqrt2}{2}$", "$1$"],
                ["$60^\\circ$", "$\\dfrac{\\sqrt3}{2}$", "$\\dfrac12$", "$\\sqrt3$"],
              ],
              caption: "Decimals: $\\frac{\\sqrt2}{2}\\approx0.7071$, $\\frac{\\sqrt3}{2}\\approx0.8660$, $\\frac{\\sqrt3}{3}\\approx0.5774$, $\\sqrt3\\approx1.7321$. You will meet these again on the unit circle in Math 3.",
            },
          ],
        },
      ],
    },
    {
      id: "solving-trig",
      title: "Finding a missing side or angle",
      blocks: [
        {
          type: "text",
          text: "Follow these steps every time. Set the calculator to **degree mode** first, because the angle is measured in degrees. Many calculators have a button or setting labeled DEG and RAD. You want DEG.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Draw the triangle and mark the angle you are using (or know).",
            "Label the three sides **opposite**, **adjacent** and **hypotenuse** from that angle.",
            "Pick the ratio that has the side you know and the side you want. Use SOH-CAH-TOA.",
            "Write the equation, for example $\\sin35^\\circ=\\dfrac{x}{20}$.",
            "Solve for the unknown, then enter it in the calculator and round.",
          ],
        },
      ],
      subsections: [
        {
          id: "missing-side",
          title: "Finding a missing side",
          blocks: [
            {
              type: "text",
              text: "Where the unknown side sits decides the algebra. If it is on top of the fraction, multiply both sides by the bottom. If it is on the bottom, swap it with the trig value.",
            },
            {
              type: "equation",
              name: "Unknown side on top",
              latex: "\\sin\\theta=\\dfrac{x}{h}\\ \\Longrightarrow\\ x=h\\sin\\theta",
              inWords: "If the unknown side is the numerator, multiply the known side by the trig value.",
              symbols: [
                { symbol: "x", meaning: "The unknown side, in the **numerator** (the top number of a fraction)." },
                { symbol: "h", meaning: "The known side, in the **denominator** (the bottom number of a fraction). Here it is the hypotenuse." },
                { symbol: "\\Longrightarrow", meaning: "\"So\" or \"implies\"." },
                { symbol: "\\sin\\theta", meaning: "The trig value from the calculator. The same step works with $\\cos$ or $\\tan$." },
              ],
              use: "Use it after you write the ratio. Multiplying both sides by $h$ undoes the division by $h$.",
              example: "$\\sin35^\\circ=\\dfrac{x}{20}$, so $x=20\\cdot\\sin35^\\circ=20\\cdot0.5736\\approx11.47$.",
            },
            {
              type: "equation",
              name: "Unknown side on the bottom",
              latex: "\\sin\\theta=\\dfrac{k}{x}\\ \\Longrightarrow\\ x=\\dfrac{k}{\\sin\\theta}",
              inWords: "If the unknown side is the denominator, divide the known side by the trig value.",
              symbols: [
                { symbol: "x", meaning: "The unknown side, in the denominator." },
                { symbol: "k", meaning: "The known side, in the numerator." },
                { symbol: "\\sin\\theta", meaning: "The trig value from the calculator. The same step works with $\\cos$ or $\\tan$." },
              ],
              use: "Use it when the unknown is below the fraction bar. Multiply both sides by $x$ to get $x\\sin\\theta=k$, then divide both sides by $\\sin\\theta$.",
              example: "$\\sin28^\\circ=\\dfrac{9}{x}$, so $x=\\dfrac{9}{\\sin28^\\circ}=\\dfrac{9}{0.4695}\\approx19.17$.",
            },
          ],
        },
        {
          id: "missing-angle",
          title: "Finding a missing angle with inverse trig",
          blocks: [
            {
              type: "text",
              text: "Now you know two sides and want the angle. You know the ratio, such as $\\sin\\theta=0.5833$, and need the angle that gives it. The **inverse** function undoes sine. It is written $\\sin^{-1}$ and read \"inverse sine\" or \"arcsine\". It takes a ratio and returns an angle.",
            },
            {
              type: "equation",
              name: "Inverse trig functions",
              latex: "\\theta=\\sin^{-1}\\!\\left(\\dfrac{\\text{opp}}{\\text{hyp}}\\right),\\quad \\theta=\\cos^{-1}\\!\\left(\\dfrac{\\text{adj}}{\\text{hyp}}\\right),\\quad \\theta=\\tan^{-1}\\!\\left(\\dfrac{\\text{opp}}{\\text{adj}}\\right)",
              inWords: "The angle is the inverse sine, inverse cosine or inverse tangent of the matching ratio.",
              symbols: [
                { symbol: "\\sin^{-1},\\ \\cos^{-1},\\ \\tan^{-1}", meaning: "The inverse functions. The $-1$ is **not** an exponent: $\\sin^{-1}x$ is not $\\dfrac{1}{\\sin x}$. It means \"the angle whose sine is $x$\"." },
                { symbol: "\\theta", meaning: "The unknown acute angle, in degrees." },
                { symbol: "\\text{opp},\\ \\text{adj},\\ \\text{hyp}", meaning: "The lengths of the opposite side, adjacent side and hypotenuse." },
              ],
              use: "Use it when you know two sides and want the angle. Pick the pair of sides you know with SOH-CAH-TOA. On a calculator it is usually the second function of the SIN, COS or TAN key. Keep the calculator in degree mode.",
              example: "Opposite $3$, hypotenuse $5$: $\\theta=\\sin^{-1}(0.6)\\approx36.87^\\circ$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "If your angle comes out as a tiny number like $0.62$ or a huge one, the calculator is probably in radian mode. In degree mode, $\\tan^{-1}(1)$ must give $45$. Test this before you start. Also, never use inverse trig to find a side, and never use $\\sin\\theta=\\dfrac{\\text{opp}}{\\text{hyp}}$ to find an angle without the inverse step.",
            },
          ],
        },
        {
          id: "compare-methods",
          title: "Which tool do you use?",
          blocks: [
            {
              type: "table",
              headers: ["You know", "You want", "Use"],
              rows: [
                ["Two sides", "The third side", "Pythagorean theorem"],
                ["One acute angle and one side", "Another side", "SOH-CAH-TOA, then solve the equation"],
                ["Two sides", "An angle", "Inverse trig: $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$"],
                ["One acute angle", "The other acute angle", "Subtract from $90^\\circ$"],
                ["A $45^\\circ$ or $30^\\circ$ or $60^\\circ$ angle and one side", "Another side", "Special-triangle pattern (exact answer)"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "elevation-depression",
      title: "Angles of elevation and depression",
      blocks: [
        {
          type: "text",
          text: "Real problems describe an angle by looking up or down. These angles are always measured from a **horizontal line** (a line parallel to the ground).",
        },
        {
          type: "term",
          term: "Angle of elevation",
          meaning: "The angle between the horizontal line and your line of sight when you look **up** at something.",
          example: "You stand on the ground and look up at the top of a tree.",
        },
        {
          type: "term",
          term: "Angle of depression",
          meaning: "The angle between the horizontal line and your line of sight when you look **down** at something.",
          example: "You stand on a cliff and look down at a boat.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "geometry",
              width: 360,
              height: 240,
              elements: [
                { kind: "segment", from: [40, 200], to: [320, 200], tone: "muted" },
                { kind: "segment", from: [40, 60], to: [320, 60], tone: "muted", dashed: true },
                { kind: "segment", from: [320, 60], to: [320, 200], tone: "default" },
                { kind: "segment", from: [40, 200], to: [320, 60], tone: "accent" },
                { kind: "angle", vertex: [40, 200], from: [320, 200], to: [320, 60], label: "elevation", tone: "success" },
                { kind: "angle", vertex: [320, 60], from: [40, 60], to: [40, 200], label: "depression", tone: "warning" },
                { kind: "label", at: [60, 224], text: "you (ground)", size: "sm" },
                { kind: "label", at: [260, 48], text: "top (looking down)", size: "sm" },
              ],
            },
            caption: "The angle of elevation from the ground and the angle of depression from the top are equal, because the two horizontal lines are parallel (they never meet). When a slanted line crosses two parallel lines, the angles on opposite sides of it, between the lines, are equal. These are called alternate interior angles.",
          },
        },
        {
          type: "list",
          items: [
            "Draw the horizontal line first, then the line of sight, then the vertical drop. That makes a **right triangle**.",
            "The angle of elevation from the bottom equals the angle of depression from the top. Use whichever one is given.",
            "The horizontal distance and the height are the two legs. The line of sight is the hypotenuse.",
            "Because the height is opposite the angle and the ground distance is adjacent, **tangent** is the usual choice.",
          ],
        },
        {
          type: "equation",
          name: "Height from distance and elevation",
          latex: "h=d\\tan\\theta",
          inWords: "The height equals the ground distance times the tangent of the angle of elevation.",
          symbols: [
            { symbol: "h", meaning: "The height of the object above your eye level." },
            { symbol: "d", meaning: "The horizontal distance from you to the base of the object." },
            { symbol: "\\theta", meaning: "The angle of elevation from your eye to the top." },
            { symbol: "\\tan\\theta", meaning: "Opposite over adjacent, here $\\dfrac{h}{d}$. Multiplying by $d$ gives the formula." },
          ],
          use: "Use it when you know the ground distance and the angle. If you want $d$ instead, use $d=\\dfrac{h}{\\tan\\theta}$.",
          example: "$d=50$ and $\\theta=32^\\circ$: $h=50\\cdot\\tan32^\\circ=50\\cdot0.6249\\approx31.24$.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: find the hypotenuse and then a leg",
          problem: "A right triangle has legs $9$ and $12$. Find the hypotenuse. Then a different right triangle has hypotenuse $26$ and one leg $24$. Find the other leg.",
          steps: [
            { text: "In the first triangle both legs are known and you want the hypotenuse, so **add** the squares: $9^2=81$ and $12^2=144$.", math: "81+144=225" },
            { text: "Take the square root, since $c^2=225$. $15\\cdot15=225$.", math: "c=\\sqrt{225}=15" },
            { text: "In the second triangle the hypotenuse is known, so **subtract**: $26^2=676$ and $24^2=576$.", math: "676-576=100" },
            { text: "Take the square root. $10\\cdot10=100$.", math: "a=\\sqrt{100}=10" },
          ],
          answer: "The hypotenuse is $15$ and the other leg is $10$. Check: $9^2+12^2=15^2$ and $10^2+24^2=100+576=676=26^2$.",
        },
        {
          type: "example",
          title: "Medium: a special triangle",
          problem: "A 30-60-90 triangle has hypotenuse $14$. Find both legs.",
          steps: [
            { text: "In a 30-60-90 triangle the hypotenuse is $2s$, where $s$ is the short leg. Set $2s=14$ and divide both sides by 2.", math: "s=\\dfrac{14}{2}=7" },
            { text: "The long leg is $s\\sqrt3$. Put in $s=7$.", math: "7\\sqrt3\\approx7\\cdot1.7321=12.124" },
            { text: "Check with the Pythagorean theorem: $7^2+(7\\sqrt3)^2=49+49\\cdot3=49+147=196$, and $14^2=196$.", math: "49+147=196=14^2" },
          ],
          answer: "The short leg is $7$ and the long leg is $7\\sqrt3\\approx12.12$.",
        },
        {
          type: "example",
          title: "Medium: find a side with trig",
          problem: "In a right triangle, the angle $\\theta=52^\\circ$, the adjacent side is $15$ and you want the opposite side $x$.",
          steps: [
            { text: "The two sides involved are the opposite (unknown) and the adjacent (known). That is TOA, so use tangent.", math: "\\tan52^\\circ=\\dfrac{x}{15}" },
            { text: "The unknown is on top, so multiply both sides by 15.", math: "x=15\\cdot\\tan52^\\circ" },
            { text: "Find $\\tan52^\\circ$ with the calculator in degree mode: about $1.2799$. Multiply.", math: "x\\approx15\\cdot1.2799=19.20" },
          ],
          answer: "$x\\approx19.2$. It is bigger than the adjacent side $15$, which fits an angle over $45^\\circ$ (where $\\tan$ is greater than $1$).",
        },
        {
          type: "example",
          title: "Medium: find an angle",
          problem: "In a right triangle the side opposite angle $\\theta$ is $7$ and the hypotenuse is $12$. Find $\\theta$ to the nearest tenth of a degree.",
          steps: [
            { text: "The sides involved are the opposite and the hypotenuse. That is SOH, so use sine.", math: "\\sin\\theta=\\dfrac{7}{12}" },
            { text: "To undo sine and get the angle, use inverse sine.", math: "\\theta=\\sin^{-1}\\!\\left(\\dfrac{7}{12}\\right)" },
            { text: "Enter $7\\div12\\approx0.5833$, then press $\\sin^{-1}$ with the calculator in degree mode. Round to one decimal place.", math: "\\theta\\approx35.69^\\circ\\approx35.7^\\circ" },
          ],
          answer: "$\\theta\\approx35.7^\\circ$. Check: $\\sin35.7^\\circ\\approx0.5835$, which matches $\\frac{7}{12}\\approx0.5833$.",
        },
        {
          type: "example",
          title: "Hard: a height problem with eye level",
          problem: "You stand $50$ m from a building. Your eyes are $1.6$ m above the ground. The angle of elevation from your eyes to the top of the building is $32^\\circ$. How tall is the building?",
          steps: [
            { text: "Draw the right triangle. Its horizontal leg is $50$ m, and its vertical leg $h$ goes from your eye level up to the top. The angle $32^\\circ$ is at your eye, so $h$ is opposite and $50$ is adjacent.", math: "\\tan32^\\circ=\\dfrac{h}{50}" },
            { text: "The unknown is on top, so multiply both sides by 50.", math: "h=50\\cdot\\tan32^\\circ" },
            { text: "Find $\\tan32^\\circ\\approx0.6249$ in degree mode and multiply.", math: "h\\approx50\\cdot0.6249=31.24" },
            { text: "That height starts at your eyes, not the ground. Add your eye height of $1.6$ m to get the full height of the building.", math: "31.24+1.6=32.84" },
          ],
          answer: "The building is about $32.8$ m tall.",
        },
        {
          type: "example",
          title: "Hard: angle of depression",
          problem: "A lighthouse is $40$ m above the sea. From the top, the angle of depression to a boat is $25^\\circ$. How far is the boat from the base of the lighthouse?",
          steps: [
            { text: "Draw the horizontal line at the top, the line of sight down to the boat, and the vertical drop of $40$ m. The angle of depression is measured from the horizontal line down to the line of sight.", math: "\\text{angle at top}=25^\\circ\\text{ from the horizontal}" },
            { text: "Because the horizontal line and the sea are parallel, the angle at the boat is also $25^\\circ$ (the same equal-angles fact from the picture above). In that angle at the boat, the $40$ m drop is opposite and the unknown distance $d$ is adjacent.", math: "\\tan25^\\circ=\\dfrac{40}{d}" },
            { text: "The unknown is on the bottom. Multiply both sides by $d$, then divide both sides by $\\tan25^\\circ$.", math: "d=\\dfrac{40}{\\tan25^\\circ}" },
            { text: "Find $\\tan25^\\circ\\approx0.4663$ and divide.", math: "d\\approx\\dfrac{40}{0.4663}=85.78" },
          ],
          answer: "The boat is about $85.8$ m from the base of the lighthouse. A common error is to multiply $40\\cdot\\tan25^\\circ\\approx18.7$, which puts the boat closer than the lighthouse is tall for such a shallow angle.",
        },
        {
          type: "try",
          prompt: "A ladder reaches $24$ feet up a wall, and its foot is $7$ feet from the wall. How long is the ladder?",
          hint: "The ladder is the hypotenuse. Add the squares of the two legs.",
          answer: "$c=\\sqrt{24^2+7^2}=\\sqrt{576+49}=\\sqrt{625}=25$ feet.",
        },
        {
          type: "try",
          prompt: "Are the side lengths $8,\\ 15,\\ 17$ a right triangle? What about $4,\\ 5,\\ 6$?",
          hint: "Test the longest side as $c$: is $a^2+b^2$ equal to $c^2$?",
          answer: "$8^2+15^2=64+225=289=17^2$, so yes. $4^2+5^2=16+25=41$, but $6^2=36$, so no. Since $41>36$ the triangle is acute.",
        },
        {
          type: "try",
          prompt: "A 45-45-90 triangle has hypotenuse $12$. Find each leg in exact form and as a decimal.",
          hint: "Divide the hypotenuse by $\\sqrt2$, then rationalize.",
          answer: "$x=\\dfrac{12}{\\sqrt2}=\\dfrac{12\\sqrt2}{2}=6\\sqrt2\\approx8.485$.",
        },
        {
          type: "try",
          prompt: "A right triangle has $\\theta=40^\\circ$ and hypotenuse $30$. Find the side opposite $\\theta$ to one decimal place.",
          hint: "Opposite and hypotenuse means sine. The unknown is on top.",
          answer: "$\\sin40^\\circ=\\dfrac{x}{30}$, so $x=30\\cdot\\sin40^\\circ\\approx30\\cdot0.6428=19.28\\approx19.3$.",
        },
        {
          type: "try",
          prompt: "The legs of a right triangle are $6$ and $8$. Find the angle opposite the side $8$ to the nearest tenth of a degree.",
          hint: "Both legs are involved, so use tangent and then inverse tangent.",
          answer: "$\\tan\\theta=\\dfrac86$, so $\\theta=\\tan^{-1}\\!\\left(\\dfrac86\\right)\\approx53.13^\\circ\\approx53.1^\\circ$.",
        },
        {
          type: "try",
          prompt: "You stand $60$ m from a flagpole. The angle of elevation to its top is $20^\\circ$, and you can ignore your eye height. How tall is the flagpole to the nearest tenth of a meter?",
          hint: "Height is opposite, ground distance is adjacent. Use tangent.",
          answer: "$h=60\\cdot\\tan20^\\circ\\approx60\\cdot0.3640=21.84\\approx21.8$ m.",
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
            ["$3^2+4^2=7^2$ (adding the sides first)", "The theorem adds the **squares** of the sides.", "$9+16=25=5^2$"],
            ["Using $c^2=a^2+b^2$ when the hypotenuse is given", "If $c$ is known, the unknown leg comes from subtracting.", "$a=\\sqrt{c^2-b^2}$"],
            ["Calling a leg the hypotenuse", "The hypotenuse is across from the right angle and is always the longest side.", "Find the right angle first"],
            ["Opposite and adjacent swapped", "They depend on which angle you picked.", "Mark $\\theta$, then label the sides from it"],
            ["Calculator in radian mode", "The angle is in degrees.", "$\\tan^{-1}(1)=45^\\circ$ in degree mode"],
            ["$\\sin^{-1}x=\\dfrac1{\\sin x}$", "The $-1$ means inverse function, not reciprocal.", "$\\sin^{-1}x$ is the angle whose sine is $x$"],
            ["Using $\\sin$ when the hypotenuse is not involved", "SOH needs the hypotenuse. Two legs means tangent.", "Opposite and adjacent: $\\tan$"],
            ["$x\\sqrt3$ and $x\\sqrt2$ mixed up between triangles", "$\\sqrt2$ goes with 45-45-90 and $\\sqrt3$ goes with 30-60-90.", "45-45-90: $x,x,x\\sqrt2$. 30-60-90: $s,s\\sqrt3,2s$."],
            ["Rounding early", "Rounding in the middle of a problem builds up error.", "Keep full calculator values and round at the end"],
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
            "**Slant heights and solids (Unit 4):** the slant height of a cone or a pyramid is the hypotenuse of a right triangle, so $l=\\sqrt{r^2+h^2}$ comes straight from the Pythagorean theorem.",
            "**Distance between two points (Unit 4):** the distance formula is the Pythagorean theorem on a grid. The horizontal and vertical changes are the legs.",
            "**Circles (Units 4 and 5):** a **tangent line** (a line that just touches a circle at one point) is at a right angle to the **radius** (the distance from the center to the circle), which creates right triangles to solve with $a^2+b^2=c^2$.",
            "**The unit circle (Unit 7):** the exact values in the 30-45-60 table above become the coordinates of points on the unit circle. Sine is the height and cosine is the horizontal distance.",
            "**Trig applications (Unit 7):** modeling a Ferris wheel or a tide uses the same ratios you used here.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Parts of a right triangle", "The hypotenuse is across from the $90^\\circ$ angle and is the longest side. The other two sides are legs.", "In sides $3,4,5$ the hypotenuse is $5$"],
      ["Pythagorean theorem", "$a^2+b^2=c^2$. Add the squares to find $c$. Subtract to find a leg.", "$c=\\sqrt{6^2+8^2}=10$"],
      ["Converse", "If $a^2+b^2=c^2$ for the longest side $c$, the triangle is right.", "$5,12,13$ works"],
      ["45-45-90 triangle", "Sides $x,\\ x,\\ x\\sqrt2$", "Leg $5$, hyp $5\\sqrt2$"],
      ["30-60-90 triangle", "Sides $s,\\ s\\sqrt3,\\ 2s$", "$s=4$: $4,\\ 4\\sqrt3,\\ 8$"],
      ["SOH-CAH-TOA", "$\\sin=\\dfrac{\\text{opp}}{\\text{hyp}}$, $\\cos=\\dfrac{\\text{adj}}{\\text{hyp}}$, $\\tan=\\dfrac{\\text{opp}}{\\text{adj}}$", "Opp 3, adj 4, hyp 5: $\\sin=0.6$"],
      ["Missing side", "Pick the ratio, write the equation, then multiply (unknown on top) or divide (unknown on bottom).", "$x=20\\sin35^\\circ\\approx11.47$"],
      ["Missing angle", "Use $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$ in degree mode.", "$\\sin^{-1}(7/12)\\approx35.7^\\circ$"],
      ["Elevation and depression", "Measured from a horizontal line. The two angles are equal on parallel lines. Use $h=d\\tan\\theta$.", "$50\\tan32^\\circ\\approx31.2$"],
    ],
    caption: "Work in degree mode. Lengths are positive, and a leg is always shorter than the hypotenuse.",
  },
  practice: [
    "f.pythagorean.missing-side",
    "f.pythagorean.word",
    "f.pythagorean.converse",
    "f.right-triangle-trig.find-side",
    "f.right-triangle-trig.find-angle",
    "f.right-triangle-trig.word-problem",
  ],
};
