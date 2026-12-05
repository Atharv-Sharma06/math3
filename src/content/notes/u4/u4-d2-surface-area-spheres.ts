import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u4-d2-surface-area-spheres",
  unitId: "u4",
  title: "Surface Area (and Volume of Spheres)",
  subtitle: "How much skin a ball has, how much space is inside it, and how to find the radius when it is hidden.",
  bigIdea:
    "A **sphere** is a perfectly round ball. Its **surface area** is the size of its outside skin, and its **volume** is the amount of space inside. Both depend on one number only, the **radius**, so every problem comes down to finding the radius and putting it into the right formula. Going backward from a circumference, a volume or a surface area to the radius is the harder part and is what Mr. Gloade tests at the Honors level.",
  before: ["f-fractions", "f-order-of-operations", "f-exponents-roots", "f-solving-equations", "f-geometry-basics", "u4-d1-circles"],
  videos: [
    {
      youtubeId: "EbiwNnyDUoM",
      title: "Volume and Surface Area of a Sphere Formula, Examples, Word Problems, Geometry",
      seconds: 669,
      why: "The surface area and volume formulas for a sphere, with examples and word problems. Watch it with **The two sphere formulas** and **Worked examples**.",
    },
    {
      youtubeId: "-moMJhsnkU0",
      title: "How To Calculate The Radius of a Sphere Given The Volume",
      seconds: 330,
      why: "How to work backward from a sphere's volume to its radius. Goes with **Working backward to find the radius**.",
    },
    {
      youtubeId: "aXEcU-M_qNA",
      title: "Surface Area of a Sphere",
      seconds: 80,
      why: "A short look at the surface area of a sphere. Goes with **Surface area: the formula**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a sphere is and why you care",
      blocks: [
        {
          type: "text",
          text: "A basketball, a globe and a marble are all shaped like spheres. If you want to know how much leather covers the basketball, or how much air fits inside it, you need two measurements. These notes teach you both, from the beginning.",
        },
        {
          type: "visual",
          visual: {
            kind: "solid-3d",
            props: { solid: "sphere" },
            caption: "Rotate the sphere. Every line from the center to the surface has the same length.",
          },
        },
        {
          type: "text",
          text: "A **circle** is a flat round shape, like a coin lying on a table. A **sphere** is the same idea in **3-D** (three dimensions: length, width and height). It is a round solid, like a ball. Every measurement in these notes is a **length** (how far from one point to another), an **area** (how much flat surface) or a **volume** (how much space inside).",
        },
      ],
      subsections: [
        {
          id: "words",
          title: "The words you need",
          blocks: [
            {
              type: "term",
              term: "Sphere",
              meaning: "The set of all points in space that are the same distance from one fixed point, called the center. It is the surface of a ball, not the filling.",
              example: "A basketball is close to a sphere.",
            },
            {
              type: "term",
              term: "Squared and cubed",
              meaning: "**Squared** means a number multiplied by itself once: $r^2=r\\times r$. **Cubed** means a number multiplied by itself twice more, three copies in all: $r^3=r\\times r\\times r$. The small raised number is called the **exponent**.",
              example: "$5^2=5\\times5=25$ and $2^3=2\\times2\\times2=8$.",
            },
            {
              type: "term",
              term: "Center",
              meaning: "The fixed point in the middle of the sphere. Every point on the sphere is the same distance from it.",
            },
            {
              type: "term",
              term: "Radius ($r$)",
              meaning: "The distance from the center to any point on the surface. It is a **length**, so it is measured in units such as cm or inches. Every radius of one sphere is the same length.",
              example: "If a ball is 6 cm from its center to its surface, then $r=6$ cm.",
            },
            {
              type: "term",
              term: "Diameter ($d$)",
              meaning: "A straight line through the center that joins two points on the surface. It is two radii end to end, so $d=2r$ and $r=\\dfrac{d}{2}$.",
              example: "A ball with diameter 14 in has radius $14\\div2=7$ in.",
            },
            {
              type: "term",
              term: "Surface area",
              meaning: "The total area of the outside surface. Area counts how many unit squares cover a surface, so it is measured in **square units** such as $\\text{cm}^2$.",
              example: "The amount of paint needed to cover a ball.",
            },
            {
              type: "term",
              term: "Volume",
              meaning: "The amount of space inside a solid. Volume counts how many unit cubes fit inside, so it is measured in **cubic units** such as $\\text{cm}^3$.",
              example: "The amount of air in a ball.",
            },
            {
              type: "term",
              term: "Circumference ($C$)",
              meaning: "The distance around a circle. On a sphere, it is the distance around the widest circle, like the equator of a globe. It is a length.",
            },
            {
              type: "term",
              term: "$\\pi$ (pi)",
              meaning: "A fixed number, about $3.14159$, that appears in every circle and sphere formula. If you measure around any circle and divide by the distance straight across it, you always get $\\pi$. It never ends and never repeats as a decimal.",
              example: "The key $\\pi$ on a calculator holds many more digits than $3.14$.",
            },
            {
              type: "term",
              term: "In terms of $\\pi$ (exact answer)",
              meaning: "An answer that keeps the symbol $\\pi$ instead of turning it into a decimal. It is exact, because no rounding has happened.",
              example: "$144\\pi$ is exact. $452.4$ is a rounded value.",
            },
          ],
        },
        {
          id: "warning-radius-diameter",
          title: "Radius or diameter: read the figure",
          blocks: [
            {
              type: "callout",
              tone: "warning",
              text: "On a labeled figure, an arrow that ends at the center shows the **radius**. A label stretched all the way across the sphere shows the **diameter**. The formulas below need the radius, so check which one you were given. On Mr. Gloade's review packet the 4 m label across the sphere is a diameter, so $r=2$ m.",
            },
          ],
        },
      ],
    },
    {
      id: "formulas",
      title: "The two sphere formulas",
      blocks: [
        {
          type: "text",
          text: "A sphere is fully described by its radius. Here it is with $r$ marked. Then come the two formulas.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: { type: "solid", solid: "sphere", labels: { r: "r" }, caption: "A sphere is described completely by its radius." },
            caption: "A sphere is described completely by its radius.",
          },
        },
      ],
      subsections: [
        {
          id: "sa-formula",
          title: "Surface area: the formula",
          blocks: [
            {
              type: "text",
              text: "Find the biggest flat circle that fits through the center of the sphere, like the equator. Its area is $\\pi r^2$. The whole surface of the sphere has exactly **4 times** that area. That fact gives the formula.",
            },
            {
              type: "equation",
              name: "Surface area of a sphere",
              latex: "SA=4\\pi r^2",
              inWords: "Surface area equals 4 times pi times the radius squared.",
              symbols: [
                { symbol: "SA", meaning: "surface area, in square units (such as $\\text{cm}^2$)" },
                { symbol: "4", meaning: "a fixed number: the surface is 4 times the area of the sphere's biggest circle" },
                { symbol: "\\pi", meaning: "pi, about $3.14159$" },
                { symbol: "r", meaning: "the radius of the sphere, a length" },
                { symbol: "r^2", meaning: "the radius times itself, $r\\times r$. Only $r$ is squared, not the 4 or the $\\pi$." },
              ],
              use: "Use it for the outside skin of a ball. The radius must be positive, $r>0$. If the diameter is given, halve it first.",
              example: "A sphere has $r=5$ m. Square the radius: $5^2=25$. Then $SA=4\\pi(25)=100\\pi\\ \\text{m}^2$, about $314.2\\ \\text{m}^2$.",
              formulaId: "u4.sphere-surface-area",
            },
          ],
        },
        {
          id: "volume-formula",
          title: "Volume: the formula",
          blocks: [
            {
              type: "text",
              text: "Volume has $r^3$ because it is three-dimensional: it measures length, width and height at once. The fraction $\\tfrac43$ comes from the shape of a ball.",
            },
            {
              type: "equation",
              name: "Volume of a sphere",
              latex: "V=\\tfrac43\\pi r^3",
              inWords: "Volume equals four thirds times pi times the radius cubed.",
              symbols: [
                { symbol: "V", meaning: "volume, in cubic units (such as $\\text{cm}^3$)" },
                { symbol: "\\tfrac43", meaning: "the fraction four thirds. Multiplying by it means multiply by 4, then divide by 3. (Do the cubing of $r$ first.)" },
                { symbol: "\\pi", meaning: "pi, about $3.14159$" },
                { symbol: "r", meaning: "the radius of the sphere, a length" },
                { symbol: "r^3", meaning: "the radius cubed, $r\\times r\\times r$. Only $r$ is cubed." },
              ],
              use: "Use it for the space inside a ball. $r>0$. Cube the radius first, then multiply by $\\tfrac43\\pi$.",
              example: "A sphere has $r=6$ cm. Cube: $6^3=6\\times6\\times6=216$. Then $\\tfrac43\\times216=288$. So $V=288\\pi\\ \\text{cm}^3$.",
              formulaId: "u4.sphere-volume",
            },
            {
              type: "callout",
              tone: "why",
              text: "The exponent matches the kind of measure. Area has two dimensions, so it uses $r^2$. Volume has three, so it uses $r^3$. This is also why the units differ: $\\text{cm}\\times\\text{cm}=\\text{cm}^2$ for area, and $\\text{cm}\\times\\text{cm}\\times\\text{cm}=\\text{cm}^3$ for volume.",
            },
          ],
        },
        {
          id: "compare",
          title: "The two formulas side by side",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "Surface area", "Volume"],
              rows: [
                ["It measures", "The outside skin", "The space inside"],
                ["Formula", "$4\\pi r^2$", "$\\tfrac43\\pi r^3$"],
                ["Power of $r$", "2 (squared)", "3 (cubed)"],
                ["Units", "Square units, like $\\text{cm}^2$", "Cubic units, like $\\text{cm}^3$"],
                ["Real example", "Paint for a ball", "Air in a ball"],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Square or cube **only the radius**. $4\\pi r^2$ means $4\\times\\pi\\times r\\times r$. It does not mean $(4r)^2$. In the same way, $\\tfrac43\\pi r^3$ does not mean $(\\tfrac43\\pi r)^3$.",
            },
          ],
        },
      ],
    },
    {
      id: "circumference",
      title: "Circumference: the link to the radius",
      blocks: [
        {
          type: "text",
          text: "Real objects, such as a baseball or a rubber ball, are easier to measure with a tape around the middle than with a ruler through the center. That tape gives the circumference. A formula connects it to the radius.",
        },
        {
          type: "equation",
          name: "Circumference of a circle",
          latex: "C=2\\pi r=\\pi d",
          inWords: "Circumference equals 2 times pi times the radius, which is also pi times the diameter.",
          symbols: [
            { symbol: "C", meaning: "circumference, the distance around, a length" },
            { symbol: "2\\pi r", meaning: "2 times pi times the radius" },
            { symbol: "\\pi d", meaning: "pi times the diameter. It is the same value, because $d=2r$." },
            { symbol: "r", meaning: "the radius" },
            { symbol: "d", meaning: "the diameter, $d=2r$" },
          ],
          use: "Use it to go from a radius or diameter to the distance around, or backward to get the radius. $r>0$.",
          example: "A circle has $r=3$ cm. Then $C=2\\pi(3)=6\\pi\\approx18.85$ cm.",
          formulaId: "u4.circle-circumference",
        },
        {
          type: "equation",
          name: "Radius from the circumference",
          latex: "r=\\dfrac{C}{2\\pi}",
          inWords: "The radius equals the circumference divided by 2 times pi.",
          symbols: [
            { symbol: "r", meaning: "the radius" },
            { symbol: "C", meaning: "the circumference, in length units" },
            { symbol: "2\\pi", meaning: "the number you divide by. Divide by the whole $2\\pi$, not by $\\pi$ alone." },
          ],
          use: "Use it when a problem gives the distance around a ball. It comes from $C=2\\pi r$ by dividing both sides by $2\\pi$, which undoes the multiplication.",
          example: "A circle has $C=18\\pi$ cm. Then $r=\\dfrac{18\\pi}{2\\pi}=9$ cm, because the $\\pi$ in the top and the $\\pi$ in the bottom cancel. Cancel means a number on top and the same number on the bottom divide to make 1, so both disappear.",
        },
      ],
    },
    {
      id: "exact-rounded",
      title: "Exact answers and rounded answers",
      blocks: [
        {
          type: "text",
          text: "There are two ways to give an answer, and the problem says which one it wants.",
        },
        {
          type: "table",
          headers: ["The problem says", "What you write", "Example for $r=6$, surface area"],
          rows: [
            ["\"In terms of $\\pi$\" or \"leave in terms of $\\pi$\"", "Do the arithmetic and leave $\\pi$ in the answer.", "$4\\pi(36)=144\\pi\\ \\text{cm}^2$"],
            ["\"Round to the nearest tenth\"", "Use the $\\pi$ key, then round to 1 decimal place.", "$144\\pi\\approx452.4\\ \\text{cm}^2$"],
            ["\"Round to the nearest whole number\"", "Use the $\\pi$ key, then round to a whole number.", "$144\\pi\\approx452\\ \\text{cm}^2$"],
          ],
          caption: "Mr. Gloade asks for the nearest tenth on direct problems, and the nearest whole number when you first work backward from a volume or a circumference. Put units on every answer.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Keep every digit in your calculator until the very last step, then round once. A rounded radius gets squared or cubed, so a small rounding error grows.",
        },
      ],
    },
    {
      id: "work-backward",
      title: "Working backward to find the radius",
      blocks: [
        {
          type: "text",
          text: "Often the radius is not given. You get a circumference, a volume or a surface area instead. The plan is always the same: **find $r$ first, then use $r$ in the formula for the quantity you want.**",
        },
        {
          type: "table",
          headers: ["You are given", "Formula for $r$", "Type of operation"],
          rows: [
            ["Diameter $d$", "$r=\\dfrac{d}{2}$", "Divide by 2"],
            ["Circumference $C$", "$r=\\dfrac{C}{2\\pi}$", "Divide by $2\\pi$"],
            ["Surface area $SA$", "$r=\\sqrt{\\dfrac{SA}{4\\pi}}$", "Square root"],
            ["Volume $V$", "$r=\\sqrt[3]{\\dfrac{3V}{4\\pi}}$", "Cube root"],
          ],
        },
      ],
      subsections: [
        {
          id: "roots",
          title: "Square roots and cube roots",
          blocks: [
            {
              type: "term",
              term: "Square root ($\\sqrt{\\ }$)",
              meaning: "The square root of a number is the positive number that gives that number when you multiply it by itself. It undoes squaring.",
              example: "$\\sqrt{49}=7$ because $7\\times7=49$.",
            },
            {
              type: "term",
              term: "Cube root ($\\sqrt[3]{\\ }$)",
              meaning: "The cube root of a number is the number that gives that number when you multiply it by itself three times. It undoes cubing. The small 3 is the **index**: it says which root.",
              example: "$\\sqrt[3]{1728}=12$ because $12\\times12\\times12=1728$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Match the root to the exponent. $r^2$ is undone by a **square** root. $r^3$ is undone by a **cube** root. The volume formula has $r^3$, so a volume needs a cube root. A square root there gives a wrong radius.",
            },
          ],
        },
        {
          id: "radius-from-sa",
          title: "Radius from the surface area",
          blocks: [
            {
              type: "equation",
              name: "Radius from the surface area",
              latex: "r=\\sqrt{\\dfrac{SA}{4\\pi}}",
              inWords: "The radius equals the square root of the surface area divided by 4 times pi.",
              symbols: [
                { symbol: "r", meaning: "the radius" },
                { symbol: "SA", meaning: "the given surface area, in square units" },
                { symbol: "4\\pi", meaning: "the number you divide by. It comes from $SA=4\\pi r^2$." },
                { symbol: "\\sqrt{\\ }", meaning: "square root, which undoes the square on $r$" },
              ],
              use: "Use it when the surface area is given. First divide both sides of $SA=4\\pi r^2$ by $4\\pi$ to get $r^2=\\frac{SA}{4\\pi}$, then take the square root. $SA>0$.",
              example: "$SA=144\\pi$. Then $r^2=\\dfrac{144\\pi}{4\\pi}=36$, so $r=\\sqrt{36}=6$.",
            },
          ],
        },
        {
          id: "radius-from-v",
          title: "Radius from the volume",
          blocks: [
            {
              type: "equation",
              name: "Radius from a sphere's volume",
              latex: "r=\\sqrt[3]{\\dfrac{3V}{4\\pi}}",
              inWords: "The radius equals the cube root of 3 times the volume, divided by 4 times pi.",
              symbols: [
                { symbol: "r", meaning: "the radius" },
                { symbol: "V", meaning: "the given volume, in cubic units" },
                { symbol: "3V", meaning: "3 times the volume. Multiplying by 3 undoes the division by 3 in $\\tfrac43$." },
                { symbol: "4\\pi", meaning: "what you divide by, from $\\tfrac43\\pi r^3=V$" },
                { symbol: "\\sqrt[3]{\\ }", meaning: "cube root, which undoes the cube on $r$" },
              ],
              use: "Use it when the volume is given. It comes from $V=\\tfrac43\\pi r^3$: multiply both sides by 3, divide both sides by $4\\pi$ to get $r^3$, then take the cube root. $V>0$.",
              example: "$V=288\\pi$. Then $r^3=\\dfrac{3(288\\pi)}{4\\pi}=\\dfrac{864}{4}=216$, so $r=\\sqrt[3]{216}=6$.",
              formulaId: "u4.sphere-radius-from-volume",
            },
          ],
        },
      ],
    },
    {
      id: "hemisphere",
      title: "Hemispheres (half a sphere)",
      blocks: [
        {
          type: "text",
          text: "Domes, bowls and the round cap on a silo are shaped like half a sphere. Mr. Gloade's materials give only the whole-sphere formulas, but half-spheres show up in composite solids and on state tests, so you need them.",
        },
        {
          type: "term",
          term: "Hemisphere",
          meaning: "Half of a sphere, cut by a flat plane through the center. It has a curved surface and one flat circular face.",
          example: "A cereal bowl turned upside down.",
        },
        {
          type: "equation",
          name: "Hemisphere",
          latex: "V=\\tfrac23\\pi r^3,\\qquad SA_{\\text{curved}}=2\\pi r^2,\\qquad SA_{\\text{total}}=3\\pi r^2",
          inWords: "The volume is two thirds pi r cubed. The curved surface is 2 pi r squared. The total surface, with the flat face, is 3 pi r squared.",
          symbols: [
            { symbol: "V", meaning: "volume of the half-sphere, in cubic units" },
            { symbol: "\\tfrac23", meaning: "half of $\\tfrac43$, because the hemisphere is half the sphere" },
            { symbol: "SA_{\\text{curved}}", meaning: "the curved surface only. It is half of $4\\pi r^2$." },
            { symbol: "SA_{\\text{total}}", meaning: "the curved surface plus the flat circular face, $2\\pi r^2+\\pi r^2$" },
            { symbol: "\\pi r^2", meaning: "the area of the flat circular face" },
            { symbol: "r", meaning: "the radius" },
          ],
          use: "Use it for bowls and domes. Decide whether the flat face is on the outside before you add it. If the flat face is glued to another solid, leave it out.",
          example: "A hemisphere has $r=6$. Then $V=\\tfrac23\\pi(216)=144\\pi$, and $SA_{\\text{total}}=3\\pi(36)=108\\pi$.",
          formulaId: "u4.hemisphere",
        },
      ],
    },
    {
      id: "scaling",
      title: "How the measures change with the radius",
      blocks: [
        {
          type: "text",
          text: "Because $SA$ has $r^2$ and $V$ has $r^3$, changing the radius changes the two measures by different amounts. If you multiply the radius by a number $k$, the surface area is multiplied by $k^2$ and the volume by $k^3$.",
        },
        {
          type: "table",
          headers: ["Radius is multiplied by", "Surface area is multiplied by", "Volume is multiplied by"],
          rows: [
            ["2 (doubled)", "$2^2=4$", "$2^3=8$"],
            ["3 (tripled)", "$3^2=9$", "$3^3=27$"],
            ["$\\tfrac12$ (halved)", "$(\\tfrac12)^2=\\tfrac14$", "$(\\tfrac12)^3=\\tfrac18$"],
          ],
          caption: "Check with $r=1$ and $r=2$: $SA$ goes from $4\\pi$ to $16\\pi$ (4 times) and $V$ goes from $\\tfrac43\\pi$ to $\\tfrac{32}{3}\\pi$ (8 times).",
        },
        {
          type: "callout",
          tone: "why",
          text: "A bigger ball has more skin, but it has much more inside. Doubling every length makes 8 copies of the original fit inside, so the volume is 8 times as large. The skin only stretches in two directions, so it is 4 times as large.",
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
            "**Write down what you are given and what you want.** Say whether it is a radius, diameter, circumference, surface area or volume.",
            "**Find the radius.** Halve a diameter. Use $r=\\frac{C}{2\\pi}$ for a circumference, a square root for a surface area, a cube root for a volume.",
            "**Put $r$ in the formula you want.** Do the exponent on $r$ first, then multiply.",
            "**Round only once, at the end.** Keep the full value in your calculator, or leave $\\pi$ in the answer if asked.",
            "**Write the units.** Square units for surface area, cubic units for volume, plain units for a length.",
          ],
        },
        {
          type: "try",
          prompt: "A sphere has radius $9$. Find its volume in terms of $\\pi$.",
          answer: "$V=\\tfrac43\\pi(9)^3=\\tfrac43\\pi(729)=972\\pi$ (cubic units).",
          hint: "Cube the radius first: $9\\times9\\times9$. Then multiply by $\\tfrac43$.",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Example 1: radius given, exact answer",
          problem: "A sphere has radius $6$ cm. Find its surface area and volume in terms of $\\pi$.",
          steps: [
            { text: "The radius is given, so no conversion is needed. Square the radius for the surface area.", math: "6^2=36" },
            { text: "Surface area is $4\\pi r^2$. Multiply the 4 by 36.", math: "SA=4\\pi(36)=144\\pi" },
            { text: "For the volume, cube the radius: $6\\times6\\times6$.", math: "6^3=216" },
            { text: "Volume is $\\tfrac43\\pi r^3$. Multiplying by $\\tfrac43$ means multiply by 4, divide by 3: $216\\times4=864$ and $864\\div3=288$.", math: "V=\\tfrac43\\pi(216)=288\\pi" },
            { text: "Add the units: square units for the area, cubic units for the volume." },
          ],
          answer: "$SA=144\\pi\\ \\text{cm}^2$ and $V=288\\pi\\ \\text{cm}^3$.",
        },
        {
          type: "example",
          title: "Example 2: diameter given, rounded answer",
          problem: "A sphere has diameter $14$ in. Find its surface area and volume to the nearest tenth.",
          steps: [
            { text: "The formulas need the radius, not the diameter. Halve the diameter.", math: "r=\\dfrac{14}{2}=7" },
            { text: "Square the radius: $7\\times7=49$. Then multiply by $4\\pi$.", math: "SA=4\\pi(49)=196\\pi" },
            { text: "Now use the calculator's $\\pi$ key and round to one decimal place.", math: "196\\pi\\approx615.8" },
            { text: "Cube the radius: $7\\times7\\times7=343$. Then multiply by $\\tfrac43\\pi$.", math: "V=\\tfrac43\\pi(343)=\\dfrac{1372}{3}\\pi" },
            { text: "Use the $\\pi$ key and round to one decimal place.", math: "\\dfrac{1372}{3}\\pi\\approx1436.8" },
          ],
          answer: "$SA\\approx615.8\\ \\text{in}^2$ and $V\\approx1436.8\\ \\text{in}^3$.",
        },
        {
          type: "example",
          title: "Example 3: a hemisphere",
          problem: "A solid dome is a hemisphere with radius $6$ m. Find its volume and its total surface area, including the flat base, in terms of $\\pi$.",
          steps: [
            { text: "The volume is half of the full sphere's volume. Use $\\tfrac23\\pi r^3$ with $6^3=216$.", math: "V=\\tfrac23\\pi(216)=144\\pi" },
            { text: "The curved part is half of $4\\pi r^2$, which is $2\\pi r^2$.", math: "2\\pi(36)=72\\pi" },
            { text: "The question says to include the flat base. It is a circle of area $\\pi r^2$.", math: "\\pi(36)=36\\pi" },
            { text: "Add the curved part and the flat face.", math: "SA_{\\text{total}}=72\\pi+36\\pi=108\\pi" },
          ],
          answer: "$V=144\\pi\\ \\text{m}^3$ and $SA_{\\text{total}}=108\\pi\\ \\text{m}^2$.",
        },
        {
          type: "example",
          title: "Example 4: from a circumference",
          problem: "The circumference of a rubber ball is $13$ cm. Find its surface area to the nearest tenth.",
          steps: [
            { text: "Use the circumference formula to find the radius. Divide by $2\\pi$.", math: "r=\\dfrac{13}{2\\pi}\\approx2.069" },
            { text: "Keep this radius unrounded in the calculator. Square it, then multiply by $4\\pi$.", math: "SA=4\\pi\\left(\\dfrac{13}{2\\pi}\\right)^2" },
            { text: "Squaring gives $\\dfrac{169}{4\\pi^2}$. The 4 on top cancels with the 4 on the bottom, and one $\\pi$ on top cancels with one $\\pi$ on the bottom. That leaves a simpler form you can enter in one go.", math: "SA=\\dfrac{169}{\\pi}\\approx53.8" },
          ],
          answer: "$SA\\approx53.8\\ \\text{cm}^2$.",
        },
        {
          type: "example",
          title: "Example 4b: volume from the same circumference",
          problem: "The rubber ball in Example 4 has circumference $13$ cm. Find its volume to the nearest tenth.",
          steps: [
            { text: "Find the radius the same way. Divide the circumference by $2\\pi$. Keep it unrounded.", math: "r=\\dfrac{13}{2\\pi}" },
            { text: "Cube the radius. The top is $13\\times13\\times13=2197$. The bottom is $(2\\pi)^3=8\\pi^3$.", math: "r^3=\\dfrac{2197}{8\\pi^3}" },
            { text: "Multiply by $\\tfrac43\\pi$. One $\\pi$ cancels. Then $\\tfrac{4}{3}\\times\\tfrac{1}{8}=\\tfrac{1}{6}$.", math: "V=\\tfrac43\\pi\\cdot\\dfrac{2197}{8\\pi^3}=\\dfrac{2197}{6\\pi^2}\\approx37.1" },
          ],
          answer: "$V\\approx37.1\\ \\text{cm}^3$.",
        },
        {
          type: "example",
          title: "Example 5: from a volume to a surface area",
          problem: "A sphere has volume $4500\\pi\\ \\text{cm}^3$. Find its surface area in terms of $\\pi$ and to the nearest whole number.",
          steps: [
            { text: "Set the volume formula equal to the given volume.", math: "\\tfrac43\\pi r^3=4500\\pi" },
            { text: "Divide both sides by $\\pi$. The $\\pi$ cancels.", math: "\\tfrac43r^3=4500" },
            { text: "Multiply both sides by 3, then divide by 4, to get $r^3$ alone: $4500\\times3=13500$ and $13500\\div4=3375$.", math: "r^3=3375" },
            { text: "Undo the cube with a **cube** root. Check: $15\\times15\\times15=3375$.", math: "r=\\sqrt[3]{3375}=15" },
            { text: "Put the radius in the surface area formula. $15^2=225$ and $4\\times225=900$.", math: "SA=4\\pi(15)^2=900\\pi" },
            { text: "Use the $\\pi$ key for the rounded value.", math: "900\\pi\\approx2827" },
          ],
          answer: "$SA=900\\pi\\ \\text{cm}^2\\approx2827\\ \\text{cm}^2$.",
        },
        {
          type: "example",
          title: "Example 6: a volume with no $\\pi$, no early rounding",
          problem: "A solid sphere has volume $500\\ \\text{cm}^3$. Find its surface area to the nearest tenth.",
          steps: [
            { text: "The given volume is a plain decimal, so $\\pi$ stays in the work. Isolate $r^3$: multiply by 3, divide by $4\\pi$.", math: "r^3=\\dfrac{3(500)}{4\\pi}=\\dfrac{375}{\\pi}\\approx119.366" },
            { text: "Take the cube root. Store the whole value in your calculator.", math: "r=\\sqrt[3]{119.366}\\approx4.9237" },
            { text: "Use the unrounded radius in the surface area formula.", math: "SA=4\\pi(4.9237)^2\\approx304.6" },
            { text: "Why not round $r$ first? With $r=4.92$ you get about $304.2$, which is wrong in the tenths place. The radius is squared, so its rounding error grows." },
          ],
          answer: "$SA\\approx304.6\\ \\text{cm}^2$.",
        },
        {
          type: "try",
          prompt: "A sphere has diameter $10$ m. Find its surface area in terms of $\\pi$.",
          answer: "$r=10\\div2=5$, so $SA=4\\pi(25)=100\\pi\\ \\text{m}^2$.",
          hint: "Halve the diameter before using the formula.",
        },
        {
          type: "try",
          prompt: "A sphere has volume $288\\pi\\ \\text{in}^3$. Find its surface area in terms of $\\pi$.",
          answer: "$r^3=\\dfrac{3(288\\pi)}{4\\pi}=216$, so $r=\\sqrt[3]{216}=6$. Then $SA=4\\pi(36)=144\\pi\\ \\text{in}^2$.",
          hint: "Find $r$ with a cube root first, then use $4\\pi r^2$.",
        },
        {
          type: "try",
          prompt: "A sphere has volume $1\\ \\text{in}^3$. Find its surface area to the nearest tenth.",
          answer: "$r^3=\\dfrac{3(1)}{4\\pi}\\approx0.2387$, so $r\\approx0.6204$. Then $SA=4\\pi(0.6204)^2\\approx4.8\\ \\text{in}^2$.",
          hint: "Use $r=\\sqrt[3]{\\frac{3V}{4\\pi}}$ and keep every digit.",
        },
        {
          type: "try",
          prompt: "A sphere's radius is tripled. By what number is its surface area multiplied? Its volume?",
          answer: "Surface area is multiplied by $3^2=9$. Volume is multiplied by $3^3=27$.",
          hint: "Square the scale factor for area and cube it for volume.",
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
            ["Using the diameter as $r$", "Both formulas use the radius. A diameter of 10 used as $r$ makes $SA$ 4 times too big and $V$ 8 times too big.", "Write $r=$ first. Halve a diameter."],
            ["Writing $(4r)^2$ for $4r^2$", "Only $r$ is squared. The 4 and $\\pi$ are multipliers.", "Do the exponent on $r$ first, then multiply."],
            ["Square root for a volume", "$r^3$ is undone by a cube root.", "Match the root to the exponent."],
            ["$r=\\dfrac{C}{\\pi}$", "$C=2\\pi r$, so $r=\\dfrac{C}{2\\pi}$.", "Divide by $2\\pi$."],
            ["Rounding $r$ early", "The rounding error is squared or cubed.", "Keep all digits, round last."],
            ["Wrong units", "Area is in square units, volume in cubic units.", "Ask: skin, inside, or a length?"],
          ],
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
            "**Direct problems:** a radius or a diameter is given, with figures that mix radius arrows and labels across the middle. You find $SA$ or $V$, either in terms of $\\pi$ or rounded.",
            "**Backward problems (Honors):** a volume of a few hundred or thousand is given, and you find $r$ with a cube root, then $SA$. Or a circumference such as 13, 24 or 75 cm is given, and you find $r$, then $V$ or $SA$.",
            "**Real objects:** baseballs, basketballs and golf balls, usually measured by their circumference.",
            "**Composite solids and word problems:** a hemisphere on top of another solid. Check whether the flat face is hidden before you add it.",
            "**Units:** an answer without correct units can lose credit.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      ["Sphere, radius, diameter", "Every point on the surface is $r$ from the center. $d=2r$.", "$d=14$, so $r=7$"],
      ["Surface area", "$SA=4\\pi r^2$, in square units", "$r=6$: $144\\pi\\ \\text{cm}^2$"],
      ["Volume", "$V=\\tfrac43\\pi r^3$, in cubic units", "$r=6$: $288\\pi\\ \\text{cm}^3$"],
      ["Radius from $C$", "$r=\\dfrac{C}{2\\pi}$", "$C=18\\pi$: $r=9$"],
      ["Radius from $SA$ or $V$", "Square root for $SA$, cube root for $V$", "$V=4500\\pi$: $r=15$"],
      ["Hemisphere", "$V=\\tfrac23\\pi r^3$, curved $2\\pi r^2$, total $3\\pi r^2$", "$r=6$: $V=144\\pi$"],
      ["Scaling", "Radius times $k$: $SA$ times $k^2$, $V$ times $k^3$", "Triple $r$: 9 and 27"],
      ["Rounding", "Keep all digits, round once at the end, write units", "$196\\pi\\approx615.8\\ \\text{in}^2$"],
    ],
  },
  practice: ["u4.sphere.measures", "u4.sphere.inverse", "u4.circle-measures.formulas", "u4.circle-measures.word"],
};
