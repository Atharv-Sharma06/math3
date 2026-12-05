import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u7-d1-arc-measure-length-sector-area",
  unitId: "u7",
  title: "Arc Measure, Length and Sector Area (Radians)",
  subtitle: "A new way to measure angles, and how it turns arcs and pizza slices into short formulas.",
  bigIdea: r`A **radian** measures an angle by the circle's own radius: one radian is the angle at the center whose arc is exactly one radius long. Because of this, two circle formulas become very short: arc length is $s=\theta r$ and sector area is $A=\tfrac12\theta r^2$. You must use radians for these formulas, so converting between degrees and radians is the first skill to master.`,
  before: ["f-fractions", "f-solving-equations", "f-geometry-basics", "u4-d1-circles", "u5-d5-arc-length-sector-area"],
  videos: [
    {
      youtubeId: "JmLN3QxshlE",
      title: "Radians and Degrees",
      seconds: 1135,
      why: r`What a radian is and how to convert between radians and degrees. Watch it with **What a radian is** and **Converting between degrees and radians**.`,
    },
    {
      youtubeId: "C9z3FXS7nlo",
      title: "Arc Length of a Circle Formula - Sector Area, Examples, Radians, In Terms of Pi, Trigonometry",
      seconds: 957,
      why: r`The arc length and sector area formulas with radians, with answers in terms of pi. Goes with **Arc length** and **Sector area**.`,
    },
    {
      youtubeId: "aEObQtzcido",
      title: "Arc Length and Area of a Sector in a Circle - SAT Math Part 42",
      seconds: 385,
      why: r`A short video on arc length and sector area. It is a quick review of **Arc length** and **Sector area**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "Why a second way to measure angles",
      blocks: [
        {
          type: "text",
          text: r`So far you have measured angles in **degrees**. A full turn around a circle is $360^\circ$. The number 360 is a human choice. It has no link to the size of any circle.

Mathematicians use a second unit, the **radian**, that is built from the circle itself. It makes formulas shorter and it is the unit used for the rest of this unit (the unit circle and the sine and cosine graphs). Mr. Gloade's Day 1 sheet covers three skills:`,
        },
        {
          type: "list",
          items: [
            r`**Convert** an angle between degrees and radians.`,
            r`Find an **arc length**: how far it is along the curved edge of a circle.`,
            r`Find a **sector area**: how much space is inside a pizza-slice piece of a circle.`,
          ],
        },
        {
          type: "text",
          text: r`These show up when you find the length of a curved path, the area a windshield wiper sweeps, or the size of a pizza slice.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Circle, center and radius",
          meaning: r`A **circle** is all the points at the same distance from one point, the **center**. That distance is the **radius**, written $r$. The **diameter** goes all the way across through the center, so it is twice the radius.`,
          example: r`A circle with diameter 36 inches has radius $36\div2=18$ inches.`,
        },
        {
          type: "term",
          term: "Circumference",
          meaning: r`The distance all the way around a circle. Its formula is $C=2\pi r$, where $\pi$ ("pi") is the fixed number $3.14159\ldots$ that you get when you divide any circle's circumference by its diameter.`,
          example: r`If $r=5$, then $C=2\cdot\pi\cdot5=10\pi\approx31.42$.`,
        },
        {
          type: "term",
          term: "Central angle",
          meaning: r`An angle whose corner (vertex) is at the center of the circle. Its two sides are radii. It is written $\theta$ ("theta"), a Greek letter used as the name of an angle.`,
        },
        {
          type: "term",
          term: "Arc",
          meaning: r`A piece of the curved edge of the circle. A central angle cuts off one arc. The angle is said to **subtend** (reach across to) that arc.`,
        },
        {
          type: "term",
          term: "Arc measure",
          meaning: r`The size of the central angle that cuts off the arc. It is an **angle**. Geometry usually writes it in degrees. In this unit it can also be written in radians.`,
          example: r`A quarter-turn arc has measure $90^\circ$, or $\dfrac{\pi}{2}$ radians.`,
        },
        {
          type: "term",
          term: "Arc length",
          meaning: r`The distance you would walk along the curved edge from one end of the arc to the other. It is a **length**, so it has a length unit such as cm or inches. It is written $s$.`,
        },
        {
          type: "term",
          term: "Sector",
          meaning: r`The pizza-slice region inside a circle, bounded by two radii and the arc between them. Its area is written $A$ and is in square units.`,
        },
        {
          type: "term",
          term: "Radian",
          meaning: r`The angle at the center that cuts off an arc exactly as long as the radius. Details are in the next section.`,
        },
        {
          type: "table",
          headers: ["Quantity", "What kind of thing", "Symbol", "Units"],
          rows: [
            ["Arc measure", "An angle (how wide the opening is)", r`$\theta$`, "Degrees or radians"],
            ["Arc length", "A distance along the curve", r`$s$`, "cm, in, ft, m ..."],
            ["Sector area", "Space inside the slice", r`$A$`, "cm$^2$, in$^2$, ft$^2$ ..."],
          ],
          caption: "Arc measure and arc length sound alike but are different kinds of quantity.",
        },
      ],
    },
    {
      id: "what-is-radian",
      title: "What a radian is",
      blocks: [
        {
          type: "text",
          text: r`Take a piece of string as long as the radius. Lay it along the edge of the circle, so it bends to follow the curve. The central angle that reaches across the string is **1 radian**. Explore it below.`,
        },
        {
          type: "visual",
          visual: {
            kind: "radian-explorer",
            caption: r`One radian is the angle where the arc length equals the radius. About $6.28$ of them make a full circle.`,
          },
        },
        {
          type: "text",
          text: r`Now count how many radius-length strings fit around the whole edge. The edge is the circumference, $2\pi r$. Divide by the length of one string, $r$:`,
        },
        {
          type: "text",
          text: r`$$\frac{2\pi r}{r}=2\pi\approx6.28$$`,
        },
        {
          type: "text",
          text: r`The $r$ on top and bottom cancels because any number divided by itself is 1. So about $6.28$ strings fit around, and a full turn is $2\pi$ radians. Three things follow:`,
        },
        {
          type: "list",
          items: [
            r`A **full turn** is $360^\circ=2\pi$ radians.`,
            r`A **half turn** is $180^\circ=\pi$ radians. This one fact is the key to every conversion.`,
            r`**One radian** is $\dfrac{180^\circ}{\pi}\approx57.3^\circ$.`,
          ],
        },
        {
          type: "equation",
          name: "Definition of a radian measure",
          latex: r`\theta=\frac{s}{r}`,
          inWords: "The angle in radians equals the arc length divided by the radius. It counts how many radii of arc the angle cuts off.",
          symbols: [
            { symbol: r`\theta`, meaning: "The central angle, in radians. It has no unit because a length is divided by a length." },
            { symbol: "s", meaning: "Arc length, a distance along the circle." },
            { symbol: "r", meaning: "Radius. It must be in the same unit as $s$." },
          ],
          use: r`This is the meaning of radians. Use it when you know the arc and the radius and want the angle.`,
          example: r`An arc of $6$ cm on a circle with $r=3$ cm: $\theta=\dfrac{6}{3}=2$ radians.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why $\pi$ keeps appearing: a circle's edge is $2\pi$ radii long no matter how big the circle is. So a full turn is always $2\pi$ radians, and half a turn is always $\pi$ radians.`,
        },
        {
          type: "try",
          prompt: r`An arc is $12$ inches long on a circle of radius $4$ inches. What is the central angle in radians?`,
          answer: r`$\theta=\dfrac{s}{r}=\dfrac{12}{4}=3$ radians.`,
          hint: "Divide the arc length by the radius.",
        },
      ],
    },
    {
      id: "convert",
      title: "Converting between degrees and radians",
      blocks: [
        {
          type: "text",
          text: r`Since $180^\circ=\pi$ radians, dividing both sides gives two fractions that each equal 1:

$$\frac{\pi}{180^\circ}=1\qquad\text{and}\qquad\frac{180^\circ}{\pi}=1$$

Multiplying by 1 does not change the size of an angle. It only changes the unit. You pick the fraction so that the unit you want to remove cancels.`,
        },
        {
          type: "equation",
          name: "Degrees to radians",
          latex: r`\theta_{\text{rad}}=\theta_{\text{deg}}\cdot\frac{\pi}{180}`,
          inWords: "The radian measure equals the degree measure times pi over 180.",
          symbols: [
            { symbol: r`\theta_{\text{deg}}`, meaning: "The angle measured in degrees. The small word 'deg' is a label, not a number." },
            { symbol: r`\theta_{\text{rad}}`, meaning: "The same angle measured in radians, usually left as a multiple of $\\pi$." },
            { symbol: r`\dfrac{\pi}{180}`, meaning: "The conversion factor. It equals 1 because $\\pi$ radians and $180^\\circ$ are the same angle." },
          ],
          use: r`Use it whenever an angle is given in degrees but a formula needs radians. It works for positive and negative angles. Reduce the fraction and keep the $\pi$ in your answer. Mr. Gloade does this as a side calculation.`,
          example: r`$135^\circ\cdot\dfrac{\pi}{180}=\dfrac{135\pi}{180}=\dfrac{3\pi}{4}$, dividing top and bottom by $45$.`,
          formulaId: "u7.deg-to-rad",
        },
        {
          type: "equation",
          name: "Radians to degrees",
          latex: r`\theta_{\text{deg}}=\theta_{\text{rad}}\cdot\frac{180^\circ}{\pi}`,
          inWords: "The degree measure equals the radian measure times 180 degrees over pi.",
          symbols: [
            { symbol: r`\theta_{\text{rad}}`, meaning: "The angle in radians." },
            { symbol: r`\theta_{\text{deg}}`, meaning: "The same angle in degrees." },
            { symbol: r`\dfrac{180^\circ}{\pi}`, meaning: "The conversion factor. It also equals 1." },
          ],
          use: r`Use it when an answer must be in degrees. When the radian measure is a multiple of $\pi$, the $\pi$ cancels. For a decimal such as $3.8$ radians, use a calculator and round at the end.`,
          example: r`$\dfrac{5\pi}{6}\cdot\dfrac{180^\circ}{\pi}=\dfrac{5\cdot180^\circ}{6}=\dfrac{900^\circ}{6}=150^\circ$.`,
          formulaId: "u7.rad-to-deg",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Quick check: an answer in radians should contain $\pi$. An answer in degrees should not. If it is the other way round, you used the wrong fraction.`,
        },
        {
          type: "table",
          headers: ["Degrees", "Radians", "Degrees", "Radians"],
          rows: [
            [r`$30^\circ$`, r`$\dfrac{\pi}{6}$`, r`$180^\circ$`, r`$\pi$`],
            [r`$45^\circ$`, r`$\dfrac{\pi}{4}$`, r`$210^\circ$`, r`$\dfrac{7\pi}{6}$`],
            [r`$60^\circ$`, r`$\dfrac{\pi}{3}$`, r`$270^\circ$`, r`$\dfrac{3\pi}{2}$`],
            [r`$90^\circ$`, r`$\dfrac{\pi}{2}$`, r`$315^\circ$`, r`$\dfrac{7\pi}{4}$`],
            [r`$120^\circ$`, r`$\dfrac{2\pi}{3}$`, r`$330^\circ$`, r`$\dfrac{11\pi}{6}$`],
            [r`$150^\circ$`, r`$\dfrac{5\pi}{6}$`, r`$360^\circ$`, r`$2\pi$`],
          ],
          caption: "Common angles. Each radian value is the degree value over 180, times pi, reduced.",
        },
        {
          type: "example",
          title: "Convert in both directions",
          problem: r`Convert $150^\circ$ to radians, then $\dfrac{5\pi}{4}$ radians to degrees.`,
          steps: [
            { text: r`The angle is in degrees and you want radians, so multiply by $\dfrac{\pi}{180}$. The degree unit cancels.`, math: r`150\cdot\frac{\pi}{180}=\frac{150\pi}{180}` },
            { text: r`Reduce the fraction. Both $150$ and $180$ divide by $30$ ($150\div30=5$, $180\div30=6$).`, math: r`\frac{150\pi}{180}=\frac{5\pi}{6}` },
            { text: r`Next, the angle is in radians and you want degrees, so multiply by $\dfrac{180}{\pi}$. The $\pi$ on top and bottom cancels.`, math: r`\frac{5\pi}{4}\cdot\frac{180}{\pi}=\frac{5\cdot180}{4}` },
            { text: r`Multiply: $5\cdot180=900$. Then divide by $4$: $900\div4=225$.`, math: r`\frac{900}{4}=225` },
          ],
          answer: r`$150^\circ=\dfrac{5\pi}{6}$ radians, and $\dfrac{5\pi}{4}$ radians $=225^\circ$.`,
        },
        {
          type: "example",
          title: "Negative angles",
          problem: r`Convert $-30^\circ$ to radians and $-\dfrac{2\pi}{5}$ radians to degrees.`,
          steps: [
            { text: r`A negative sign only says the angle turns clockwise. Keep it and multiply by $\dfrac{\pi}{180}$.`, math: r`-30\cdot\frac{\pi}{180}=-\frac{30\pi}{180}` },
            { text: r`Reduce by dividing top and bottom by $30$.`, math: r`-\frac{\pi}{6}` },
            { text: r`For the second angle, multiply by $\dfrac{180}{\pi}$ and cancel $\pi$.`, math: r`-\frac{2\pi}{5}\cdot\frac{180}{\pi}=-\frac{2\cdot180}{5}` },
            { text: r`Multiply $2\cdot180=360$, then divide $360\div5=72$.`, math: r`-72^\circ` },
          ],
          answer: r`$-30^\circ=-\dfrac{\pi}{6}$ radians, and $-\dfrac{2\pi}{5}$ radians $=-72^\circ$.`,
        },
        {
          type: "try",
          prompt: r`Convert $210^\circ$ to radians. Give an exact answer in simplest form.`,
          answer: r`$210\cdot\dfrac{\pi}{180}=\dfrac{210\pi}{180}=\dfrac{7\pi}{6}$ (divide by $30$).`,
          hint: r`Multiply by $\dfrac{\pi}{180}$, then reduce.`,
        },
        {
          type: "try",
          prompt: r`Convert $\dfrac{11\pi}{6}$ radians to degrees.`,
          answer: r`$\dfrac{11\pi}{6}\cdot\dfrac{180}{\pi}=\dfrac{11\cdot180}{6}=\dfrac{1980}{6}=330^\circ$.`,
          hint: "The pi cancels. Divide 180 by 6 first to get 30.",
        },
      ],
    },
    {
      id: "arc-length",
      title: "Arc length",
      blocks: [
        {
          type: "text",
          text: r`Start with the meaning of a radian. If $\theta$ radians means "$\theta$ radii of arc", then the arc is $\theta$ times as long as one radius. Rearranging $\theta=\dfrac{s}{r}$ gives the arc length formula.`,
        },
        {
          type: "visual",
          visual: {
            kind: "arc-sector-explorer",
            props: { units: "radians" },
            caption: r`Change the angle and the radius. Arc length is $\theta r$ when $\theta$ is in radians.`,
          },
        },
        {
          type: "equation",
          name: "Arc length (radians)",
          latex: r`s=\theta r`,
          inWords: "The arc length equals the central angle in radians times the radius.",
          symbols: [
            { symbol: "s", meaning: "Arc length, a distance along the circle. It has the same unit as the radius." },
            { symbol: r`\theta`, meaning: "The central angle in **radians**. It has no unit." },
            { symbol: "r", meaning: "The radius of the circle (half the diameter). Writing $\\theta r$ side by side means multiply." },
          ],
          use: r`Use it to find an arc length, or to solve for $r$ or $\theta$ when you know the other two. $\theta$ must be in radians, so convert degrees first.`,
          example: r`$\theta=2$ radians, $r=5$ cm: $s=2\cdot5=10$ cm.`,
          formulaId: "u7.arc-length-radians",
        },
        {
          type: "text",
          text: r`Because $s=\theta r$ ties three numbers together, you can solve for any one of them:`,
        },
        {
          type: "table",
          headers: ["To find", "Rearranged formula", "Why"],
          rows: [
            ["Arc length", r`$s=\theta r$`, "Multiply the angle by the radius."],
            ["Radius", r`$r=\dfrac{s}{\theta}$`, r`Divide both sides of $s=\theta r$ by $\theta$.`],
            ["Angle (radians)", r`$\theta=\dfrac{s}{r}$`, r`Divide both sides of $s=\theta r$ by $r$.`],
          ],
          caption: r`If a problem asks for the angle in degrees, finish by multiplying by $\dfrac{180}{\pi}$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`$s=\theta r$ only works when $\theta$ is in **radians**. With $\theta=60^\circ$, the product $60\cdot6$ is meaningless. Convert to $\dfrac{\pi}{3}$ first. Also, a radius or an arc length is a length, so never write a degree symbol on it. And if the problem gives a diameter, halve it before you use the formula.`,
        },
        {
          type: "example",
          title: "Arc length from a degree angle",
          problem: r`A central angle of $75^\circ$ cuts an arc on a circle of radius $12$ cm. Find the arc length.`,
          steps: [
            { text: r`The angle is in degrees, so convert it to radians first.`, math: r`\theta=75\cdot\frac{\pi}{180}=\frac{75\pi}{180}=\frac{5\pi}{12}` },
            { text: r`Write the arc length formula with the radian angle and the radius.`, math: r`s=\theta r=\frac{5\pi}{12}\cdot12` },
            { text: r`The $12$ in the denominator cancels the $12$ you multiply by.`, math: r`s=5\pi` },
            { text: r`Keep it exact, as Mr. Gloade does. A decimal check: $5\cdot3.14159=15.708$.`, math: r`s\approx15.71\text{ cm}` },
          ],
          answer: r`$s=5\pi$ cm, about $15.71$ cm.`,
        },
        {
          type: "example",
          title: "Find the radius, then use a diameter",
          problem: r`An arc of length $20\pi$ cm is cut by a central angle of $\dfrac{5\pi}{6}$ radians. Find the radius. Then give the diameter.`,
          steps: [
            { text: r`The unknown is the radius, so use $r=\dfrac{s}{\theta}$.`, math: r`r=\frac{20\pi}{\,5\pi/6\,}` },
            { text: r`Dividing by a fraction means multiplying by its flip.`, math: r`r=20\pi\cdot\frac{6}{5\pi}` },
            { text: r`Multiply the numerators and cancel $\pi$ from top and bottom: $20\cdot6=120$, then $120\div5=24$.`, math: r`r=\frac{120\pi}{5\pi}=24` },
            { text: r`The diameter is twice the radius.`, math: r`d=2\cdot24=48` },
          ],
          answer: r`The radius is $24$ cm and the diameter is $48$ cm.`,
        },
        {
          type: "example",
          title: "Find the central angle in degrees",
          problem: r`An arc of length $8\pi$ inches lies on a circle with diameter $36$ inches. Find the central angle in degrees.`,
          steps: [
            { text: r`The formula needs the radius, not the diameter. Halve it.`, math: r`r=\frac{36}{2}=18` },
            { text: r`Solve for the angle: divide the arc length by the radius.`, math: r`\theta=\frac{s}{r}=\frac{8\pi}{18}=\frac{4\pi}{9}` },
            { text: r`The problem asks for degrees, so multiply by $\dfrac{180}{\pi}$. The $\pi$ cancels.`, math: r`\frac{4\pi}{9}\cdot\frac{180}{\pi}=\frac{4\cdot180}{9}=\frac{720}{9}=80` },
            { text: r`Check: $80^\circ$ is $\dfrac{80}{360}=\dfrac29$ of a circle. The circumference is $2\pi\cdot18=36\pi$, and $\dfrac29$ of it is the arc.`, math: r`\frac29\cdot36\pi=8\pi\ \checkmark` },
          ],
          answer: r`The central angle is $80^\circ$, which is $\dfrac{4\pi}{9}$ radians.`,
        },
        {
          type: "try",
          prompt: r`A circle has radius $9$ m. Find the length of an arc cut by a central angle of $40^\circ$. Give the exact value.`,
          answer: r`$\theta=40\cdot\dfrac{\pi}{180}=\dfrac{2\pi}{9}$. Then $s=\dfrac{2\pi}{9}\cdot9=2\pi$ m, about $6.28$ m.`,
          hint: r`Convert $40^\circ$ to radians first.`,
        },
        {
          type: "try",
          prompt: r`An arc of length $15$ cm is cut by a central angle of $2.5$ radians. Find the radius.`,
          answer: r`$r=\dfrac{s}{\theta}=\dfrac{15}{2.5}=6$ cm.`,
          hint: r`Use $r=\dfrac{s}{\theta}$.`,
        },
      ],
    },
    {
      id: "sector-area",
      title: "Sector area",
      blocks: [
        {
          type: "text",
          text: r`A sector is a fraction of the whole circle. The fraction is the angle out of a full turn, $\dfrac{\theta}{2\pi}$ when $\theta$ is in radians. The whole circle has area $\pi r^2$, so:`,
        },
        {
          type: "text",
          text: r`$$A=\frac{\theta}{2\pi}\cdot\pi r^2=\frac{\theta\,\pi r^2}{2\pi}=\frac12\,\theta\,r^2$$`,
        },
        {
          type: "text",
          text: r`The $\pi$ on top and bottom cancels, which leaves $\tfrac12\theta r^2$. Look at the steps: only $r$ is squared, and the $\tfrac12$ comes from the $2$ in $2\pi$.`,
        },
        {
          type: "equation",
          name: "Sector area (radians)",
          latex: r`A=\tfrac12\,\theta\,r^{2}`,
          inWords: "The sector area equals one half times the central angle in radians times the radius squared.",
          symbols: [
            { symbol: "A", meaning: "Area of the sector, in square units." },
            { symbol: r`\tfrac12`, meaning: "One half. It comes from the $2$ in $2\\pi$, the radians in a full turn." },
            { symbol: r`\theta`, meaning: "The central angle in **radians**." },
            { symbol: r`r^{2}`, meaning: "The radius times itself. The small raised 2 is an exponent that applies to $r$ only, not to $\\theta$." },
          ],
          use: r`Use it to find the area of a pizza-slice region, or to solve for $\theta$ or $r$ when the area is known. $\theta$ must be in radians.`,
          example: r`$\theta=\dfrac{\pi}{3}$, $r=6$: $A=\tfrac12\cdot\dfrac{\pi}{3}\cdot36=\dfrac{36\pi}{6}=6\pi$ square units.`,
          formulaId: "u7.sector-area-radians",
        },
        {
          type: "equation",
          name: "Sector area from arc length",
          latex: r`A=\tfrac12\,r\,s`,
          inWords: "The sector area equals one half times the radius times the arc length.",
          symbols: [
            { symbol: "A", meaning: "Area of the sector." },
            { symbol: "r", meaning: "The radius." },
            { symbol: "s", meaning: "The arc length of the sector's arc. Use the same length unit as $r$." },
          ],
          use: r`Use it when you know the radius and the arc length and want the area without finding $\theta$. It comes from replacing $\theta r$ with $s$ in $A=\tfrac12\theta r\cdot r$. A sector is like a triangle with base $s$ and height $r$.`,
          example: r`$r=10$, $s=7$: $A=\tfrac12\cdot10\cdot7=35$ square units.`,
          formulaId: "u7.sector-area-arc",
        },
        {
          type: "equation",
          name: "Sector as a fraction of a circle",
          latex: r`A=\frac{\theta}{2\pi}\cdot\pi r^{2}`,
          inWords: "The sector area equals the fraction of a full turn times the area of the whole circle.",
          symbols: [
            { symbol: r`\dfrac{\theta}{2\pi}`, meaning: "The fraction of the circle in the slice, with $\\theta$ in radians. In degrees it is $\\dfrac{\\theta}{360}$." },
            { symbol: r`\pi r^{2}`, meaning: "The area of the whole circle." },
          ],
          use: r`This is the same as $A=\tfrac12\theta r^2$. It is useful when a problem gives the whole circle's area, for example a circle of area $144\pi$ and a $60^\circ$ slice.`,
          example: r`Circle area $144\pi$, slice of $60^\circ$: $\dfrac{60}{360}\cdot144\pi=\dfrac16\cdot144\pi=24\pi$.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Sanity check: for a full circle, $\theta=2\pi$. Then $\tfrac12\cdot2\pi\cdot r^2=\pi r^2$, the area of the whole circle. If your formula does not pass this test, it is wrong.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Common slips: leaving out the $\tfrac12$, squaring $\theta$ instead of $r$, and plugging in degrees. The check above catches the first two.`,
        },
        {
          type: "example",
          title: "Sector area, then arc length",
          problem: r`A sector has area $10\pi$ in$^2$ and radius $6$ in. Find the central angle in degrees and the arc length.`,
          steps: [
            { text: r`Start from the sector area formula and substitute $A$ and $r$. Here $6^2=36$ and $\tfrac12\cdot36=18$.`, math: r`10\pi=\tfrac12\,\theta\,(6)^2=18\theta` },
            { text: r`Solve for $\theta$ by dividing both sides by $18$, then reduce by $2$.`, math: r`\theta=\frac{10\pi}{18}=\frac{5\pi}{9}` },
            { text: r`The problem wants degrees, so multiply by $\dfrac{180}{\pi}$: $5\cdot180=900$, $900\div9=100$.`, math: r`\frac{5\pi}{9}\cdot\frac{180}{\pi}=100^\circ` },
            { text: r`Now find the arc length with the radian angle.`, math: r`s=\theta r=\frac{5\pi}{9}\cdot6=\frac{30\pi}{9}=\frac{10\pi}{3}` },
            { text: r`Check with $A=\tfrac12rs$. It should give back $10\pi$.`, math: r`\tfrac12\cdot6\cdot\frac{10\pi}{3}=\frac{60\pi}{6}=10\pi\ \checkmark` },
          ],
          answer: r`$\theta=100^\circ=\dfrac{5\pi}{9}$ radians, and $s=\dfrac{10\pi}{3}$ in, about $10.47$ in.`,
        },
        {
          type: "example",
          title: "Which pizza slice is bigger?",
          problem: r`Pizza A has a $14$-inch diameter and is cut into $8$ equal slices. Pizza B has a $10$-inch diameter and is cut into $6$ equal slices. Which slice has more area? How long is the crust edge of one slice of pizza A?`,
          steps: [
            { text: r`One slice's angle is a full turn divided by the number of slices.`, math: r`\theta_A=\frac{2\pi}{8}=\frac{\pi}{4},\qquad \theta_B=\frac{2\pi}{6}=\frac{\pi}{3}` },
            { text: r`The radii are half the diameters: $7$ in and $5$ in. Sector area of A, with $7^2=49$.`, math: r`A_A=\tfrac12\cdot\frac{\pi}{4}\cdot49=\frac{49\pi}{8}\approx19.24` },
            { text: r`Sector area of B, with $5^2=25$.`, math: r`A_B=\tfrac12\cdot\frac{\pi}{3}\cdot25=\frac{25\pi}{6}\approx13.09` },
            { text: r`Compare. A slice of A has about $6.15$ more square inches.`, math: r`19.24>13.09` },
            { text: r`The crust edge is the arc length of slice A.`, math: r`s=\theta r=\frac{\pi}{4}\cdot7=\frac{7\pi}{4}\approx5.50\text{ in}` },
          ],
          answer: r`Pizza A's slice is bigger: $\dfrac{49\pi}{8}\approx19.24$ in$^2$ versus $\dfrac{25\pi}{6}\approx13.09$ in$^2$. Its crust edge is $\dfrac{7\pi}{4}\approx5.50$ in.`,
        },
        {
          type: "try",
          prompt: r`Find the area of a sector with $r=9$ and $\theta=\dfrac{2\pi}{3}$.`,
          answer: r`$A=\tfrac12\cdot\dfrac{2\pi}{3}\cdot81=\dfrac{81\pi}{3}=27\pi\approx84.82$ square units.`,
          hint: r`Square $9$ first to get $81$.`,
        },
        {
          type: "try",
          prompt: r`A sector has area $9\pi$ and central angle $90^\circ$. Find the radius.`,
          answer: r`$90^\circ=\dfrac{\pi}{2}$. So $9\pi=\tfrac12\cdot\dfrac{\pi}{2}\cdot r^2=\dfrac{\pi}{4}r^2$. Multiply both sides by $\dfrac4\pi$: $r^2=36$, so $r=6$.`,
          hint: r`Convert $90^\circ$ to radians, then solve for $r^2$ and take the positive square root.`,
        },
      ],
    },
    {
      id: "mistakes-and-tests",
      title: "Common mistakes and how this shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            [r`Using degrees in $s=\theta r$ or $A=\tfrac12\theta r^2$`, "Both formulas come from the definition of a radian.", r`Convert first. Write $\theta=\text{deg}\cdot\dfrac{\pi}{180}$ beside the problem.`],
            ["Using the diameter as the radius", "Both formulas are built on the radius.", "Underline radius or diameter. Halve a diameter."],
            [r`Wrong conversion fraction (a $\pi^2$ or a degree answer that has $\pi$)`, "Only one fraction cancels the unit you are leaving.", r`Radian answer has $\pi$. Degree answer has none.`],
            [r`Forgetting $\tfrac12$ or squaring $\theta$`, "Area is length times length, so $r$ is squared.", r`Test with $\theta=2\pi$. You must get $\pi r^2$.`],
            ["Mixing up arc measure and arc length", "One is an angle, the other is a distance.", "Ask whether the answer has a length unit."],
            [r`Writing $r=30^\circ$`, "A radius is a length. Degrees are only for angles.", "Give lengths a length unit."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`On Mr. Gloade's tests: convert degrees to radians as a side calculation, leave answers exact (such as $\dfrac{35\pi}{9}$) and do not turn them into decimals unless asked, and convert a final angle to degrees if the question asks for degrees. Underline the keywords in each word problem to decide whether it asks for an arc measure, an arc length or a sector area. Reverse problems are common: given a length, find the radius, or given an area, find the angle. The same ideas appear on the EOC, often with the sine and cosine graphs later in this unit.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "Conditions and tips"],
    rows: [
      ["Radian", r`$\theta=\dfrac{s}{r}$. A full turn is $2\pi$ radians.`, r`One radian is about $57.3^\circ$. $\pi$ radians $=180^\circ$.`],
      ["Degrees to radians", r`Multiply by $\dfrac{\pi}{180}$`, "Reduce the fraction. The answer keeps pi."],
      ["Radians to degrees", r`Multiply by $\dfrac{180}{\pi}$`, "The pi cancels. The answer has none."],
      ["Arc length", r`$s=\theta r$`, r`$\theta$ in radians. Use the radius. Answer has a length unit.`],
      ["Radius or angle from arc", r`$r=\dfrac{s}{\theta}$, $\theta=\dfrac{s}{r}$`, r`Convert $\theta$ to degrees only if asked.`],
      ["Sector area", r`$A=\tfrac12\theta r^2$`, r`$\theta$ in radians. Only $r$ is squared. Answer in square units.`],
      ["Sector area from arc", r`$A=\tfrac12rs$`, "Use when you know the radius and arc length."],
      ["Arc measure vs length", "Measure is an angle. Length is a distance.", "Check the units on the answer."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u7.deg-rad.convert",
    "u7.deg-rad.match",
    "u7.arc-length-radians.find-s",
    "u7.arc-length-radians.find-unknown",
    "u7.arc-length-radians.application",
    "u7.sector-area-radians.find-area",
    "u7.sector-area-radians.find-unknown",
  ],
};
