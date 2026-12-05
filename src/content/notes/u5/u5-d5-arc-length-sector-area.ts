import type { TopicNotes } from "@/lib/content/notes-types";
import { sectorFigure } from "@/content/lessons/u5/diagrams";

export const notes: TopicNotes = {
  id: "u5-d5-arc-length-sector-area",
  unitId: "u5",
  title: "Arc Length and Area of Sectors",
  subtitle: "How to measure a slice of a circle: the curved edge and the space inside.",
  bigIdea:
    "An **arc** is a piece of the curved edge of a circle, and a **sector** is a pie-slice of the circle's inside. Both are the same **fraction** of the whole circle, and the fraction comes from the angle at the center out of $360^\\circ$. Multiply that fraction by the whole circle's edge (the circumference) to get arc length, or by the whole circle's area to get sector area.",
  before: ["f-fractions", "f-geometry-basics", "u4-d1-circles", "u5-d3-angles-and-arcs"],
  videos: [
    {
      youtubeId: "aEObQtzcido",
      title: "Arc Length and Area of a Sector in a Circle - SAT Math Part 42",
      seconds: 385,
      why: "A short video on finding arc length and the area of a sector in a circle. Watch it with **The two formulas** and **Worked examples**.",
    },
    {
      youtubeId: "C9z3FXS7nlo",
      title: "Arc Length of a Circle Formula - Sector Area, Examples, Radians, In Terms of Pi, Trigonometry",
      seconds: 957,
      why: "Arc length and sector area formulas with examples, including answers in terms of pi. It also uses radians, which these notes do not cover, so watch the degree examples and match them to **Exact answers and rounded answers**.",
    },
    {
      youtubeId: "Fzaof9cX-PM",
      title: "Circles In Geometry, Basic Introduction - Circumference, Area, Arc Length, Inscribed Angles & Chords",
      seconds: 1087,
      why: "A wider tour of circles: circumference, area and arc length. Goes with **The words you need** and **Circumference and area, a quick review**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What an arc and a sector are, and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a round pizza. The **crust** is the curved edge. A slice of pizza has a piece of crust along its outside and a pointed tip at the middle of the pizza. Two questions come up: how long is the piece of crust on one slice, and how much pizza (area) is in the slice? This topic gives you a way to answer both for any circle and any slice.\n\nThese measurements show up when you need a length of curved fence around part of a circular garden, the area a lawn sprinkler waters as it swings through part of a turn, or the amount of a round cake you cut. They also appear on Mr. Gloade's tests and on the End-of-Course (EOC) exam.",
        },
        {
          type: "text",
          text: "You need three small ideas first: a **fraction**, a **circle's radius**, and the number **pi**. The next section defines each one.",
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
          meaning: "All the points that are exactly the same distance from one point, called the center. It is only the curved line, like a hula hoop.",
        },
        {
          type: "term",
          term: "Center ($O$)",
          meaning: "The point in the middle of the circle. Every point on the circle is the same distance from it. We often name it with the letter $O$.",
        },
        {
          type: "term",
          term: "Radius ($r$)",
          meaning: "The distance from the center to any point on the circle. All radii (the plural of radius) in one circle are equal.",
          example: "A circle with radius $6$ cm: every point on the circle is $6$ cm from the center.",
        },
        {
          type: "term",
          term: "Diameter ($d$)",
          meaning: "A straight line across the circle that goes through the center. It is twice the radius, so $d=2r$ and $r=\\dfrac{d}{2}$.",
          example: "A diameter of $18$ in means a radius of $18\\div2=9$ in.",
        },
        {
          type: "term",
          term: "Circumference ($C$)",
          meaning: "The distance all the way around the circle. It is the 'perimeter' of a circle, a length, so it is measured in units such as cm, ft or m.",
        },
        {
          type: "term",
          term: "Pi ($\\pi$)",
          meaning: "A fixed number, about $3.14159$, that never ends and never repeats. It is what you get when you divide any circle's circumference by its diameter. Leaving $\\pi$ in an answer keeps it exact. A calculator's $\\pi$ key gives a decimal approximation.",
        },
        {
          type: "term",
          term: "Central angle ($\\theta$)",
          meaning: "An angle whose corner (vertex) is at the center of the circle and whose two sides are radii. We write its size with the Greek letter $\\theta$ (theta), in **degrees**. A degree, written $^\\circ$, is a unit for measuring angle.",
          example: "A central angle of $90^\\circ$ is a square corner at the center.",
        },
        {
          type: "term",
          term: "Arc",
          meaning: "A piece of the circle itself: the curved line between two points on the circle.",
        },
        {
          type: "term",
          term: "Arc length ($s$)",
          meaning: "The **distance along the curve** of the arc. It is a length, so its units are plain units: cm, ft, m, in.",
        },
        {
          type: "term",
          term: "Arc measure",
          meaning: "The size of the arc as an **angle**, in degrees. It equals the central angle that makes it. Arc measure is not a distance.",
          example: "A $60^\\circ$ central angle makes a $60^\\circ$ arc. Its length depends on the radius, but its measure is always $60^\\circ$.",
        },
        {
          type: "term",
          term: "Sector",
          meaning: "The region (the flat space) bounded by two radii and the arc between them. It is the pie slice, including its inside.",
        },
        {
          type: "term",
          term: "Area ($A$)",
          meaning: "How much flat space a region covers. It is counted in **square units**, such as cm$^2$ (square centimeters), ft$^2$ or m$^2$. One square unit is a square with sides one unit long.",
        },
        {
          type: "term",
          term: "Exact answer",
          meaning: "An answer that keeps $\\pi$ as a symbol, such as $10\\pi$ ft. It has no rounding error.",
        },
        {
          type: "table",
          headers: ["Word", "What it is", "What it is measured in", "Example answer"],
          rows: [
            ["Arc measure", "Angle of the arc", "Degrees", "$60^\\circ$"],
            ["Arc length", "Distance along the curve", "Length units", "$2\\pi$ cm"],
            ["Sector area", "Space inside the slice", "Square units", "$6\\pi$ cm$^2$"],
            ["Circumference", "Distance around the whole circle", "Length units", "$12\\pi$ cm"],
            ["Area of circle", "Space inside the whole circle", "Square units", "$36\\pi$ cm$^2$"],
          ],
          caption: "Ask what the answer is measured in. That tells you which kind of quantity you want.",
        },
      ],
      subsections: [
        {
          id: "circumference-area-review",
          title: "Circumference and area, a quick review",
          blocks: [
            {
              type: "text",
              text: "Every arc and sector problem starts from the **whole circle**. Two formulas give the whole circle's measurements.",
            },
            {
              type: "equation",
              name: "Circumference of a circle",
              latex: "C = 2\\pi r",
              inWords: "The circumference equals two times pi times the radius.",
              symbols: [
                { symbol: "C", meaning: "circumference: the distance around the whole circle (length units)" },
                { symbol: "2", meaning: "the number two. It comes from the diameter being $2r$: since $C=\\pi d$ (the definition of $\\pi$), $C=\\pi\\cdot2r=2\\pi r$." },
                { symbol: "\\pi", meaning: "pi, about $3.14159$" },
                { symbol: "r", meaning: "the radius of the circle (length units)" },
              ],
              use: "Use it when you know the radius and want the distance all the way around. If you are given a diameter $d$, you can also write $C=\\pi d$.",
              example: "Radius $6$ cm: $C=2\\times\\pi\\times6=12\\pi$ cm, about $37.7$ cm.",
              formulaId: "u4.circle-circumference",
            },
            {
              type: "equation",
              name: "Area of a circle",
              latex: "A = \\pi r^{2}",
              inWords: "The area equals pi times the radius squared.",
              symbols: [
                { symbol: "A", meaning: "area of the whole circle (square units)" },
                { symbol: "\\pi", meaning: "pi, about $3.14159$" },
                { symbol: "r", meaning: "the radius of the circle (length units)" },
                { symbol: "r^{2}", meaning: "the radius times itself: $r\\times r$. The little $2$ is an exponent. It says to use $r$ as a factor two times." },
              ],
              use: "Use it when you know the radius and want the space inside the whole circle.",
              example: "Radius $6$ cm: $A=\\pi\\times6\\times6=36\\pi$ cm$^2$, about $113.1$ cm$^2$.",
              formulaId: "u4.circle-area",
            },
            {
              type: "callout",
              tone: "warning",
              text: "**Radius first.** Both formulas use the radius. If a problem gives a diameter, halve it before you do anything else. Using the diameter as the radius doubles a length and quadruples an area.",
            },
          ],
        },
      ],
    },
    {
      id: "the-picture",
      title: "The picture: a slice is a fraction of the whole",
      blocks: [
        {
          type: "text",
          text: "A full turn around the center of a circle is $360^\\circ$. A slice with a central angle of $\\theta$ degrees takes up $\\theta$ of those $360$ degrees. So the slice is the fraction $\\dfrac{\\theta}{360}$ of the whole circle.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: sectorFigure(120, "r = 6", "A $120^\\circ$ central angle takes $120\\div360=\\tfrac13$ of the circle."),
            caption: "The shaded slice is a sector. Its curved edge is the arc, and its two straight edges are radii.",
          },
        },
        {
          type: "text",
          text: "Here are common angles and their fractions. To get a fraction, write the angle over $360$, then divide the top and bottom by the same number until you cannot go smaller. Dividing both by the same number does not change the fraction's value. It only makes the numbers smaller.",
        },
        {
          type: "table",
          headers: ["Central angle", "Write it over 360", "Divide top and bottom by", "Simplified fraction"],
          rows: [
            ["$90^\\circ$", "$\\tfrac{90}{360}$", "$90$", "$\\tfrac14$"],
            ["$60^\\circ$", "$\\tfrac{60}{360}$", "$60$", "$\\tfrac16$"],
            ["$120^\\circ$", "$\\tfrac{120}{360}$", "$120$", "$\\tfrac13$"],
            ["$135^\\circ$", "$\\tfrac{135}{360}$", "$45$", "$\\tfrac38$"],
            ["$150^\\circ$", "$\\tfrac{150}{360}$", "$30$", "$\\tfrac{5}{12}$"],
            ["$225^\\circ$", "$\\tfrac{225}{360}$", "$45$", "$\\tfrac58$"],
            ["$300^\\circ$", "$\\tfrac{300}{360}$", "$60$", "$\\tfrac56$"],
          ],
          caption: "Each division is exact: for example $135\\div45=3$ and $360\\div45=8$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "**Why the same fraction works for length and for area.** If you cut a pizza into a slice that is $\\tfrac13$ of the way around the center, you took $\\tfrac13$ of the crust and also $\\tfrac13$ of the cheese and dough. Cutting by the angle at the center cuts the edge and the inside in the same proportion. That is why one fraction, $\\tfrac{\\theta}{360}$, multiplies the whole circle's edge to give arc length and the whole circle's area to give sector area.",
        },
        {
          type: "visual",
          visual: {
            kind: "arc-sector-explorer",
            props: { units: "degrees" },
            caption: "Change the angle and the radius. Watch the arc length and the sector area change by the same fraction.",
          },
        },
      ],
    },
    {
      id: "the-formulas",
      title: "The two formulas",
      blocks: [
        {
          type: "text",
          text: "You now have everything for the two formulas. In each one, you write the slice's fraction, then multiply by the whole circle's measurement.",
        },
      ],
      subsections: [
        {
          id: "fraction-of-circle",
          title: "The fraction of the circle",
          blocks: [
            {
              type: "equation",
              name: "Fraction of the circle",
              latex: "\\text{fraction}=\\dfrac{\\theta}{360^\\circ}",
              inWords: "The fraction of the circle equals the central angle divided by three hundred sixty degrees.",
              symbols: [
                { symbol: "\\theta", meaning: "theta, the central angle in degrees" },
                { symbol: "360^\\circ", meaning: "the degrees in one full turn around the center" },
                { symbol: "\\dfrac{\\theta}{360^\\circ}", meaning: "a fraction: the top is the part of the turn you want, the bottom is the whole turn" },
              ],
              use: "Use it first in every arc length or sector area problem, in degrees only. Simplify the fraction before you multiply.",
              example: "$\\theta=150^\\circ$: $\\tfrac{150}{360}$. Divide top and bottom by $30$: $\\tfrac{5}{12}$.",
            },
          ],
        },
        {
          id: "arc-length-formula",
          title: "Arc length",
          blocks: [
            {
              type: "text",
              text: "The whole way around the circle is the circumference $2\\pi r$. An arc is a fraction of that.",
            },
            {
              type: "equation",
              name: "Arc length (degrees)",
              latex: "s = \\dfrac{\\theta}{360^\\circ}\\cdot 2\\pi r",
              inWords: "The arc length equals the central angle over three hundred sixty, times two pi r.",
              symbols: [
                { symbol: "s", meaning: "arc length: the distance along the arc (length units, such as m, ft, in)" },
                { symbol: "\\theta", meaning: "the central angle in degrees" },
                { symbol: "360^\\circ", meaning: "one full turn in degrees" },
                { symbol: "\\cdot", meaning: "a dot means multiply" },
                { symbol: "2\\pi r", meaning: "the circumference of the whole circle" },
                { symbol: "\\pi", meaning: "pi, about $3.14159$" },
                { symbol: "r", meaning: "the radius (length units)" },
              ],
              use: "Use it for the length along a curved edge when the angle is in degrees. Radians have a different version, which comes back in Unit 7.",
              example: "$\\theta=60^\\circ$, $r=6$: $s=\\tfrac{60}{360}\\cdot2\\pi(6)=\\tfrac16\\cdot12\\pi=2\\pi$.",
              formulaId: "u5.arc-length",
            },
          ],
        },
        {
          id: "sector-area-formula",
          title: "Sector area",
          blocks: [
            {
              type: "text",
              text: "The whole circle's area is $\\pi r^2$. A sector is a fraction of that.",
            },
            {
              type: "equation",
              name: "Sector area (degrees)",
              latex: "A = \\dfrac{\\theta}{360^\\circ}\\cdot \\pi r^{2}",
              inWords: "The sector area equals the central angle over three hundred sixty, times pi r squared.",
              symbols: [
                { symbol: "A", meaning: "area of the sector (square units, such as m$^2$, in$^2$)" },
                { symbol: "\\theta", meaning: "the central angle in degrees" },
                { symbol: "360^\\circ", meaning: "one full turn in degrees" },
                { symbol: "\\pi r^{2}", meaning: "the area of the whole circle" },
                { symbol: "r", meaning: "the radius (length units); it is squared, so multiply it by itself" },
              ],
              use: "Use it for the area of a pie-slice region when the angle is in degrees.",
              example: "$\\theta=90^\\circ$, $r=8$: $A=\\tfrac{90}{360}\\cdot\\pi(8)^2=\\tfrac14\\cdot64\\pi=16\\pi$.",
              formulaId: "u5.sector-area",
            },
          ],
        },
        {
          id: "compare-two",
          title: "Comparing the two",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "Arc length", "Sector area"],
              rows: [
                ["Describes", "The curved edge", "The space inside the slice"],
                ["Whole circle", "Circumference $2\\pi r$", "Area $\\pi r^2$"],
                ["Formula", "$s=\\tfrac{\\theta}{360}\\cdot2\\pi r$", "$A=\\tfrac{\\theta}{360}\\cdot\\pi r^2$"],
                ["Is the radius squared?", "No", "Yes"],
                ["Units", "m, ft, in", "m$^2$, ft$^2$, in$^2$"],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Only the area formula squares the radius. If your answer is a distance, use $2\\pi r$ (no square). If your answer is a space, use $\\pi r^2$. Check the units on your answer: plain units for arc length, square units for sector area.",
            },
          ],
        },
        {
          id: "backwards-versions",
          title: "Working backwards",
          blocks: [
            {
              type: "text",
              text: "Sometimes the problem gives you the arc or the area and asks for the angle or the radius. Divide the given arc by the whole circumference, or the given sector by the whole area. The result is the fraction $\\tfrac{\\theta}{360}$. Then multiply by $360$.",
            },
            {
              type: "equation",
              name: "Angle from an arc length or sector area",
              latex: "\\theta = 360^\\circ\\cdot\\dfrac{s}{2\\pi r}\\qquad\\text{or}\\qquad \\theta = 360^\\circ\\cdot\\dfrac{A}{\\pi r^{2}}",
              inWords: "The angle is three hundred sixty degrees times the part of the whole circle that you have.",
              symbols: [
                { symbol: "\\theta", meaning: "the central angle in degrees, which is what you are finding" },
                { symbol: "s", meaning: "the given arc length" },
                { symbol: "A", meaning: "the given sector area" },
                { symbol: "2\\pi r", meaning: "the circumference of the whole circle" },
                { symbol: "\\pi r^{2}", meaning: "the area of the whole circle" },
                { symbol: "\\dfrac{s}{2\\pi r}", meaning: "the fraction of the circle's edge that you have (the same fraction as $\\tfrac{\\theta}{360}$)" },
              ],
              use: "Use it when the radius and an arc length or sector area are given and you want the angle.",
              example: "$s=6\\pi$, $r=8$: $\\tfrac{6\\pi}{16\\pi}=\\tfrac38$, then $\\theta=360\\cdot\\tfrac38=135^\\circ$.",
            },
            {
              type: "equation",
              name: "Radius from an arc length",
              latex: "r = \\dfrac{s}{\\frac{\\theta}{360^\\circ}\\cdot 2\\pi}",
              inWords: "The radius equals the arc length divided by the fraction of the circle times two pi.",
              symbols: [
                { symbol: "r", meaning: "the radius, which is what you are finding" },
                { symbol: "s", meaning: "the given arc length" },
                { symbol: "\\theta", meaning: "the given central angle in degrees" },
                { symbol: "\\frac{\\theta}{360^\\circ}\\cdot 2\\pi", meaning: "everything in the arc length formula except $r$" },
              ],
              use: "Use it when you know an arc length and its angle, and you want the radius. It comes from dividing both sides of $s=\\tfrac{\\theta}{360}\\cdot2\\pi r$ by $\\tfrac{\\theta}{360}\\cdot2\\pi$, which is not zero for a real arc.",
              example: "$s=7\\pi$, $\\theta=140^\\circ$: $r=\\dfrac{7\\pi}{\\frac{7}{18}\\cdot2\\pi}=\\dfrac{7\\pi}{\\frac{7\\pi}{9}}=7\\pi\\cdot\\dfrac{9}{7\\pi}=9$.",
            },
            {
              type: "equation",
              name: "Perimeter of a sector",
              latex: "P = 2r + s",
              inWords: "The perimeter of a sector equals two radii plus the arc length.",
              symbols: [
                { symbol: "P", meaning: "the perimeter: the distance all the way around the edge of the slice (length units)" },
                { symbol: "2r", meaning: "the two straight sides of the slice, each one radius long" },
                { symbol: "s", meaning: "the arc length of the curved side" },
              ],
              use: "Use it when a problem asks for the whole boundary of the slice (for example, fencing). It is the one extra idea beyond the two formulas.",
              example: "$r=9$, $\\theta=120^\\circ$: $s=\\tfrac13\\cdot18\\pi=6\\pi$, so $P=18+6\\pi\\approx36.8$.",
            },
          ],
        },
      ],
    },
    {
      id: "exact-and-rounded",
      title: "Exact answers and rounded answers",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade's practice sets alternate between two kinds of answers.\n\n- **Exact:** leave $\\pi$ in the answer, and simplify the fraction. Example: $\\tfrac{15\\pi}{4}$ m.\n- **Rounded:** multiply by $\\pi$ using your calculator's $\\pi$ key, then round **once**, at the very end, to the **nearest tenth** (one digit after the decimal point). Look at the hundredths digit: $5$ or more rounds the tenths digit up, and $4$ or less leaves it.\n- **Units:** put the unit on every final answer: m, ft or in for a length, m$^2$, ft$^2$ or in$^2$ for an area.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not replace $\\pi$ with $3.14$ in the middle of the problem, and do not round the fraction. Early rounding can change the tenths digit of the final answer. Keep $\\pi$ in the problem until the last step.",
        },
        {
          type: "table",
          headers: ["Situation", "What to write", "Example"],
          rows: [
            ["The problem says exact or in terms of $\\pi$", "A simplified number times $\\pi$, with units", "$10\\pi$ ft"],
            ["The problem says round to the nearest tenth", "Decimal with one digit after the point, with units", "$31.4$ ft"],
            ["A diameter is given", "Halve it first to get $r$", "$d=18\\Rightarrow r=9$"],
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: step by step",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Find the radius.** If you are given a diameter, divide it by $2$.",
            "**Decide what you want.** A length along the curve is arc length. A space inside the slice is sector area.",
            "**Write the fraction** $\\tfrac{\\theta}{360}$ and simplify it by dividing the top and bottom by the same number.",
            "**Find the whole circle's measurement.** Use $2\\pi r$ for arc length or $\\pi r^2$ for area. Write it in terms of $\\pi$.",
            "**Multiply** the fraction by the whole-circle measurement. Cancel common factors to keep the numbers small.",
            "**Finish.** Leave $\\pi$ if the answer is exact. Otherwise multiply by $\\pi$ and round once. Add the unit.",
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Easy: an arc length",
          problem: "Find the exact length of an arc with a central angle of $60^\\circ$ in a circle of radius $6$ cm. Then give it to the nearest tenth.",
          steps: [
            { text: "The radius is given as $6$ cm, so there is nothing to halve. Write the fraction of the circle, then divide the top and bottom by $60$ to simplify.", math: "\\tfrac{60}{360}=\\tfrac16" },
            { text: "Find the whole circle's edge, the circumference, with $2\\pi r$ and $r=6$.", math: "2\\pi(6)=12\\pi" },
            { text: "The arc is $\\tfrac16$ of the circumference, so multiply.", math: "s=\\tfrac16\\cdot12\\pi=2\\pi\\text{ cm}" },
            { text: "For the decimal, multiply $2$ by $\\pi\\approx3.14159$ only now. The hundredths digit is $8$, so round the tenths digit up.", math: "2\\pi\\approx6.283\\approx6.3\\text{ cm}" },
          ],
          answer: "$2\\pi$ cm, about $6.3$ cm.",
        },
        {
          type: "example",
          title: "Easy: a sector area",
          problem: "Find the exact area of a sector with central angle $90^\\circ$ in a circle of radius $8$ m. Then give it to the nearest tenth.",
          steps: [
            { text: "Write the fraction and simplify it by dividing the top and bottom by $90$.", math: "\\tfrac{90}{360}=\\tfrac14" },
            { text: "Find the whole circle's area with $\\pi r^2$. Square the radius first: $8\\times8=64$.", math: "\\pi(8)^2=64\\pi" },
            { text: "The sector is $\\tfrac14$ of the circle, so multiply.", math: "A=\\tfrac14\\cdot64\\pi=16\\pi\\text{ m}^2" },
            { text: "For the decimal, multiply $16$ by $\\pi$. The hundredths digit is $6$, so round the tenths digit up.", math: "16\\pi\\approx50.265\\approx50.3\\text{ m}^2" },
          ],
          answer: "$16\\pi$ m$^2$, about $50.3$ m$^2$.",
        },
        {
          type: "example",
          title: "Medium: a messier fraction",
          problem: "Find the exact area of a sector with central angle $135^\\circ$ in a circle of radius $10$ m, and the area to the nearest tenth.",
          steps: [
            { text: "Simplify the fraction. Both $135$ and $360$ can be divided by $45$.", math: "\\tfrac{135}{360}=\\tfrac38" },
            { text: "The whole circle's area is $\\pi\\times10\\times10$.", math: "\\pi(10)^2=100\\pi" },
            { text: "Multiply the fraction by the area. Multiply the top number of the fraction by $100$ ($3\\times100=300$) and keep the bottom number $8$.", math: "A=\\tfrac38\\cdot100\\pi=\\tfrac{300\\pi}{8}" },
            { text: "Simplify by dividing the top and bottom by $4$.", math: "\\tfrac{300\\pi}{8}=\\tfrac{75\\pi}{2}\\text{ m}^2" },
            { text: "For the decimal, compute $75\\pi\\div2$ with the calculator's $\\pi$, then round.", math: "\\tfrac{75\\pi}{2}\\approx117.81\\approx117.8\\text{ m}^2" },
          ],
          answer: "$\\dfrac{75\\pi}{2}$ m$^2$, about $117.8$ m$^2$.",
        },
        {
          type: "example",
          title: "Medium: a diameter is given",
          problem: "A circle has diameter $18$ in. Find the exact length of a $225^\\circ$ arc, and the length to the nearest tenth.",
          steps: [
            { text: "A diameter is given, so halve it to get the radius. Using $18$ as $r$ is a very common mistake.", math: "r=\\tfrac{18}{2}=9" },
            { text: "Simplify the fraction. Divide the top and bottom by $45$.", math: "\\tfrac{225}{360}=\\tfrac58" },
            { text: "Whole circumference.", math: "2\\pi(9)=18\\pi" },
            { text: "Multiply. $5\\times18=90$.", math: "s=\\tfrac58\\cdot18\\pi=\\tfrac{90\\pi}{8}" },
            { text: "Simplify by dividing the top and bottom by $2$.", math: "\\tfrac{90\\pi}{8}=\\tfrac{45\\pi}{4}\\text{ in}" },
            { text: "Decimal: $45\\pi\\div4\\approx35.34$. The hundredths digit is $4$, so the tenths digit stays.", math: "\\tfrac{45\\pi}{4}\\approx35.3\\text{ in}" },
          ],
          answer: "$\\dfrac{45\\pi}{4}$ in, about $35.3$ in.",
        },
        {
          type: "example",
          title: "Medium: a test-review sector",
          problem: "Find the exact area of a sector with central angle $210^\\circ$ in a circle of radius $13$ km, and the area to the nearest tenth.",
          steps: [
            { text: "Simplify the fraction. Divide the top and bottom by $30$.", math: "\\tfrac{210}{360}=\\tfrac{7}{12}" },
            { text: "Whole circle area. $13\\times13=169$.", math: "\\pi(13)^2=169\\pi" },
            { text: "Multiply. $7\\times169=1183$.", math: "A=\\tfrac{7}{12}\\cdot169\\pi=\\tfrac{1183\\pi}{12}\\text{ km}^2" },
            { text: "$1183$ and $12$ have no common factor (since $1183=7\\times13^2$ and $12=2^2\\times3$), so the fraction cannot be reduced. For the decimal, compute $1183\\pi\\div12$.", math: "\\tfrac{1183\\pi}{12}\\approx309.71\\approx309.7\\text{ km}^2" },
          ],
          answer: "$\\dfrac{1183\\pi}{12}$ km$^2$, about $309.7$ km$^2$.",
        },
        {
          type: "example",
          title: "Hard: find the radius from an arc",
          problem: "A $140^\\circ$ arc has length $7\\pi$ cm. Find the radius.",
          steps: [
            { text: "Simplify the fraction. Divide the top and bottom by $20$.", math: "\\tfrac{140}{360}=\\tfrac{7}{18}" },
            { text: "Write the arc length formula with $s=7\\pi$ and the unknown $r$.", math: "7\\pi=\\tfrac{7}{18}\\cdot2\\pi r" },
            { text: "Simplify the right side: $\\tfrac{7}{18}\\cdot2=\\tfrac{14}{18}=\\tfrac79$.", math: "7\\pi=\\tfrac{7\\pi r}{9}" },
            { text: "Divide both sides by $7\\pi$ (not zero). This undoes the multiplication by $7\\pi$.", math: "1=\\tfrac{r}{9}" },
            { text: "Multiply both sides by $9$ to get $r$ alone.", math: "r=9" },
            { text: "Check by plugging back in: $\\tfrac{7}{18}\\cdot2\\pi\\cdot9=\\tfrac{7}{18}\\cdot18\\pi=7\\pi$. It matches the given arc.", math: "7\\pi=7\\pi" },
          ],
          answer: "$r=9$ cm.",
        },
        {
          type: "example",
          title: "Hard: find the angle from an area",
          problem: "A sector of a circle with radius $8$ cm has area $24\\pi$ cm$^2$. Find its central angle and its arc length.",
          steps: [
            { text: "Find the whole circle's area to compare with.", math: "\\pi(8)^2=64\\pi" },
            { text: "Divide the sector's area by the whole area. This is the fraction of the circle you have. The $\\pi$ cancels.", math: "\\tfrac{24\\pi}{64\\pi}=\\tfrac{24}{64}=\\tfrac38" },
            { text: "The angle is that fraction of a full turn.", math: "\\theta=\\tfrac38\\cdot360^\\circ=135^\\circ" },
            { text: "The arc is the same fraction of the circumference $2\\pi(8)=16\\pi$.", math: "s=\\tfrac38\\cdot16\\pi=6\\pi\\text{ cm}" },
          ],
          answer: "$\\theta=135^\\circ$, and the arc length is $6\\pi$ cm (about $18.8$ cm).",
        },
        {
          type: "try",
          prompt: "Find the exact length of a $40^\\circ$ arc in a circle of radius $9$ in.",
          answer: "$\\tfrac{40}{360}=\\tfrac19$, and $2\\pi(9)=18\\pi$, so $s=\\tfrac19\\cdot18\\pi=2\\pi$ in.",
          hint: "Simplify $\\tfrac{40}{360}$ by dividing the top and bottom by $40$.",
        },
        {
          type: "try",
          prompt: "A sector has central angle $300^\\circ$ in a circle of radius $6$ m. Find its area to the nearest tenth.",
          answer: "$\\tfrac{300}{360}=\\tfrac56$, and $\\pi(6)^2=36\\pi$, so $A=\\tfrac56\\cdot36\\pi=30\\pi\\approx94.2$ m$^2$.",
          hint: "The whole circle's area is $\\pi\\times6\\times6$. Multiply by $\\tfrac56$, then use the calculator's $\\pi$ at the end.",
        },
        {
          type: "try",
          prompt: "Find the exact length of a $225^\\circ$ arc in a circle with radius $11$ km, then give it to the nearest tenth.",
          answer: "$\\tfrac{225}{360}=\\tfrac58$, and $2\\pi(11)=22\\pi$, so $s=\\tfrac58\\cdot22\\pi=\\tfrac{110\\pi}{8}=\\tfrac{55\\pi}{4}$ km, about $43.2$ km.",
          hint: "Simplify $\\tfrac{225}{360}$ by dividing by $45$. Then multiply $5\\times22$ and simplify.",
        },
        {
          type: "try",
          prompt: "A circle has a diameter of $20$ cm. A sector has central angle $72^\\circ$. Find its area in terms of $\\pi$.",
          answer: "$r=20\\div2=10$. $\\tfrac{72}{360}=\\tfrac15$. $\\pi(10)^2=100\\pi$. $A=\\tfrac15\\cdot100\\pi=20\\pi$ cm$^2$.",
          hint: "Halve the diameter first. Then $72\\div72=1$ and $360\\div72=5$.",
        },
        {
          type: "try",
          prompt: "An arc of length $5\\pi$ in a circle of radius $10$ has what central angle?",
          answer: "The circumference is $2\\pi(10)=20\\pi$. $\\tfrac{5\\pi}{20\\pi}=\\tfrac14$. $\\theta=\\tfrac14\\cdot360^\\circ=90^\\circ$.",
          hint: "Divide the arc by the whole circumference to get the fraction, then multiply by $360$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "How to avoid it"],
          rows: [
            ["Using $\\pi r^2$ for arc length, or $2\\pi r$ for sector area", "Length and area are different quantities with different formulas", "Ask: is the answer a distance (use $2\\pi r$) or a space (use $\\pi r^2$)?"],
            ["Using the diameter as the radius", "Both formulas use the radius. A diameter doubles a length and quadruples an area", "Circle the word radius or diameter. Halve a diameter first."],
            ["Writing an area in plain units, or a length in square units", "Area counts squares; length counts steps", "Check the exponent on the unit of every final answer"],
            ["Rounding $\\pi$ to $3.14$ or the fraction early", "Rounding error builds up and can change the tenths digit", "Keep $\\pi$ in the problem to the end and round once"],
            ["Mixing up arc measure and arc length", "Measure is an angle in degrees. Length is a distance.", "If the unit is degrees it is a measure. If it is ft or m it is a length."],
            ["Leaving $\\tfrac{225}{360}$ unsimplified", "Large numbers hide cancellations and invite slips", "Divide the top and bottom by the same number: $\\tfrac{225}{360}=\\tfrac58$"],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Sanity check: a sector with a central angle under $180^\\circ$ is less than half the circle, so its arc length is less than half the circumference and its area is less than half the circle's area. If your answer is bigger than the whole circle's measurement, check your fraction.",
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
            "**Kuta-style sheets:** a radius with units (m, ft, km, yd, in, mi) and a central angle in degrees such as $30$, $45$, $60$, $90$, $120$, $135$, $150$, $210$, $225$, $240$, $255$, $270$, $300$, $315$.",
            "**Exact sets:** leave $\\pi$. Examples from the course: $45^\\circ$ with radius $15$ m gives $\\tfrac{15\\pi}{4}$ m, and a $120^\\circ$ sector with radius $17$ m gives $\\tfrac{289\\pi}{3}$ m$^2$.",
            "**Rounded sets:** round to the nearest tenth, with units.",
            "**Test review:** an exact arc length with radius $11$ km and $225^\\circ$, which is $\\tfrac{55\\pi}{4}$ km, and an exact sector area with radius $13$ km and $210^\\circ$, which is $\\tfrac{1183\\pi}{12}$ km$^2$.",
            "**Degrees only here.** The radian versions, $s=r\\theta$ and $A=\\tfrac12r^2\\theta$, come back in Unit 7. Do not use them with angles in degrees.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Key points"],
    rows: [
      ["Fraction of the circle", "$\\tfrac{\\theta}{360^\\circ}$, then simplify", "Same fraction for edge and inside"],
      ["Arc length", "$s=\\tfrac{\\theta}{360}\\cdot2\\pi r$", "A length; units like m, ft, in; radius not squared"],
      ["Sector area", "$A=\\tfrac{\\theta}{360}\\cdot\\pi r^2$", "An area; square units; radius squared"],
      ["Radius or diameter", "$r=\\tfrac d2$", "Halve a diameter before using any formula"],
      ["Exact vs rounded", "Keep $\\pi$, or round once at the end", "Nearest tenth; always include units"],
      ["Working backwards", "$\\theta=360\\cdot\\tfrac{s}{2\\pi r}$ or $360\\cdot\\tfrac{A}{\\pi r^2}$", "Divide the given part by the whole, then multiply by $360$"],
      ["Sector perimeter", "$P=2r+s$", "Two radii plus the arc"],
    ],
    caption: "Arc measure is an angle in degrees. Arc length is a distance.",
  },
  practice: [
    "u5.arc-length.exact",
    "u5.arc-length.applied",
    "u5.arc-length.solve-back",
    "u5.sector-area.exact",
    "u5.sector-area.applied",
    "u5.sector-area.solve-back",
    "u4.circle-measures.formulas",
  ],
};
