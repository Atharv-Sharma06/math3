import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u4-d3-prisms-cylinders",
  unitId: "u4",
  title: "Surface Area and Volume of Prisms and Cylinders",
  subtitle: "How much space a solid holds, and how much paper it takes to wrap it.",
  bigIdea:
    "A **prism** or a **cylinder** is a flat shape (the **base**) pushed straight up through a **height**. **Volume** counts how many unit cubes fit inside, and it is always (area of the base) times (height). **Surface area** counts the area of the outside: the two bases plus the sides, and the sides unroll into one rectangle. Packaging, pipes, tanks and cans all use these measurements.",
  before: ["f-fractions", "f-exponents-roots", "f-geometry-basics", "f-right-triangles"],
  videos: [
    {
      youtubeId: "PljECBkHQpg",
      title: "Triangular Prism - Volume, Surface Area, Base and Lateral Area Formula, Basic Geometry",
      seconds: 1661,
      why: "This video finds the volume, surface area, base area and lateral area of a triangular prism. Watch it after **The prism rules**, then again with **Worked examples**.",
    },
    {
      youtubeId: "aEpkAtf2L54",
      title: "Volume of a Cylinder and Surface Area of a Cylinder",
      seconds: 674,
      why: "This video finds the volume and the surface area of a cylinder. Watch it after **The cylinder rules**.",
    },
    {
      youtubeId: "iO7vb3HLHqU",
      title: "Rectangular Prism - Volume, Surface Area and Diagonal Length, Rectangles, Geometry",
      seconds: 798,
      why: "This video finds the volume and surface area of a rectangular prism (a box), plus its diagonal, which this page does not need. Watch it after **The box as a special prism**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What these solids are and why you care",
      blocks: [
        {
          type: "text",
          text: "A flat shape, like a drawing on paper, has two measurements you can take: how far around it is, and how much surface it covers. A solid (a 3-dimensional shape, like a box or a can) has a third direction, so it has two new questions. How much space is inside? How much material covers the outside? Builders, shippers and manufacturers answer these every day: how much water a tank holds, how much metal a can needs, how much paint a box needs.",
        },
        {
          type: "term",
          term: "Solid",
          meaning: "A 3-dimensional shape. It has length, width and height, so it takes up space.",
          example: "A shoe box, a soup can and a block of cheese are solids.",
        },
        {
          type: "term",
          term: "Area",
          meaning: "How much flat surface a shape covers. It is counted in **square units**: a square that is 1 cm on each side has an area of 1 square centimeter, written $1\\ \\text{cm}^2$.",
        },
        {
          type: "term",
          term: "Volume",
          meaning: "How much space is inside a solid. It is counted in **cubic units**: a cube that is 1 cm on every edge has a volume of 1 cubic centimeter, written $1\\ \\text{cm}^3$.",
          example: "A box that holds 24 of those small cubes has a volume of $24\\ \\text{cm}^3$.",
        },
        {
          type: "term",
          term: "Surface area",
          meaning: "The total area of all the outside surfaces of a solid. Think of the amount of wrapping paper needed to cover it with no overlap. It is counted in square units.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Volume is about the **inside** (cubic units, exponent 3). Surface area is about the **outside** (square units, exponent 2). Every mistake with units on this topic comes from mixing these two up.",
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need: prism, cylinder and their parts",
      blocks: [
        {
          type: "text",
          text: "Before any formula, learn the names of the parts. Every formula on this page is written with these words.",
        },
        {
          type: "term",
          term: "Prism",
          meaning: "A solid with two flat ends that are **congruent** (exactly the same shape and size) and **parallel** (they face each other and never meet, like the floor and ceiling of a room). Flat side faces join the two ends. A prism is named by the shape of its base.",
          example: "A prism with triangle ends is a **triangular prism**. A prism with rectangle ends is a **rectangular prism** (a box).",
        },
        {
          type: "term",
          term: "Cylinder",
          meaning: "A solid with two identical circles as ends (the bases), joined by one curved side. A can is a cylinder.",
        },
        {
          type: "term",
          term: "Base",
          meaning: "One of the two identical, parallel ends of a prism or cylinder. Every prism and cylinder has **two** bases. The letter $B$ stands for the **area of one base**.",
        },
        {
          type: "term",
          term: "Lateral face",
          meaning: "A side face of a prism, the faces that are not bases. In a right prism, each lateral face is a rectangle. (Lateral means \"on the side\".)",
        },
        {
          type: "term",
          term: "Lateral area ($LA$)",
          meaning: "The total area of the sides only, with the bases left out.",
        },
        {
          type: "term",
          term: "Height ($h$)",
          meaning: "The straight, perpendicular distance from one base to the other. Perpendicular means it meets the base at a square corner (90 degrees). For a lying-down solid this distance is called the length, but it is the same idea.",
        },
        {
          type: "term",
          term: "Right prism / right cylinder",
          meaning: "A prism or cylinder whose sides stand straight up from the bases at 90 degrees, so it does not lean. The formulas for lateral area on this page are for **right** solids. (A leaning solid is called **oblique**. Picture a stack of books pushed sideways.)",
        },
        {
          type: "term",
          term: "Radius ($r$) and diameter ($d$)",
          meaning: "For a circle, the radius is the distance from the center to the edge. The diameter is the distance straight across through the center, so $d=2r$ and $r=d\\div2$.",
          example: "A can that is 8 cm across has $d=8$ and $r=8\\div2=4$.",
        },
        {
          type: "term",
          term: "Perimeter ($P$)",
          meaning: "The distance around the outside edge of a flat shape. For a polygon (a closed shape with straight sides), add up all the side lengths. For a circle the perimeter has a special name, the circumference.",
          example: "A triangle with sides 3, 4 and 5 has $P=3+4+5=12$.",
        },
        {
          type: "visual",
          visual: {
            kind: "solid-3d",
            props: { solid: "cylinder" },
            caption: "Rotate the cylinder. Find the two circular bases, the one curved side, the radius and the height.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: "A triangular prism has **two different heights**. One is the height of the triangle inside the base (use it for the base area). The other is the length of the prism between the two triangles (use it as $h$ in the volume and lateral formulas). Label them differently, for example $h_\\triangle$ and $h$.",
        },
      ],
    },
    {
      id: "the-picture",
      title: "The picture behind every formula",
      blocks: [
        {
          type: "text",
          text: "Do not memorize six formulas. Learn two pictures, and each formula is a way of reading them.",
        },
      ],
      subsections: [
        {
          id: "stacking",
          title: "Picture 1: stack the base",
          blocks: [
            {
              type: "text",
              text: "Picture the base as a very thin sheet, like one slice of cheese. A prism or cylinder is **the same slice stacked $h$ layers high**.\n\n- One layer has volume equal to the **area of the base**, $B$ (when the layer is 1 unit thick).\n- Stacking $h$ layers gives $B\\times h$.\n- This works for **any** base shape: triangle, rectangle, circle, even an odd shape.",
            },
            {
              type: "callout",
              tone: "why",
              text: "A box 4 long, 3 wide and 2 tall: the floor holds $4\\times3=12$ unit cubes in one layer. There are 2 layers, so the box holds $12\\times2=24$ unit cubes. Layer count times cubes per layer is (base area) times (height).",
            },
          ],
        },
        {
          id: "unrolling",
          title: "Picture 2: unroll the sides",
          blocks: [
            {
              type: "text",
              text: "Cut the wrapper off a can along its height and flatten it. You get a **rectangle**. For a prism, cutting along one edge and flattening the sides also gives one long rectangle.\n\n- The rectangle's **height** is the solid's height $h$.\n- The rectangle's **width** is the distance all the way around the base, which is the **perimeter** $P$ (for a circle, the distance around is called the **circumference**, $2\\pi r$. It is explained fully in \"The cylinder rules\" below).\n- The area of a rectangle is width times height, so the sides have area $P\\times h$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "solid",
                  solid: "cylinder",
                  labels: { r: "r", h: "h" },
                  caption: "Unrolled, the curved side is a rectangle $2\\pi r$ wide and $h$ tall.",
                },
              },
            },
            {
              type: "callout",
              tone: "why",
              text: "The top and bottom of a can are circles, and the band around the middle is the wrapper. If the wrapper goes once around the edge, its width equals the edge's length, the circumference $2\\pi r$. That is why $2\\pi r$ shows up in the lateral area of a cylinder.",
            },
          ],
        },
      ],
    },
    {
      id: "base-tools",
      title: "Tools for finding the base: triangle area, Pythagorean theorem",
      blocks: [
        {
          type: "text",
          text: "Every prism rule needs $P$ and $B$ for the base, and the base is a flat shape. So here are the flat-shape tools for a triangle base. A **right triangle** is a triangle with one square corner (a 90 degree angle). Its two sides that make the square corner are the **legs**. The side across from the square corner is the **hypotenuse**, and it is always the longest side.",
        },
        {
          type: "equation",
          name: "Area of a triangle",
          latex: "A=\\tfrac12bh_{\\triangle}",
          formulaId: "u4.triangle-area",
          inWords: "The area of a triangle is one half times its base times its height.",
          symbols: [
            { symbol: "A", meaning: "Area of the triangle." },
            { symbol: "\\tfrac12", meaning: "One half. A triangle is half of a rectangle with the same base and height." },
            { symbol: "b", meaning: "The length of one side chosen as the base of the triangle." },
            { symbol: "h_{\\triangle}", meaning: "The height of the triangle: the **perpendicular** distance from the base to the opposite corner. The small triangle subscript tells you it is not the prism's height." },
          ],
          use: "Use it to get $B$ when a prism has a triangular base. The height must be perpendicular to the base, not a slanted side.",
          example: "A triangle with base 10 and height 7 has $A=\\tfrac12\\times10\\times7=35$.",
        },
        {
          type: "equation",
          name: "Pythagorean theorem",
          latex: "a^2+b^2=c^2",
          formulaId: "u4.pythagorean",
          inWords: "In a right triangle, the square of leg a plus the square of leg b equals the square of the hypotenuse c.",
          symbols: [
            { symbol: "a,\\ b", meaning: "The two legs: the sides that meet at the square (90 degree) corner." },
            { symbol: "c", meaning: "The hypotenuse: the longest side, opposite the square corner." },
            { symbol: "a^2", meaning: "The exponent 2 means multiply the number by itself: $a^2=a\\times a$." },
          ],
          use: "Use it for a missing side of a **right** triangle, such as a hidden side or height of a triangular base. Missing hypotenuse: $c=\\sqrt{a^2+b^2}$. Missing leg: $a=\\sqrt{c^2-b^2}$.",
          example: "Legs 9 and 12: $c^2=81+144=225$, so $c=\\sqrt{225}=15$.",
        },
        {
          type: "term",
          term: "Equilateral triangle and square root",
          meaning: "An **equilateral triangle** has all three sides the same length. The **square root** of a number, written $\\sqrt{\\ \\ }$, is the number that gives it when multiplied by itself. Example: $\\sqrt{25}=5$ because $5\\times5=25$. When a square root is not a whole number, such as $\\sqrt{27}$, we keep it as a **radical** in an exact answer, and $\\sqrt{27}=3\\sqrt3$ because $27=9\\times3$ and $\\sqrt9=3$.",
        },
        {
          type: "equation",
          name: "Height of an equilateral triangle",
          latex: "h_{\\triangle}=\\dfrac{\\sqrt3}{2}\\,s",
          inWords: "The height of an equilateral triangle equals the square root of 3, divided by 2, times the side length.",
          symbols: [
            { symbol: "s", meaning: "The side length. In an equilateral triangle all three sides are equal." },
            { symbol: "\\sqrt3", meaning: "The square root of 3: the positive number that gives 3 when multiplied by itself. It is about $1.732$." },
            { symbol: "h_{\\triangle}", meaning: "The height of the triangle (perpendicular to one side)." },
          ],
          use: "Use it for an equilateral triangular base. (Altitude is another word for height.) It comes from the Pythagorean theorem: the height splits the triangle into two right triangles with hypotenuse $s$ and one leg $\\tfrac s2$, so $h_{\\triangle}=\\sqrt{s^2-(s/2)^2}$.",
          example: "$s=6$: $h_{\\triangle}=\\sqrt{6^2-3^2}=\\sqrt{27}=3\\sqrt3$, and $\\tfrac{\\sqrt3}{2}\\times6=3\\sqrt3$. The two ways agree.",
        },
      ],
    },
    {
      id: "prism-rules",
      title: "The prism rules",
      blocks: [
        {
          type: "text",
          text: "Here are the three rules for a right prism of any base shape. Use the letters exactly as defined above: $P$ is the perimeter of the base, $B$ is the area of one base, and $h$ is the height (length) of the prism. Each rule comes from the two pictures, so you can rebuild it if you forget it.",
        },
        {
          type: "equation",
          name: "Lateral area of a prism",
          latex: "LA=Ph",
          formulaId: "u4.prism-lateral-area",
          inWords: "The lateral area equals the perimeter of the base times the height.",
          symbols: [
            { symbol: "LA", meaning: "Lateral area: the area of the side faces only (square units)." },
            { symbol: "P", meaning: "Perimeter of the base: the distance around one base." },
            { symbol: "h", meaning: "Height of the prism: the distance between the two bases." },
            { symbol: "Ph", meaning: "No symbol between two letters means multiply: $P\\times h$." },
          ],
          use: "Use it when only the sides are asked for. It needs a **right** prism.",
          example: "The base is a right triangle with sides 3, 4 and 5, and $h=8$. Then $P=3+4+5=12$, so $LA=12\\times8=96$.",
        },
        {
          type: "equation",
          name: "Surface area of a prism",
          latex: "SA=Ph+2B",
          formulaId: "u4.prism-surface-area",
          inWords: "The total surface area equals the lateral area plus two bases.",
          symbols: [
            { symbol: "SA", meaning: "Total surface area: all the outside area (square units)." },
            { symbol: "Ph", meaning: "The lateral area, from the rule above." },
            { symbol: "B", meaning: "The area of **one** base." },
            { symbol: "2B", meaning: "There are two identical bases, so the base area is counted two times." },
          ],
          use: "Use it for the total outside area of a closed right prism.",
          example: "The same prism. The two legs 3 and 4 meet at the square corner, so use one as the triangle's base and the other as its height: $B=\\tfrac12\\times3\\times4=6$. Then $SA=12\\times8+2\\times6=96+12=108$.",
        },
        {
          type: "equation",
          name: "Volume of a prism",
          latex: "V=Bh",
          formulaId: "u4.prism-volume",
          inWords: "The volume equals the area of the base times the height.",
          symbols: [
            { symbol: "V", meaning: "Volume: the space inside (cubic units)." },
            { symbol: "B", meaning: "The area of the base (one base)." },
            { symbol: "h", meaning: "The perpendicular height between the bases." },
          ],
          use: "Use it for any prism, and for a cylinder with $B=\\pi r^2$. It also works for a leaning (oblique) prism if $h$ is the perpendicular height.",
          example: "A prism has a right-triangle base with legs 6 and 8 and height 5. $B=\\tfrac12\\times6\\times8=24$, so $V=24\\times5=120$.",
        },
      ],
    },
    {
      id: "box-rules",
      title: "The box as a special prism",
      blocks: [
        {
          type: "text",
          text: "A **rectangular prism** is a box. Its base is a rectangle, so it can be written with three edges: length $l$, width $w$ and height $h$. A box has 6 faces in 3 matching pairs: top and bottom ($l\\times w$), front and back ($l\\times h$), left and right ($w\\times h$).",
        },
        {
          type: "equation",
          name: "Surface area of a rectangular prism",
          latex: "SA=2lw+2lh+2wh",
          formulaId: "u4.rect-prism-surface-area",
          inWords: "The surface area is two times length times width, plus two times length times height, plus two times width times height.",
          symbols: [
            { symbol: "l", meaning: "Length of the box." },
            { symbol: "w", meaning: "Width of the box." },
            { symbol: "h", meaning: "Height of the box." },
            { symbol: "2lw,\\ 2lh,\\ 2wh", meaning: "Each pair of opposite faces has the same area, so each face area is counted twice." },
          ],
          use: "Use it for the total outside area of a closed box. Mr. Gloade writes it as $2lw+2hw+2lh$: same terms, different order.",
          example: "A box $4\\times3\\times2$: $2(12)+2(8)+2(6)=24+16+12=52$.",
        },
        {
          type: "equation",
          name: "Volume of a rectangular prism",
          latex: "V=lwh",
          formulaId: "u4.rect-prism-volume",
          inWords: "The volume is length times width times height.",
          symbols: [
            { symbol: "V", meaning: "Volume (cubic units)." },
            { symbol: "l,\\ w,\\ h", meaning: "Length, width and height. $lw$ is the base area $B$, so this is $V=Bh$ again." },
          ],
          use: "Use it for any box.",
          example: "A box $4\\times3\\times2$: $V=4\\times3\\times2=24$.",
        },
        {
          type: "equation",
          name: "Volume of a cube",
          latex: "V=s^3",
          inWords: "The volume of a cube is the edge length multiplied by itself three times.",
          symbols: [
            { symbol: "s", meaning: "The edge length. A cube is a box whose length, width and height are all equal to $s$." },
            { symbol: "s^3", meaning: "The exponent 3 means $s\\times s\\times s$." },
          ],
          use: "Use it for a cube only.",
          example: "$s=5$: $V=5\\times5\\times5=125$.",
        },
      ],
    },
    {
      id: "cylinder-rules",
      title: "The cylinder rules",
      blocks: [
        {
          type: "text",
          text: "A cylinder has the same two pictures: stack a circle, and unroll the side into a rectangle. The base is a circle, so first recall the two circle formulas.",
        },
        {
          type: "term",
          term: "Pi ($\\pi$)",
          meaning: "A fixed number, about $3.14159$. If you measure the distance around any circle and divide it by the distance across, you always get pi. It never changes. In exact answers, leave it as the symbol $\\pi$ (say \"pi\"). Only use a decimal when the problem asks you to round.",
        },
        {
          type: "term",
          term: "Circumference ($C$)",
          meaning: "The distance around a circle. It is the perimeter of a circle.",
        },
        {
          type: "equation",
          name: "Circumference of a circle",
          latex: "C=2\\pi r",
          formulaId: "u4.circle-circumference",
          inWords: "The circumference equals two times pi times the radius.",
          symbols: [
            { symbol: "C", meaning: "Circumference: the distance around the circle." },
            { symbol: "2\\pi r", meaning: "$2\\times\\pi\\times r$. Since $d=2r$, this is also $\\pi d$." },
            { symbol: "r", meaning: "The radius." },
          ],
          use: "Use it for the width of the unrolled side of a cylinder.",
          example: "$r=3$: $C=2\\pi\\times3=6\\pi$.",
        },
        {
          type: "equation",
          name: "Area of a circle",
          latex: "B=\\pi r^2",
          formulaId: "u4.circle-area",
          inWords: "The area of a circle equals pi times the radius squared.",
          symbols: [
            { symbol: "B", meaning: "The area of the circular base." },
            { symbol: "\\pi", meaning: "About $3.14159$." },
            { symbol: "r^2", meaning: "The radius times itself, $r\\times r$. Square the radius first, then multiply by $\\pi$. Do not square $\\pi r$." },
          ],
          use: "Use it for the base area $B$ of a cylinder.",
          example: "$r=3$: $B=\\pi\\times3^2=\\pi\\times9=9\\pi$.",
        },
        {
          type: "equation",
          name: "Lateral area of a cylinder",
          latex: "LA=2\\pi rh",
          formulaId: "u4.cylinder-lateral-area",
          inWords: "The lateral area equals two times pi times the radius times the height.",
          symbols: [
            { symbol: "LA", meaning: "Area of the curved side only." },
            { symbol: "2\\pi r", meaning: "The circumference, the width of the unrolled rectangle." },
            { symbol: "h", meaning: "The height of the cylinder, the height of the rectangle." },
          ],
          use: "Use it for the curved side of a right cylinder. It is $Ph$ with $P=2\\pi r$.",
          example: "$r=3$, $h=10$: $LA=2\\pi(3)(10)=60\\pi$.",
        },
        {
          type: "equation",
          name: "Surface area of a cylinder",
          latex: "SA=2\\pi rh+2\\pi r^2",
          formulaId: "u4.cylinder-surface-area",
          inWords: "The surface area equals the curved side plus two circular bases.",
          symbols: [
            { symbol: "2\\pi rh", meaning: "The lateral area (the curved side)." },
            { symbol: "2\\pi r^2", meaning: "Two bases, each of area $\\pi r^2$: $2\\times\\pi r^2$." },
            { symbol: "r,\\ h", meaning: "Radius of the base and height of the cylinder." },
          ],
          use: "Use it for a closed can. An open can (no lid) has only one base, so use $2\\pi rh+\\pi r^2$. It can also be factored as $2\\pi r(h+r)$.",
          example: "$r=3$, $h=10$: $SA=60\\pi+2\\pi(9)=60\\pi+18\\pi=78\\pi$.",
        },
        {
          type: "equation",
          name: "Volume of a cylinder",
          latex: "V=\\pi r^2h",
          formulaId: "u4.cylinder-volume",
          inWords: "The volume equals pi times the radius squared times the height.",
          symbols: [
            { symbol: "V", meaning: "Volume (cubic units)." },
            { symbol: "\\pi r^2", meaning: "The base area $B$." },
            { symbol: "h", meaning: "The height. Multiplying them is $V=Bh$." },
          ],
          use: "Use it for any cylinder. Only the radius is squared.",
          example: "$r=3$, $h=10$: $V=\\pi(3^2)(10)=\\pi(9)(10)=90\\pi$.",
        },
        {
          type: "table",
          headers: ["Quantity", "Prism (any base)", "Cylinder"],
          rows: [
            ["Base area $B$", "Depends on the base shape", "$\\pi r^2$"],
            ["Distance around the base $P$", "Add the sides", "$2\\pi r$"],
            ["Lateral area", "$Ph$", "$2\\pi rh$"],
            ["Surface area", "$Ph+2B$", "$2\\pi rh+2\\pi r^2$"],
            ["Volume", "$Bh$", "$\\pi r^2h$"],
          ],
          caption: "A cylinder is a prism-like solid whose base is a circle. Replace $P$ by $2\\pi r$ and $B$ by $\\pi r^2$.",
        },
      ],
    },
    {
      id: "method",
      title: "Method: the same five steps every time",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Draw and label.** Sketch the solid. Mark the radius (or the sides of the base) and the height. Halve a diameter right away to get the radius.",
            "**Find any missing base length.** For a right-triangle base use the Pythagorean theorem. For an equilateral base use the height formula.",
            "**Find $B$ and $P$** for the base: area and the distance around.",
            "**Choose the formula** that matches the question: volume ($Bh$), lateral area ($Ph$) or surface area ($Ph+2B$).",
            "**Compute, then write the units.** Surface area and lateral area use square units. Volume uses cubic units. Leave answers in terms of $\\pi$ unless told to round.",
          ],
        },
        {
          type: "table",
          headers: ["The question says", "Which formula", "Units"],
          rows: [
            ["How much does it hold? How much fits inside? Capacity", "Volume $V=Bh$", "cubic (cm$^3$)"],
            ["How much paint, wrapping paper or material covers all of it?", "Surface area $SA=Ph+2B$", "square (cm$^2$)"],
            ["How big is the label, the wrapper, the side walls only?", "Lateral area $LA=Ph$", "square (cm$^2$)"],
          ],
        },
      ],
    },
    {
      id: "composite",
      title: "Composite solids: add, subtract, and hidden faces",
      blocks: [
        {
          type: "term",
          term: "Composite solid",
          meaning: "A solid made by joining simpler solids together, or by cutting a simpler solid out of another.",
          example: "A block with a round hole through it is a box with a cylinder removed.",
        },
        {
          type: "list",
          items: [
            "**Volume:** find the volume of each piece. **Add** pieces that are joined. **Subtract** pieces that are cut out.",
            "**Surface area:** faces that are glued together are no longer on the outside, so they do not count. A hole adds new inside surface that does count.",
          ],
        },
        {
          type: "equation",
          name: "Hollow cylinder (washer) volume",
          latex: "V=\\pi\\left(R^2-r^2\\right)h",
          formulaId: "u4.washer-volume",
          inWords: "The volume equals pi times (the outer radius squared minus the inner radius squared), times the height.",
          symbols: [
            { symbol: "R", meaning: "The outer radius (capital R): from the center to the outside wall." },
            { symbol: "r", meaning: "The inner radius (small r): from the center to the edge of the hole." },
            { symbol: "R^2-r^2", meaning: "Square each radius first, then subtract. The ring-shaped base has area $\\pi R^2-\\pi r^2$." },
            { symbol: "h", meaning: "The length of the pipe." },
          ],
          use: "Use it for a pipe or a tube. The outer radius must be bigger than the inner radius ($R>r$), and the inner radius can be 0 for a solid cylinder.",
          example: "$R=5$, $r=3$, $h=4$: $V=\\pi(25-9)(4)=\\pi(16)(4)=64\\pi$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Write $R^2-r^2$, **not** $(R-r)^2$. Subtract the squares. With $R=5$ and $r=3$ the first gives $25-9=16$ but the second gives $(5-3)^2=4$, which is wrong.",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, from easy to hard",
      blocks: [
        {
          type: "example",
          title: "A rectangular box",
          problem: "A box is 8 cm long, 5 cm wide and 3 cm tall. Find its surface area and volume.",
          steps: [
            { text: "Find the area of each of the three face types. Top and bottom use length and width.", math: "lw=8\\times5=40" },
            { text: "Front and back use length and height. Left and right use width and height.", math: "lh=8\\times3=24,\\quad wh=5\\times3=15" },
            { text: "Each type appears twice, so add the three areas and double the total.", math: "SA=2(40+24+15)=2(79)=158" },
            { text: "For volume, multiply the base area (the top face) by the height.", math: "V=40\\times3=120" },
          ],
          answer: "$SA=158\\ \\text{cm}^2$ and $V=120\\ \\text{cm}^3$.",
        },
        {
          type: "example",
          title: "A cylinder given its diameter",
          problem: "A cylinder has a diameter of 8 m and a height of 10 m. Find the lateral area, the total surface area and the volume in terms of $\\pi$.",
          steps: [
            { text: "The formulas use the radius, so halve the diameter.", math: "r=8\\div2=4" },
            { text: "Lateral area is circumference times height.", math: "LA=2\\pi(4)(10)=80\\pi" },
            { text: "Each base has area $\\pi r^2$. Square the radius first.", math: "B=\\pi(4^2)=16\\pi" },
            { text: "Total surface area adds two bases to the lateral area.", math: "SA=80\\pi+2(16\\pi)=80\\pi+32\\pi=112\\pi" },
            { text: "Volume is base area times height.", math: "V=16\\pi\\times10=160\\pi" },
          ],
          answer: "$LA=80\\pi\\ \\text{m}^2$, $SA=112\\pi\\ \\text{m}^2$, $V=160\\pi\\ \\text{m}^3$. As decimals: about $251.3$, $351.9$ and $502.7$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: { type: "solid", solid: "tri-prism", labels: { a: "5 in", b: "12 in", c: "?", l: "10 in" }, caption: "Example 3: a right-triangle base with legs 5 and 12, and a prism 10 in long." },
          },
        },
        {
          type: "example",
          title: "A triangular prism with a missing side",
          problem: "A right triangular prism has a base that is a right triangle with legs 5 in and 12 in. The prism is 10 in long. Find its surface area and volume.",
          steps: [
            { text: "The longest side of the base (the hypotenuse) is missing. Use the Pythagorean theorem.", math: "c=\\sqrt{5^2+12^2}=\\sqrt{25+144}=\\sqrt{169}=13" },
            { text: "The perimeter of the base is the sum of its three sides.", math: "P=5+12+13=30" },
            { text: "The two legs are perpendicular, so one is the base and the other is the height of the triangle.", math: "B=\\tfrac12(5)(12)=30" },
            { text: "Lateral area is perimeter times the length of the prism. Add two bases.", math: "SA=Ph+2B=30(10)+2(30)=300+60=360" },
            { text: "Volume is base area times the length.", math: "V=Bh=30\\times10=300" },
          ],
          answer: "$SA=360\\ \\text{in}^2$ and $V=300\\ \\text{in}^3$.",
        },
        {
          type: "example",
          title: "An equilateral triangular prism with exact radicals",
          problem: "A prism's base is an equilateral triangle with side 6 cm. The prism is 10 cm long. Find the exact surface area and volume.",
          steps: [
            { text: "The triangle's height is not 6. Drop a line from the top corner straight down to the middle of the bottom side. It makes a right triangle with hypotenuse 6 and one leg 3 (half of 6).", math: "h_{\\triangle}=\\sqrt{6^2-3^2}=\\sqrt{36-9}=\\sqrt{27}=3\\sqrt3" },
            { text: "Area of one base. The radical stays in the answer.", math: "B=\\tfrac12(6)(3\\sqrt3)=9\\sqrt3" },
            { text: "The three sides are each 6, so the perimeter is 18. Lateral area is perimeter times length.", math: "LA=18\\times10=180" },
            { text: "Add the two bases.", math: "SA=180+2(9\\sqrt3)=180+18\\sqrt3" },
            { text: "Volume is base area times length.", math: "V=9\\sqrt3\\times10=90\\sqrt3" },
            { text: "As a check, use $\\sqrt3\\approx1.732$ to get decimals.", math: "SA\\approx180+31.2=211.2,\\quad V\\approx155.9" },
          ],
          answer: "$SA=180+18\\sqrt3\\ \\text{cm}^2\\ (\\approx211.2)$ and $V=90\\sqrt3\\ \\text{cm}^3\\ (\\approx155.9)$. You cannot combine $180$ and $18\\sqrt3$ because they are not like terms.",
        },
        {
          type: "example",
          title: "A word problem with rounding",
          problem: "A soup can has a diameter of 6.6 cm and a height of 10 cm. How much soup does it hold, and how much paper is needed for its label (the curved side only)? Round to the nearest tenth. Use $\\pi\\approx3.14159$.",
          steps: [
            { text: "\"Hold\" means volume. \"Label\" means lateral area. First halve the diameter.", math: "r=6.6\\div2=3.3" },
            { text: "Volume: square the radius first, then multiply by $\\pi$ and the height.", math: "V=\\pi(3.3)^2(10)=\\pi(10.89)(10)=108.9\\pi\\approx342.1" },
            { text: "Label: circumference times height.", math: "LA=2\\pi(3.3)(10)=66\\pi\\approx207.3" },
          ],
          answer: "The can holds about $342.1\\ \\text{cm}^3$. The label is about $207.3\\ \\text{cm}^2$.",
        },
        {
          type: "example",
          title: "A pipe: a composite solid with a hole",
          problem: "A metal pipe is 12 cm long. Its outer diameter is 10 cm and its inner diameter is 4 cm. It is open at both ends. Find the volume of metal and the total surface area, including the inside, in terms of $\\pi$.",
          steps: [
            { text: "Halve each diameter to get radii.", math: "R=10\\div2=5,\\quad r=4\\div2=2" },
            { text: "The metal is the big cylinder with the small cylinder (the hole) removed, so subtract.", math: "V=\\pi(5^2)(12)-\\pi(2^2)(12)=300\\pi-48\\pi=252\\pi" },
            { text: "Check with the washer formula.", math: "V=\\pi(25-4)(12)=\\pi(21)(12)=252\\pi" },
            { text: "Surface area has four parts. First the outer and the inner curved surfaces.", math: "\\text{outer}=2\\pi(5)(12)=120\\pi,\\quad \\text{inner}=2\\pi(2)(12)=48\\pi" },
            { text: "Each open end is a ring: the big circle minus the hole.", math: "\\text{one ring}=\\pi(5^2)-\\pi(2^2)=25\\pi-4\\pi=21\\pi" },
            { text: "Add everything, counting both rings.", math: "SA=120\\pi+48\\pi+2(21\\pi)=168\\pi+42\\pi=210\\pi" },
          ],
          answer: "$V=252\\pi\\ \\text{cm}^3$ (about $791.7$) and $SA=210\\pi\\ \\text{cm}^2$ (about $659.7$).",
        },
      ],
    },
    {
      id: "practice",
      title: "Check yourself",
      blocks: [
        {
          type: "try",
          prompt: "A cylinder has radius 3 and height 7. Find its **lateral** area in terms of $\\pi$.",
          hint: "Unrolled, the side is a rectangle. Its width is the circumference.",
          answer: "$LA=2\\pi(3)(7)=42\\pi$.",
        },
        {
          type: "try",
          prompt: "A prism is 5 units long. Its base is a right triangle with legs 6 and 8. Find its volume.",
          hint: "Find the area of the base first. Do not forget the one half.",
          answer: "$B=\\tfrac12(6)(8)=24$, so $V=24\\times5=120$ cubic units.",
        },
        {
          type: "try",
          prompt: "A closed can has radius 3 and height 10. Find its total surface area in terms of $\\pi$, then round to the nearest tenth.",
          hint: "Add two circular bases to the lateral area.",
          answer: "$SA=2\\pi(3)(10)+2\\pi(3^2)=60\\pi+18\\pi=78\\pi\\approx245.0$ square units.",
        },
        {
          type: "try",
          prompt: "A pipe has outer radius 5, inner radius 3 and length 4. Find the volume of the material.",
          hint: "Use $R^2-r^2$, not $(R-r)^2$.",
          answer: "$V=\\pi(25-9)(4)=64\\pi$ cubic units, about $201.1$.",
        },
        {
          type: "try",
          prompt: "A prism has an equilateral triangle base with side 4 and length 10. Find its exact volume.",
          hint: "First find the triangle's height with $\\sqrt{4^2-2^2}$, then $B=\\tfrac12bh_{\\triangle}$.",
          answer: "$h_{\\triangle}=\\sqrt{16-4}=\\sqrt{12}=2\\sqrt3$. $B=\\tfrac12(4)(2\\sqrt3)=4\\sqrt3$. $V=4\\sqrt3\\times10=40\\sqrt3$ cubic units, about $69.3$.",
        },
        {
          type: "try",
          prompt: "A box is 6 long, 4 wide and 5 tall. Find its surface area and volume.",
          hint: "Find the three face areas $lw$, $lh$, $wh$, add them, then double.",
          answer: "$lw=24$, $lh=30$, $wh=20$. $SA=2(24+30+20)=148$ square units. $V=6\\times4\\times5=120$ cubic units.",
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
            ["Using the diameter in $\\pi r^2h$ or $2\\pi rh$", "Both use the radius. Using $8$ instead of $4$ makes the volume 4 times too large (and the lateral area 2 times too large).", "Write $r=$ first and halve any diameter immediately."],
            ["Counting one base, or the bases in lateral area", "$LA$ is only the sides. $SA=LA+2B$ has exactly two bases.", "Ask whether the question wants lateral or total."],
            ["Using the slanted side of a triangle as its height, or leaving out $\\tfrac12$", "A triangle's area uses the perpendicular height and is half a rectangle.", "Draw the perpendicular height. Use the Pythagorean theorem if needed."],
            ["Using $LA=Bh$", "The unrolled rectangle is $P$ wide, not $B$.", "Perimeter goes with lateral area. Base area goes with volume and the end caps."],
            ["Adding a hole's volume", "A hole removes volume. It adds inside surface.", "Mark each piece \"add\" or \"remove\" before computing."],
            ["Wrong units", "Area is square units and volume is cubic units.", "Check the unit exponent against what you computed."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Leaning solids. $LA=Ph$ and $LA=2\\pi rh$ are for **right** solids. Volume $V=Bh$ still works for a leaning solid if $h$ is the straight-up perpendicular height, not the slanted side.",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on Mr. Gloade's tests and the end-of-course exam (EOC)",
      blocks: [
        {
          type: "list",
          items: [
            "Mr. Gloade writes $LA=ph$, $SA=LA+2B$ and $V=Bh$. For a cylinder he writes $SA=2(\\pi r^2)+2\\pi r\\cdot h$. For a box he writes $SA=2lw+2hw+2lh$.",
            "For a triangular prism he writes $2(\\tfrac12bh)$ for the two bases, then adds each rectangle separately (for example $3\\cdot8$, $4\\cdot8$, $5\\cdot8$). This is the same as $Ph+2B$.",
            "Triangles with a hidden side or altitude (for example $4$, $4\\sqrt3$, $8$) need the Pythagorean theorem. Honors-level problems use these irrational lengths and composite solids with three or more pieces.",
            "Read the rounding rule on each sheet: nearest tenth for cylinders, nearest whole number for prisms, and \"in terms of $\\pi$\" means leave $\\pi$ in the answer.",
            "Homework: Pearson Practice 10-3 (lateral and surface area) and Practice 10-5 (volume, including composite figures).",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Correction to a handout answer key. For a prism with an equilateral base of side 3 ft and length 9 ft, the base area is $\\tfrac12(3)(2.598)\\approx3.9$, so $V\\approx3.9\\times9\\approx35.1\\ \\text{ft}^3$. An answer of about $70.2$ is twice too large because it left out the $\\tfrac12$.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Remember"],
    rows: [
      ["Volume (any prism or cylinder)", "$V=Bh$", "Cubic units. $B$ is the area of one base. Cylinder: $\\pi r^2h$."],
      ["Lateral area", "$LA=Ph$; cylinder $2\\pi rh$", "Sides only. Unrolls into a rectangle. Right solids."],
      ["Total surface area", "$SA=Ph+2B$; cylinder $2\\pi rh+2\\pi r^2$", "Two bases. Square units."],
      ["Box", "$SA=2lw+2lh+2wh$; $V=lwh$", "Three pairs of faces. Cube: $s^3$."],
      ["Triangle base", "$B=\\tfrac12bh_{\\triangle}$; $a^2+b^2=c^2$", "Use the perpendicular height. Equilateral: $\\tfrac{\\sqrt3}{2}s$."],
      ["Hollow cylinder", "$V=\\pi(R^2-r^2)h$", "Subtract the squares. Both ends open: count the inside."],
      ["Radius or diameter", "$r=d\\div2$", "Halve first. Every formula needs $r$."],
    ],
  },
  practice: [
    "u4.prism-cylinder.cylinder",
    "u4.prism-cylinder.prism",
    "u4.prism-cylinder.word",
    "u4.composite-solids.volume",
    "u4.composite-solids.surface-area",
  ],
};
