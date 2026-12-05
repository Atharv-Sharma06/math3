import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u7-d2-unit-circle",
  unitId: "u7",
  title: "Unit Circle",
  subtitle: "A map from an angle to a point, and the point is the sine and cosine.",
  bigIdea: r`The **unit circle** is a circle with radius $1$. Turn through an angle starting from the right-hand side of the circle and you land on a point. The point's x-coordinate is the **cosine** of the angle and its y-coordinate is the **sine**. A few angles give neat exact points, and symmetry lets you get all of them from the first quarter of the circle.`,
  before: ["f-fractions", "f-exponents-roots", "f-coordinate-plane", "f-right-triangles", "u7-d1-arc-measure-length-sector-area"],
  videos: [
    {
      youtubeId: "57VrEiEPD1I",
      title: "The Unit Circle, Basic Introduction, Trigonometry",
      seconds: 769,
      why: r`A basic introduction to the unit circle. It goes with **The picture: cosine is x, sine is y** and **The special angles and their exact values**.`,
    },
    {
      youtubeId: "wT4xMAssvDk",
      title: "Reference Angles Trigonometry, In Radians, Unit Circle - Evaluating Trig Functions",
      seconds: 1165,
      why: r`Reference angles in radians and using them to evaluate trig functions on the unit circle. It goes with **The whole circle by symmetry** and **Method: exact value of any special angle**.`,
    },
    {
      youtubeId: "gdJq1QunN-o",
      title: "How To Remember The Unit Circle Fast!",
      seconds: 764,
      why: r`Ways to remember the unit circle quickly. It goes with **The full table of sixteen angles** and the memory pattern in **The special angles and their exact values**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What the unit circle is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Many things repeat in a cycle: a Ferris wheel turning, a sound wave, the tides, a spinning wheel. To describe them with numbers you need a way to turn "how far around the circle am I?" into a position. The unit circle does that. It is the base of **sine** and **cosine**, two rules that turn an angle into a number. You will graph them next in this unit.`,
        },
        {
          type: "term",
          term: "Coordinate plane and origin",
          meaning: r`A flat grid with a horizontal number line (the **x-axis**) and a vertical number line (the **y-axis**). They cross at the **origin**, the point $(0,0)$. A point is written $(x,y)$: $x$ says how far right (positive) or left (negative), and $y$ says how far up (positive) or down (negative).`,
          example: r`The point $(-3,2)$ is $3$ left of the origin and $2$ up.`,
        },
        {
          type: "term",
          term: "Radius",
          meaning: r`The distance from the center of a circle to any point on the circle.`,
        },
        {
          type: "term",
          term: "Unit circle",
          meaning: r`The circle with its center at the origin and a radius of $1$. "Unit" means one. Its points $(x,y)$ all satisfy $x^2+y^2=1$ ($x^2$ means $x\cdot x$).`,
          example: r`$(0,1)$ is on the unit circle because $0^2+1^2=1$. The point $(1,1)$ is not, because $1^2+1^2=2$.`,
        },
        {
          type: "term",
          term: "Angle",
          meaning: r`An amount of turning. It is written with the Greek letter $\theta$ ("theta"), which is just a name for the unknown angle, like $x$.`,
        },
        {
          type: "term",
          term: "Standard position",
          meaning: r`An angle drawn with its corner (vertex) at the origin and its starting side (the **initial side**) along the positive x-axis, the ray going right from the origin. A **positive** angle turns **counterclockwise** (the way opposite to clock hands). A **negative** angle turns clockwise.`,
        },
        {
          type: "term",
          term: "Terminal side",
          meaning: r`The ray where the turning stops. Its meeting point with the unit circle is the point for that angle.`,
        },
        {
          type: "term",
          term: "Quadrant",
          meaning: r`One of the four quarters of the plane, numbered counterclockwise starting at the upper right. Quadrant I: $x>0,\ y>0$. Quadrant II: $x<0,\ y>0$. Quadrant III: $x<0,\ y<0$. Quadrant IV: $x>0,\ y<0$.`,
          example: r`$(-3,2)$ is in Quadrant II.`,
        },
        {
          type: "term",
          term: "Exact value",
          meaning: r`An answer written with fractions and square roots, such as $\dfrac{\sqrt3}{2}$, instead of a rounded decimal such as $0.866$. Your teacher, Mr. Gloade, expects exact values. A square root sign $\sqrt{\ }$ (called a **radical**) asks: which positive number times itself gives the number inside? For example $\sqrt9=3$ because $3\cdot3=9$.`,
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: cosine is x, sine is y",
      blocks: [
        {
          type: "text",
          text: r`Start at the point $(1,0)$ on the right of the circle. Turn counterclockwise through an angle $\theta$ along the circle. Where you stop is a point $(x,y)$. Drag the point in the picture and watch the two coordinates.`,
        },
        {
          type: "visual",
          visual: {
            kind: "unit-circle",
            props: { units: "radians" },
            caption: r`The terminal side meets the circle at $(\cos\theta,\sin\theta)$.`,
          },
        },
        {
          type: "term",
          term: "Cosine ($\\cos\\theta$)",
          meaning: r`The x-coordinate of the point on the unit circle at angle $\theta$. It is the horizontal position.`,
        },
        {
          type: "term",
          term: "Sine ($\\sin\\theta$)",
          meaning: r`The y-coordinate of the point on the unit circle at angle $\theta$. It is the vertical position.`,
        },
        {
          type: "equation",
          name: "Unit circle coordinates",
          latex: r`(x,\,y)=(\cos\theta,\ \sin\theta)`,
          inWords: r`The point on the unit circle at angle theta has x-coordinate cosine of theta and y-coordinate sine of theta.`,
          symbols: [
            { symbol: r`\theta`, meaning: r`the angle, measured counterclockwise from the positive x-axis, in degrees or radians.` },
            { symbol: "x", meaning: r`the x-coordinate (left or right) of the point where the terminal side meets the circle. It equals $\cos\theta$.` },
            { symbol: "y", meaning: r`the y-coordinate (down or up) of that point. It equals $\sin\theta$.` },
            { symbol: r`\cos\theta`, meaning: r`"cosine of theta": the function name $\cos$ applied to the angle $\theta$. It is not $\cos$ times $\theta$.` },
            { symbol: r`\sin\theta`, meaning: r`"sine of theta": the function name $\sin$ applied to the angle $\theta$.` },
          ],
          use: r`Use it to read sine and cosine from a point on the circle, or to find the point for an angle. It needs a radius of exactly $1$. For another radius $R$ the point is $(R\cos\theta,\ R\sin\theta)$.`,
          example: r`At $\theta=90^\circ$ you are at the top of the circle, the point $(0,1)$. So $\cos90^\circ=0$ and $\sin90^\circ=1$.`,
          formulaId: "u7.unit-circle-coordinates",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`In $(x,y)$ the x comes first, and in $(\cos,\sin)$ the cosine comes first. So cosine goes with x, sine goes with y.`,
        },
      ],
      subsections: [
        {
          id: "range",
          title: "Why the values stay between -1 and 1",
          blocks: [
            {
              type: "text",
              text: r`The circle has radius $1$, so no point is more than $1$ unit from the origin. That means every x and every y is between $-1$ and $1$. So $-1\le\cos\theta\le1$ and $-1\le\sin\theta\le1$. A statement such as $\sin\theta=2$ is impossible.`,
            },
            {
              type: "equation",
              name: "Pythagorean identity",
              latex: r`\sin^2\theta+\cos^2\theta=1`,
              inWords: r`Sine of theta squared plus cosine of theta squared equals one.`,
              symbols: [
                { symbol: r`\sin^2\theta`, meaning: r`$(\sin\theta)^2$: the sine, multiplied by itself. The small $2$ goes after the function name, but it squares the whole answer.` },
                { symbol: r`\cos^2\theta`, meaning: r`$(\cos\theta)^2$: the cosine, multiplied by itself.` },
                { symbol: "1", meaning: r`the square of the radius. The unit circle has radius $1$, and $1^2=1$.` },
              ],
              use: r`True for every angle. Use it to find cosine when you know sine (or the reverse). Solving gives a $\pm$ answer, so use the quadrant to choose the sign.`,
              example: r`At $30^\circ$: $\left(\tfrac12\right)^2+\left(\tfrac{\sqrt3}{2}\right)^2=\tfrac14+\tfrac34=1$.`,
              formulaId: "u7.pythagorean-identity",
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why is it true? Every point $(x,y)$ on the unit circle is exactly $1$ from the origin. Draw a right triangle from the origin to the point, with legs $x$ and $y$ and the radius $1$ as the longest side. The **Pythagorean theorem** says that in a right triangle (one with a $90^\circ$ corner) the two short sides squared and added equal the long side squared. That gives $x^2+y^2=1^2=1$. Replace $x$ with $\cos\theta$ and $y$ with $\sin\theta$ and you have the identity.`,
            },
          ],
        },
      ],
    },
    {
      id: "angle-units",
      title: "Two units for angles: degrees and radians",
      blocks: [
        {
          type: "text",
          text: r`Angles can be measured in two units. You need both on the unit circle, and the circle is labeled with both.`,
        },
        {
          type: "term",
          term: "Degree",
          meaning: r`$\dfrac{1}{360}$ of one full turn. One full turn is $360^\circ$, a half turn is $180^\circ$ and a quarter turn is $90^\circ$. The small circle $^\circ$ is the degree symbol.`,
        },
        {
          type: "term",
          term: "Radian",
          meaning: r`A unit where one full turn is $2\pi$ (about $6.283$). One radian is the angle whose arc along the circle has the same length as the radius. Radian angles are usually written as fractions of $\pi$ with no unit symbol.`,
          example: r`A half turn is $\pi$ radians. A quarter turn is $\dfrac{\pi}{2}$ radians.`,
        },
        {
          type: "term",
          term: "Pi ($\\pi$)",
          meaning: r`A constant, about $3.14159$, that never ends. It is the circumference of a circle divided by its diameter. It appears in radians because a full turn along a radius-1 circle is $2\pi$ long.`,
        },
        {
          type: "text",
          text: r`The key fact is that **a half turn is $180^\circ$ and also $\pi$ radians**. Both conversion formulas come from that. To change degrees to radians you multiply by $\dfrac{\pi}{180}$, a conversion factor that acts like $1$, because $\pi$ radians and $180^\circ$ are the same size.`,
        },
        {
          type: "equation",
          name: "Degrees to radians",
          latex: r`\text{radians}=\text{degrees}\cdot\frac{\pi}{180}`,
          inWords: r`To get radians, multiply the number of degrees by pi over one hundred eighty.`,
          symbols: [
            { symbol: r`\text{degrees}`, meaning: r`the angle in degrees, such as $60$.` },
            { symbol: r`\text{radians}`, meaning: r`the same angle in radians.` },
            { symbol: r`\pi`, meaning: r`about $3.14159$. Keep it as the symbol $\pi$ for an exact answer.` },
            { symbol: "180", meaning: r`the number of degrees in a half turn, which equals $\pi$ radians.` },
          ],
          use: r`Use it when a degree angle must be in radians. Reduce the fraction at the end.`,
          example: r`$60^\circ\cdot\dfrac{\pi}{180}=\dfrac{60\pi}{180}=\dfrac{\pi}{3}$, because $60$ goes into $180$ three times.`,
          formulaId: "u7.deg-to-rad",
        },
        {
          type: "equation",
          name: "Radians to degrees",
          latex: r`\text{degrees}=\text{radians}\cdot\frac{180}{\pi}`,
          inWords: r`To get degrees, multiply the number of radians by one hundred eighty over pi.`,
          symbols: [
            { symbol: r`\text{radians}`, meaning: r`the angle in radians, such as $\dfrac{5\pi}{6}$.` },
            { symbol: r`\text{degrees}`, meaning: r`the same angle in degrees.` },
            { symbol: r`\dfrac{180}{\pi}`, meaning: r`the flipped version of the first factor. The $\pi$ on the top of the angle cancels with the $\pi$ on the bottom.` },
          ],
          use: r`Use it when a radian angle must be in degrees, or to check which angle a fraction of $\pi$ means.`,
          example: r`$\dfrac{5\pi}{6}\cdot\dfrac{180}{\pi}=\dfrac{5\cdot180}{6}=\dfrac{900}{6}=150^\circ$. The $\pi$ cancels.`,
          formulaId: "u7.rad-to-deg",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`A fast way for the special angles: replace $\pi$ with $180^\circ$ and simplify. $\dfrac{\pi}{6}\to\dfrac{180^\circ}{6}=30^\circ$. $\dfrac{3\pi}{4}\to\dfrac{3\cdot180^\circ}{4}=135^\circ$.`,
        },
        {
          type: "table",
          headers: ["Degrees", "Radians", "Fraction of a turn"],
          rows: [
            [r`$30^\circ$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac1{12}$`],
            [r`$45^\circ$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac18$`],
            [r`$60^\circ$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac16$`],
            [r`$90^\circ$`, r`$\dfrac{\pi}{2}$`, r`$\dfrac14$`],
            [r`$180^\circ$`, r`$\pi$`, r`$\dfrac12$`],
            [r`$270^\circ$`, r`$\dfrac{3\pi}{2}$`, r`$\dfrac34$`],
            [r`$360^\circ$`, r`$2\pi$`, "1"],
          ],
          caption: r`Check one: $\dfrac{3\pi}{2}\cdot\dfrac{180}{\pi}=\dfrac{540}{2}=270^\circ$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The number $30$ means different angles in the two units. On a calculator, $\cos(30)$ is the cosine of $30^\circ$ only in degree mode. In radian mode it is the cosine of $30$ radians, a different angle. Write the degree symbol ($\cos30^\circ$) and set the calculator mode to match the problem.`,
        },
        {
          type: "try",
          prompt: r`Convert $150^\circ$ to radians and $\dfrac{7\pi}{4}$ to degrees.`,
          hint: r`Multiply the first by $\dfrac{\pi}{180}$ and the second by $\dfrac{180}{\pi}$. Reduce fractions.`,
          answer: r`$150\cdot\dfrac{\pi}{180}=\dfrac{150\pi}{180}=\dfrac{5\pi}{6}$ (divide top and bottom by $30$). $\dfrac{7\pi}{4}\cdot\dfrac{180}{\pi}=\dfrac{1260}{4}=315^\circ$.`,
        },
      ],
    },
    {
      id: "special-angles",
      title: "The special angles and their exact values",
      blocks: [
        {
          type: "text",
          text: r`Most angles give points with messy decimals. Only a few give exact values you can write by hand: multiples of $30^\circ$ and multiples of $45^\circ$. They come from two right triangles. A **right triangle** has one $90^\circ$ corner. Its longest side is the **hypotenuse**. When the hypotenuse is a radius of the unit circle, it is $1$ long, and the two shorter sides are the coordinates $x$ and $y$ of the point.`,
        },
      ],
      subsections: [
        {
          id: "triangle-45",
          title: "The 45-45-90 triangle",
          blocks: [
            {
              type: "text",
              text: r`At $45^\circ$ the terminal side is exactly halfway between the axes, so the point has $x=y$. Call each one $a$. Then:\n\n1. The Pythagorean identity gives $a^2+a^2=1$. (Both coordinates are the same, so you add the same square twice.)\n2. So $2a^2=1$, which means $a^2=\dfrac12$.\n3. Take the positive square root, because the point is in Quadrant I: $a=\sqrt{\dfrac12}=\dfrac{1}{\sqrt2}$.\n4. Remove the root from the bottom by multiplying top and bottom by $\sqrt2$: $\dfrac{1}{\sqrt2}\cdot\dfrac{\sqrt2}{\sqrt2}=\dfrac{\sqrt2}{2}$. (Multiplying by $\dfrac{\sqrt2}{\sqrt2}$ is multiplying by $1$, so the size does not change.)`,
            },
            {
              type: "text",
              text: r`So the point at $45^\circ$ is $\left(\dfrac{\sqrt2}{2},\dfrac{\sqrt2}{2}\right)$. Check: $\sqrt2\cdot\sqrt2=2$, so each square is $\dfrac24=\dfrac12$, and $\dfrac12+\dfrac12=1$.`,
            },
          ],
        },
        {
          id: "triangle-30-60",
          title: "The 30-60-90 triangle",
          blocks: [
            {
              type: "text",
              text: r`Mark the point at $30^\circ$ and its mirror image below the x-axis (the point at $-30^\circ$). Join the two points with a vertical line. With the two radii you get a triangle whose three angles are all $60^\circ$ (an **equilateral** triangle: all three sides are equal), so every side is $1$. The x-axis cuts the vertical line in half, so each half is $\dfrac12$. That half is the y-coordinate at $30^\circ$. The other leg, the x-coordinate, comes from the Pythagorean identity:\n\n1. $x^2+\left(\dfrac12\right)^2=1$, so $x^2+\dfrac14=1$.\n2. Subtract $\dfrac14$ from both sides: $x^2=1-\dfrac14=\dfrac34$. (Think of $1$ as $\dfrac44$.)\n3. Take the positive root: $x=\dfrac{\sqrt3}{\sqrt4}=\dfrac{\sqrt3}{2}$.`,
            },
            {
              type: "text",
              text: r`So the point at $30^\circ$ is $\left(\dfrac{\sqrt3}{2},\dfrac12\right)$. At $60^\circ$ the triangle is the same shape turned on its side, so the coordinates swap: $\left(\dfrac12,\dfrac{\sqrt3}{2}\right)$.`,
            },
          ],
        },
        {
          id: "first-quadrant",
          title: "The first quadrant in one table",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: [r`$\theta$ (degrees)`, r`$\theta$ (radians)`, r`$\cos\theta$`, r`$\sin\theta$`],
                  rows: [
                    [r`$0^\circ$`, r`$0$`, r`$1$`, r`$0$`],
                    [r`$30^\circ$`, r`$\dfrac{\pi}{6}$`, r`$\dfrac{\sqrt3}{2}$`, r`$\dfrac12$`],
                    [r`$45^\circ$`, r`$\dfrac{\pi}{4}$`, r`$\dfrac{\sqrt2}{2}$`, r`$\dfrac{\sqrt2}{2}$`],
                    [r`$60^\circ$`, r`$\dfrac{\pi}{3}$`, r`$\dfrac12$`, r`$\dfrac{\sqrt3}{2}$`],
                    [r`$90^\circ$`, r`$\dfrac{\pi}{2}$`, r`$0$`, r`$1$`],
                  ],
                  caption: r`The first quadrant. As the angle gets larger (going down the table), cosine gets smaller and sine gets larger.`,
                },
              },
            },
            {
              type: "callout",
              tone: "tip",
              text: r`Memory pattern: sine at $0^\circ,30^\circ,45^\circ,60^\circ,90^\circ$ is $\dfrac{\sqrt0}{2},\dfrac{\sqrt1}{2},\dfrac{\sqrt2}{2},\dfrac{\sqrt3}{2},\dfrac{\sqrt4}{2}$. These equal $0,\dfrac12,\dfrac{\sqrt2}{2},\dfrac{\sqrt3}{2},1$. Cosine is the same list in reverse order.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why does the cosine list run backward? The angle $\theta$ and $90^\circ-\theta$ swap the roles of the two legs, so $\cos\theta=\sin(90^\circ-\theta)$. For example $\cos30^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$.`,
            },
            {
              type: "try",
              prompt: r`Without the table, give the exact point on the unit circle at $60^\circ$, and say how you know it is high or low.`,
              hint: r`$60^\circ$ is more than $45^\circ$, so the point is closer to the top than to the right side.`,
              answer: r`$\left(\dfrac12,\dfrac{\sqrt3}{2}\right)$. Since $60^\circ$ is past the halfway line at $45^\circ$, the y-coordinate is larger than the x-coordinate: $\dfrac{\sqrt3}{2}\approx0.866>\dfrac12$.`,
            },
          ],
        },
      ],
    },
    {
      id: "whole-circle",
      title: "The whole circle by symmetry",
      blocks: [
        {
          type: "text",
          text: r`You only learned the first quadrant. Every other special angle is a mirror image of a first-quadrant angle, so it has the same numbers with possibly different signs. Two ideas make this work: the signs of the quadrants, and the reference angle.`,
        },
        {
          type: "table",
          headers: ["Quadrant", "Angle range", "Sign of $x$ ($\\cos$)", "Sign of $y$ ($\\sin$)", "Sign of $\\tan$"],
          rows: [
            ["I", r`$0^\circ$ to $90^\circ$`, "+", "+", "+"],
            ["II", r`$90^\circ$ to $180^\circ$`, "-", "+", "-"],
            ["III", r`$180^\circ$ to $270^\circ$`, "-", "-", "+"],
            ["IV", r`$270^\circ$ to $360^\circ$`, "+", "-", "-"],
          ],
          caption: r`Tangent ($\tan$) is a third function, defined in **Tangent and the reciprocal functions**. Its sign is the sign of $y/x$ (y divided by x). A positive divided by a negative is negative, and a negative divided by a negative is positive.`,
        },
        {
          type: "term",
          term: "Reference angle",
          meaning: r`The acute angle (between $0^\circ$ and $90^\circ$) between the terminal side and the **x-axis**. It tells you the size of the sine and cosine. The quadrant tells you the signs.`,
          example: r`$150^\circ$ is $30^\circ$ short of the negative x-axis at $180^\circ$, so its reference angle is $30^\circ$. It is not $60^\circ$: you measure to the x-axis, not the y-axis.`,
        },
        {
          type: "equation",
          name: "Reference angle",
          latex: r`\alpha=\begin{cases}\theta & \text{QI}\\ \pi-\theta & \text{QII}\\ \theta-\pi & \text{QIII}\\ 2\pi-\theta & \text{QIV}\end{cases}`,
          inWords: r`Alpha equals theta in Quadrant I, pi minus theta in Quadrant II, theta minus pi in Quadrant III, and two pi minus theta in Quadrant IV.`,
          symbols: [
            { symbol: r`\alpha`, meaning: r`"alpha", the reference angle: the acute angle to the x-axis.` },
            { symbol: r`\theta`, meaning: r`the angle, first reduced to be at least $0$ and less than $2\pi$ (at least $0^\circ$ and less than $360^\circ$).` },
            { symbol: r`\pi,\ 2\pi`, meaning: r`a half turn and a full turn in radians. In degrees use $180^\circ$ and $360^\circ$.` },
            { symbol: r`\text{QI, QII, QIII, QIV}`, meaning: r`the quadrant that the terminal side is in.` },
            { symbol: r`\begin{cases}\ \end{cases}`, meaning: r`a big brace that means "choose the one line that matches the quadrant".` },
          ],
          use: r`Use it for any angle that is not on an axis. An angle on an axis (a multiple of $90^\circ$) has no quadrant, so read the point straight off the circle.`,
          example: r`$\theta=\dfrac{5\pi}{4}$ is between $\pi$ and $\dfrac{3\pi}{2}$, so it is in Quadrant III. $\alpha=\dfrac{5\pi}{4}-\pi=\dfrac{5\pi}{4}-\dfrac{4\pi}{4}=\dfrac{\pi}{4}$.`,
          formulaId: "u7.reference-angle",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "unit-circle",
              angleDeg: 210,
              showPoint: true,
              showReference: true,
              caption: r`$210^\circ$ is in Quadrant III. Its reference angle is $210^\circ-180^\circ=30^\circ$, so the point is $\left(-\dfrac{\sqrt3}{2},-\dfrac12\right)$.`,
            },
          },
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why do the numbers repeat? Reflecting a point across the y-axis changes the sign of $x$ but not $y$. Reflecting across the x-axis changes the sign of $y$ but not $x$. A reflection does not change the distances to the axes, so the sizes stay. For example the $30^\circ$ point $\left(\dfrac{\sqrt3}{2},\dfrac12\right)$ reflects across the y-axis to $\left(-\dfrac{\sqrt3}{2},\dfrac12\right)$, which is the $150^\circ$ point.`,
        },
      ],
      subsections: [
        {
          id: "method",
          title: "Method: exact value of any special angle",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                r`Convert to degrees if you find radians hard (replace $\pi$ with $180^\circ$).`,
                r`If the angle is a multiple of $90^\circ$, read the point on the axis and stop.`,
                r`Find the quadrant.`,
                r`Find the reference angle with the formula for that quadrant.`,
                r`Get the size of the sine or cosine from the first-quadrant table.`,
                r`Attach the sign for the quadrant. Ask: for cosine, is the point left or right of the y-axis? For sine, is it above or below the x-axis?`,
              ],
            },
          ],
        },
        {
          id: "full-table",
          title: "The full table of sixteen angles",
          blocks: [
            {
              type: "text",
              text: r`Here is every point Mr. Gloade's circle shows. Notice the denominators in radians: $6$ (multiples of $30^\circ$), $4$ (multiples of $45^\circ$), $3$ and $2$. The denominator tells you the family of the angle. Sixths and thirds use $\dfrac12$ and $\dfrac{\sqrt3}{2}$. Fourths use $\dfrac{\sqrt2}{2}$.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: [r`$\theta$`, "Radians", r`$(\cos\theta,\ \sin\theta)$`, r`$\theta$`, "Radians", r`$(\cos\theta,\ \sin\theta)$`],
                  rows: [
                    [r`$0^\circ$`, r`$0$`, r`$(1,\ 0)$`, r`$180^\circ$`, r`$\pi$`, r`$(-1,\ 0)$`],
                    [r`$30^\circ$`, r`$\frac{\pi}{6}$`, r`$\left(\frac{\sqrt3}{2},\ \frac12\right)$`, r`$210^\circ$`, r`$\frac{7\pi}{6}$`, r`$\left(-\frac{\sqrt3}{2},\ -\frac12\right)$`],
                    [r`$45^\circ$`, r`$\frac{\pi}{4}$`, r`$\left(\frac{\sqrt2}{2},\ \frac{\sqrt2}{2}\right)$`, r`$225^\circ$`, r`$\frac{5\pi}{4}$`, r`$\left(-\frac{\sqrt2}{2},\ -\frac{\sqrt2}{2}\right)$`],
                    [r`$60^\circ$`, r`$\frac{\pi}{3}$`, r`$\left(\frac12,\ \frac{\sqrt3}{2}\right)$`, r`$240^\circ$`, r`$\frac{4\pi}{3}$`, r`$\left(-\frac12,\ -\frac{\sqrt3}{2}\right)$`],
                    [r`$90^\circ$`, r`$\frac{\pi}{2}$`, r`$(0,\ 1)$`, r`$270^\circ$`, r`$\frac{3\pi}{2}$`, r`$(0,\ -1)$`],
                    [r`$120^\circ$`, r`$\frac{2\pi}{3}$`, r`$\left(-\frac12,\ \frac{\sqrt3}{2}\right)$`, r`$300^\circ$`, r`$\frac{5\pi}{3}$`, r`$\left(\frac12,\ -\frac{\sqrt3}{2}\right)$`],
                    [r`$135^\circ$`, r`$\frac{3\pi}{4}$`, r`$\left(-\frac{\sqrt2}{2},\ \frac{\sqrt2}{2}\right)$`, r`$315^\circ$`, r`$\frac{7\pi}{4}$`, r`$\left(\frac{\sqrt2}{2},\ -\frac{\sqrt2}{2}\right)$`],
                    [r`$150^\circ$`, r`$\frac{5\pi}{6}$`, r`$\left(-\frac{\sqrt3}{2},\ \frac12\right)$`, r`$330^\circ$`, r`$\frac{11\pi}{6}$`, r`$\left(\frac{\sqrt3}{2},\ -\frac12\right)$`],
                  ],
                  caption: r`Every point is $(\cos\theta,\sin\theta)$. $360^\circ=2\pi$ returns to $(1,0)$.`,
                },
              },
            },
            {
              type: "callout",
              tone: "remember",
              text: r`Write a value with the square root on top and the $2$ underneath: $\dfrac{\sqrt3}{2}$, never $\frac12\sqrt3$. Give exact answers, not decimals.`,
            },
          ],
        },
        {
          id: "axes",
          title: "The axis angles",
          blocks: [
            {
              type: "text",
              text: r`At $0^\circ$, $90^\circ$, $180^\circ$ and $270^\circ$ the point sits on an axis, so one coordinate is $0$ and the other is $1$ or $-1$. Ask: which coordinate is $0$? On the y-axis ($90^\circ$ and $270^\circ$) $x=0$, so $\cos=0$. On the x-axis ($0^\circ$ and $180^\circ$) $y=0$, so $\sin=0$.`,
            },
            {
              type: "table",
              headers: ["Angle", "Point", r`$\cos$`, r`$\sin$`],
              rows: [
                [r`$0^\circ$ ($0$)`, "$(1,0)$", "1", "0"],
                [r`$90^\circ$ ($\dfrac{\pi}{2}$)`, "$(0,1)$", "0", "1"],
                [r`$180^\circ$ ($\pi$)`, "$(-1,0)$", "-1", "0"],
                [r`$270^\circ$ ($\dfrac{3\pi}{2}$)`, "$(0,-1)$", "0", "-1"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "beyond-one-turn",
      title: "Angles past one turn and negative angles",
      blocks: [
        {
          type: "text",
          text: r`An angle can be bigger than a full turn or negative. Turning a full turn lands on the same spot, so you can add or subtract full turns until the angle is between $0^\circ$ and $360^\circ$.`,
        },
        {
          type: "term",
          term: "Coterminal angles",
          meaning: r`Angles that have the same terminal side. They differ by whole turns, so they have the same sine and cosine, and the same tangent wherever tangent is defined.`,
          example: r`$30^\circ$ and $390^\circ$ are coterminal because $30^\circ+360^\circ=390^\circ$.`,
        },
        {
          type: "equation",
          name: "Coterminal angles",
          latex: r`\theta\pm360^\circ k\qquad\text{or}\qquad\theta\pm2\pi k`,
          inWords: r`Add or subtract any whole number of full turns: 360 degrees in degrees, or two pi in radians.`,
          symbols: [
            { symbol: r`\theta`, meaning: r`the starting angle.` },
            { symbol: r`\pm`, meaning: r`"plus or minus": you may add or subtract.` },
            { symbol: "k", meaning: r`a whole number of turns: $\ldots,-2,-1,0,1,2,\ldots$` },
            { symbol: r`360^\circ,\ 2\pi`, meaning: r`one full turn. Use $360^\circ$ with degrees and $2\pi$ with radians. Do not mix the two.` },
          ],
          use: r`Use it to turn a large or negative angle into one between $0$ and $360^\circ$ (or $0$ and $2\pi$) so you can use the table. For a negative angle, add full turns. For a large angle, subtract them.`,
          example: r`$765^\circ-2\cdot360^\circ=765^\circ-720^\circ=45^\circ$. So $\sin765^\circ=\sin45^\circ=\dfrac{\sqrt2}{2}$.`,
          formulaId: "u7.coterminal",
        },
        {
          type: "callout",
          tone: "warning",
          text: r`For a negative angle you add turns, you do not subtract more. $-50^\circ+360^\circ=310^\circ$. A negative angle turns clockwise, so $-45^\circ$ ends in Quadrant IV at the same spot as $315^\circ$.`,
        },
      ],
    },
    {
      id: "tangent-reciprocals",
      title: "Tangent and the reciprocal functions",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade's circle shows only sine and cosine. The state course standards also use **tangent** and three **reciprocal** functions. A **reciprocal** of a number is $1$ divided by it. The reciprocal of $5$ is $\dfrac15$ and the reciprocal of $\dfrac12$ is $2$.`,
        },
        {
          type: "equation",
          name: "Tangent as a quotient (division)",
          latex: r`\tan\theta=\frac{\sin\theta}{\cos\theta}=\frac{y}{x}`,
          inWords: r`Tangent of theta equals sine of theta divided by cosine of theta, which is y over x.`,
          symbols: [
            { symbol: r`\tan\theta`, meaning: r`"tangent of theta": the slope of the terminal side (rise $y$ over run $x$).` },
            { symbol: r`\sin\theta`, meaning: r`the y-coordinate on the unit circle.` },
            { symbol: r`\cos\theta`, meaning: r`the x-coordinate on the unit circle.` },
            { symbol: r`\dfrac{y}{x}`, meaning: r`the second coordinate divided by the first.` },
          ],
          use: r`Use it when you know the point. It needs $\cos\theta\ne0$. At $90^\circ$ and $270^\circ$ ($\dfrac{\pi}{2}$ and $\dfrac{3\pi}{2}$) the x-coordinate is $0$, you would divide by zero, and tangent **does not exist**. Tangent is $0$ where $\sin\theta=0$.`,
          example: r`$\tan\dfrac{2\pi}{3}$: the point is $\left(-\dfrac12,\dfrac{\sqrt3}{2}\right)$, so $\tan=\dfrac{\sqrt3/2}{-1/2}=\dfrac{\sqrt3}{2}\cdot\dfrac{-2}{1}=-\sqrt3$. (Dividing by a fraction is multiplying by its flip.)`,
          formulaId: "u7.tangent-quotient",
        },
        {
          type: "equation",
          name: "Reciprocal functions",
          latex: r`\csc\theta=\frac{1}{\sin\theta},\quad \sec\theta=\frac{1}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta}=\frac{1}{\tan\theta}`,
          inWords: r`Cosecant is one over sine. Secant is one over cosine. Cotangent is cosine over sine, which is one over tangent.`,
          symbols: [
            { symbol: r`\csc\theta`, meaning: r`cosecant of theta: the reciprocal of sine.` },
            { symbol: r`\sec\theta`, meaning: r`secant of theta: the reciprocal of cosine.` },
            { symbol: r`\cot\theta`, meaning: r`cotangent of theta: the reciprocal of tangent.` },
          ],
          use: r`Find the sine, cosine or tangent first, then flip it. Each fails to exist wherever its denominator is $0$: $\csc$ and $\cot$ where $\sin\theta=0$, and $\sec$ where $\cos\theta=0$. The names do not pair as you might guess: secant goes with cosine and cosecant goes with sine.`,
          example: r`$\sec\dfrac{\pi}{3}=\dfrac{1}{\cos(\pi/3)}=\dfrac{1}{1/2}=2$.`,
          formulaId: "u7.reciprocal-trig",
        },
        {
          type: "try",
          prompt: r`Find $\tan135^\circ$ and $\csc\dfrac{\pi}{4}$.`,
          hint: r`$135^\circ$ is $\left(-\dfrac{\sqrt2}{2},\dfrac{\sqrt2}{2}\right)$. For cosecant, find the sine and flip it.`,
          answer: r`$\tan135^\circ=\dfrac{\sqrt2/2}{-\sqrt2/2}=-1$. $\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$, so $\csc\dfrac{\pi}{4}=\dfrac{2}{\sqrt2}=\dfrac{2\sqrt2}{2}=\sqrt2$.`,
        },
      ],
    },
    {
      id: "point-not-on-circle",
      title: "A point that is not on the unit circle",
      blocks: [
        {
          type: "text",
          text: r`Sometimes the terminal side goes through a point such as $(-5,-12)$ that is not $1$ from the origin. You can shrink that point down onto the unit circle by dividing both coordinates by its distance from the origin. That distance comes from the Pythagorean theorem, using a right triangle with legs $x$ and $y$ and the distance $r$ as the longest side.`,
        },
        {
          type: "equation",
          name: "Trig ratios from a point",
          latex: r`r=\sqrt{x^2+y^2},\quad \sin\theta=\frac{y}{r},\quad \cos\theta=\frac{x}{r},\quad \tan\theta=\frac{y}{x}`,
          inWords: r`The distance r is the square root of x squared plus y squared. Sine is y over r, cosine is x over r, and tangent is y over x.`,
          symbols: [
            { symbol: r`(x,\,y)`, meaning: r`any point on the terminal side except the origin.` },
            { symbol: "r", meaning: r`the distance from the origin to $(x,y)$. It is always positive.` },
            { symbol: r`\sqrt{\ \ }`, meaning: r`the positive square root.` },
            { symbol: r`x^2,\ y^2`, meaning: r`each coordinate multiplied by itself. This is never negative, even if the coordinate is negative.` },
          ],
          use: r`Use it when the point is not on the unit circle. Keep the signs of $x$ and $y$. The signs come from the coordinates, because $r$ is positive.`,
          example: r`For $(3,4)$: $r=\sqrt{9+16}=\sqrt{25}=5$. $\sin\theta=\dfrac45$, $\cos\theta=\dfrac35$, $\tan\theta=\dfrac43$.`,
          formulaId: "u7.trig-from-point",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Read the point",
          problem: r`The terminal side of an angle meets the unit circle at $\left(-\dfrac12,\ \dfrac{\sqrt3}{2}\right)$. Find $\cos\theta$, $\sin\theta$ and $\theta$ for $0^\circ\le\theta<360^\circ$.`,
          steps: [
            { text: r`The point is $(\cos\theta,\sin\theta)$, so the x-coordinate is the cosine.`, math: r`\cos\theta=-\frac12` },
            { text: r`The y-coordinate is the sine.`, math: r`\sin\theta=\frac{\sqrt3}{2}` },
            { text: r`The point has negative $x$ and positive $y$, so it is in Quadrant II. The sizes $\dfrac12$ and $\dfrac{\sqrt3}{2}$ match the $60^\circ$ row (cosine $\dfrac12$, sine $\dfrac{\sqrt3}{2}$), so the reference angle is $60^\circ$.`, math: r`\alpha=60^\circ` },
            { text: r`In Quadrant II the reference angle is $180^\circ-\theta$, so $\theta=180^\circ-\alpha$.`, math: r`\theta=180^\circ-60^\circ=120^\circ=\frac{2\pi}{3}` },
          ],
          answer: r`$\cos\theta=-\dfrac12$, $\sin\theta=\dfrac{\sqrt3}{2}$, $\theta=120^\circ=\dfrac{2\pi}{3}$.`,
        },
        {
          type: "example",
          title: "Exact values in radians",
          problem: r`Find the exact values of $\sin\dfrac{5\pi}{4}$ and $\cos\dfrac{11\pi}{6}$.`,
          steps: [
            { text: r`Place $\dfrac{5\pi}{4}$. Convert to degrees by replacing $\pi$ with $180^\circ$: $\dfrac{5\cdot180}{4}=225^\circ$. That is between $180^\circ$ and $270^\circ$, so Quadrant III.`, math: r`\frac{5\pi}{4}=225^\circ` },
            { text: r`In Quadrant III the reference angle is the angle minus $\pi$. Use a common denominator of $4$ to subtract.`, math: r`\alpha=\frac{5\pi}{4}-\frac{4\pi}{4}=\frac{\pi}{4}` },
            { text: r`$\sin\dfrac{\pi}{4}=\dfrac{\sqrt2}{2}$. Sine is the y-coordinate and it is negative in Quadrant III, so attach a minus sign.`, math: r`\sin\frac{5\pi}{4}=-\frac{\sqrt2}{2}` },
            { text: r`Now $\dfrac{11\pi}{6}=\dfrac{11\cdot180}{6}=330^\circ$, in Quadrant IV. The reference angle is $2\pi$ minus the angle. Write $2\pi=\dfrac{12\pi}{6}$.`, math: r`\alpha=\frac{12\pi}{6}-\frac{11\pi}{6}=\frac{\pi}{6}` },
            { text: r`$\cos\dfrac{\pi}{6}=\dfrac{\sqrt3}{2}$. Cosine is the x-coordinate and it is positive in Quadrant IV, so no sign change.`, math: r`\cos\frac{11\pi}{6}=\frac{\sqrt3}{2}` },
          ],
          answer: r`$\sin\dfrac{5\pi}{4}=-\dfrac{\sqrt2}{2}$ and $\cos\dfrac{11\pi}{6}=\dfrac{\sqrt3}{2}$.`,
        },
        {
          type: "example",
          title: "Combine two values",
          problem: r`Evaluate $\cos135^\circ\cdot\sin225^\circ$ and $\sin\dfrac{7\pi}{6}+\cos\dfrac{2\pi}{3}$.`,
          steps: [
            { text: r`$135^\circ$ is in Quadrant II with reference angle $180^\circ-135^\circ=45^\circ$. Cosine is the x-coordinate, negative in Quadrant II.`, math: r`\cos135^\circ=-\frac{\sqrt2}{2}` },
            { text: r`$225^\circ$ is in Quadrant III with reference angle $225^\circ-180^\circ=45^\circ$. Sine is negative there.`, math: r`\sin225^\circ=-\frac{\sqrt2}{2}` },
            { text: r`Multiply. Multiply the tops ($\sqrt2\cdot\sqrt2=2$) and the bottoms ($2\cdot2=4$). A negative times a negative is positive.`, math: r`\left(-\frac{\sqrt2}{2}\right)\left(-\frac{\sqrt2}{2}\right)=\frac{2}{4}=\frac12` },
            { text: r`$\dfrac{7\pi}{6}=210^\circ$ is in Quadrant III with reference angle $\dfrac{\pi}{6}$, so sine is $-\dfrac12$. $\dfrac{2\pi}{3}=120^\circ$ is in Quadrant II with reference angle $\dfrac{\pi}{3}$, so cosine is $-\dfrac12$.`, math: r`\sin\frac{7\pi}{6}=-\frac12,\qquad\cos\frac{2\pi}{3}=-\frac12` },
            { text: r`Add them. The denominators already match.`, math: r`-\frac12+\left(-\frac12\right)=-\frac22=-1` },
          ],
          answer: r`$\cos135^\circ\cdot\sin225^\circ=\dfrac12$ and $\sin\dfrac{7\pi}{6}+\cos\dfrac{2\pi}{3}=-1$.`,
        },
        {
          type: "example",
          title: "Work backward from a value",
          problem: r`Find all angles $\theta$ with $0\le\theta<2\pi$ such that $\sin\theta=-\dfrac{\sqrt3}{2}$.`,
          steps: [
            { text: r`Ignore the minus sign for a moment. The first-quadrant angle whose sine is $\dfrac{\sqrt3}{2}$ is the reference angle.`, math: r`\alpha=\frac{\pi}{3}` },
            { text: r`Sine is the y-coordinate. It is negative below the x-axis, in Quadrants III and IV, so there are two answers.`, math: r`\text{Quadrants III and IV}` },
            { text: r`Quadrant III: go past a half turn by the reference angle, so add $\alpha$ to $\pi$. Use a common denominator of $3$.`, math: r`\theta=\frac{3\pi}{3}+\frac{\pi}{3}=\frac{4\pi}{3}` },
            { text: r`Quadrant IV: stop short of a full turn by the reference angle, so subtract $\alpha$ from $2\pi$.`, math: r`\theta=\frac{6\pi}{3}-\frac{\pi}{3}=\frac{5\pi}{3}` },
            { text: r`Check with the table: both points have a y-coordinate of $-\dfrac{\sqrt3}{2}$.`, math: r`\left(-\tfrac12,-\tfrac{\sqrt3}{2}\right)\ \text{and}\ \left(\tfrac12,-\tfrac{\sqrt3}{2}\right)` },
          ],
          answer: r`$\theta=\dfrac{4\pi}{3}$ or $\theta=\dfrac{5\pi}{3}$.`,
        },
        {
          type: "example",
          title: "A large angle",
          problem: r`Find the exact value of $\cos\dfrac{13\pi}{6}$ and of $\sin(-750^\circ)$.`,
          steps: [
            { text: r`$\dfrac{13\pi}{6}$ is more than one turn ($2\pi=\dfrac{12\pi}{6}$). Subtract one full turn to find a coterminal angle.`, math: r`\frac{13\pi}{6}-\frac{12\pi}{6}=\frac{\pi}{6}` },
            { text: r`Coterminal angles have the same cosine, so use $\dfrac{\pi}{6}$.`, math: r`\cos\frac{13\pi}{6}=\cos\frac{\pi}{6}=\frac{\sqrt3}{2}` },
            { text: r`$-750^\circ$ is negative, so add full turns until it is between $0^\circ$ and $360^\circ$. Adding $360^\circ$ twice gives $720^\circ$.`, math: r`-750^\circ+720^\circ=-30^\circ` },
            { text: r`$-30^\circ$ is still negative, so add one more turn.`, math: r`-30^\circ+360^\circ=330^\circ` },
            { text: r`$330^\circ$ is in Quadrant IV with reference angle $360^\circ-330^\circ=30^\circ$. Sine (y) is negative in Quadrant IV, and $\sin30^\circ=\dfrac12$.`, math: r`\sin(-750^\circ)=\sin330^\circ=-\frac12` },
          ],
          answer: r`$\cos\dfrac{13\pi}{6}=\dfrac{\sqrt3}{2}$ and $\sin(-750^\circ)=-\dfrac12$.`,
        },
        {
          type: "example",
          title: "A point that is not on the unit circle",
          problem: r`The terminal side of $\theta$ passes through $(-5,-12)$. Find $\sin\theta$, $\cos\theta$ and $\tan\theta$, and check your work.`,
          steps: [
            { text: r`The point is not on the unit circle, so first find its distance $r$ from the origin. Square each coordinate (a negative squared is positive), add, and take the square root.`, math: r`r=\sqrt{(-5)^2+(-12)^2}=\sqrt{25+144}=\sqrt{169}=13` },
            { text: r`Dividing each coordinate by $r$ moves the point onto the unit circle, so $\cos\theta=\dfrac xr$ and $\sin\theta=\dfrac yr$. Keep the minus signs from the coordinates.`, math: r`\cos\theta=-\frac{5}{13},\qquad\sin\theta=-\frac{12}{13}` },
            { text: r`Tangent is $\dfrac yx$. Both coordinates are negative, so the quotient is positive.`, math: r`\tan\theta=\frac{-12}{-5}=\frac{12}{5}` },
            { text: r`Check with the Pythagorean identity. Square each value and add.`, math: r`\frac{144}{169}+\frac{25}{169}=\frac{169}{169}=1\ \checkmark` },
          ],
          answer: r`$\sin\theta=-\dfrac{12}{13}$, $\cos\theta=-\dfrac{5}{13}$, $\tan\theta=\dfrac{12}{5}$. The angle is in Quadrant III.`,
        },
        {
          type: "example",
          title: "Find the other function from one",
          problem: r`$\sin\theta=\dfrac{5}{13}$ and $\theta$ is in Quadrant II. Find $\cos\theta$ and $\tan\theta$.`,
          steps: [
            { text: r`Use the Pythagorean identity and solve for $\cos^2\theta$ by subtracting $\sin^2\theta$ from both sides.`, math: r`\cos^2\theta=1-\sin^2\theta=1-\frac{25}{169}` },
            { text: r`Write $1$ as $\dfrac{169}{169}$ so the fractions have the same denominator, then subtract.`, math: r`\cos^2\theta=\frac{169-25}{169}=\frac{144}{169}` },
            { text: r`Take the square root of both sides. A square root gives two answers, $+$ and $-$.`, math: r`\cos\theta=\pm\frac{12}{13}` },
            { text: r`In Quadrant II the x-coordinate is negative, so choose the minus.`, math: r`\cos\theta=-\frac{12}{13}` },
            { text: r`Tangent is sine divided by cosine. Dividing by a fraction means multiplying by its flip, and the $13$s cancel.`, math: r`\tan\theta=\frac{5/13}{-12/13}=-\frac{5}{12}` },
          ],
          answer: r`$\cos\theta=-\dfrac{12}{13}$ and $\tan\theta=-\dfrac{5}{12}$.`,
        },
        {
          type: "try",
          prompt: r`Find the exact value of $\cos\dfrac{5\pi}{3}$ and $\sin\dfrac{5\pi}{3}$.`,
          hint: r`$\dfrac{5\pi}{3}=300^\circ$. Which quadrant? What is the reference angle?`,
          answer: r`$300^\circ$ is in Quadrant IV. The reference angle is $2\pi-\dfrac{5\pi}{3}=\dfrac{\pi}{3}$. The point is $\left(\dfrac12,-\dfrac{\sqrt3}{2}\right)$, so $\cos\dfrac{5\pi}{3}=\dfrac12$ and $\sin\dfrac{5\pi}{3}=-\dfrac{\sqrt3}{2}$.`,
        },
        {
          type: "try",
          prompt: r`$\cos\theta=-\dfrac{3}{5}$ and $\theta$ is in Quadrant III. Find $\sin\theta$.`,
          hint: r`$\sin^2\theta=1-\cos^2\theta$. Sine is the y-coordinate, negative in Quadrant III.`,
          answer: r`$\sin^2\theta=1-\dfrac{9}{25}=\dfrac{16}{25}$, so $\sin\theta=\pm\dfrac45$. Quadrant III has negative $y$, so $\sin\theta=-\dfrac45$.`,
        },
        {
          type: "try",
          prompt: r`Find all $\theta$ with $0^\circ\le\theta<360^\circ$ and $\cos\theta=-\dfrac{\sqrt2}{2}$.`,
          hint: r`The reference angle has cosine $\dfrac{\sqrt2}{2}$. Cosine is negative on the left side, Quadrants II and III.`,
          answer: r`The reference angle is $45^\circ$. Quadrant II: $180^\circ-45^\circ=135^\circ$. Quadrant III: $180^\circ+45^\circ=225^\circ$. So $\theta=135^\circ$ or $225^\circ$.`,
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
            [r`Saying sine is the x-coordinate`, r`The unit circle is $(x,y)=(\cos\theta,\sin\theta)$. Cosine is horizontal.`, r`Cosine comes first, like x. At $90^\circ$ the point is straight up, so $\sin=1$ and $\cos=0$.`],
            [r`Writing $\sin\dfrac{7\pi}{6}=+\dfrac12$`, r`The reference angle gives the size only. The quadrant decides the sign.`, r`Ask: left or right of the y-axis (cosine sign)? Above or below the x-axis (sine sign)?`],
            [r`Giving $\sin60^\circ=\dfrac12$`, r`$30^\circ$ is close to the x-axis so the point is low (small sine). At $60^\circ$ it is high.`, r`Sine grows: $\dfrac12<\dfrac{\sqrt2}{2}<\dfrac{\sqrt3}{2}$ for $30^\circ,45^\circ,60^\circ$.`],
            [r`Reading $\cos270^\circ$ as $1$ or $-1$`, r`At $270^\circ$ the point is $(0,-1)$. The x-coordinate is $0$.`, r`Sketch the point on the axis and read the coordinate you need.`],
            [r`Measuring the reference angle to the y-axis`, r`The reference angle for $150^\circ$ is $30^\circ$ (to the x-axis), not $60^\circ$.`, r`Always measure to the nearest side of the x-axis.`],
            [r`Mixing up radian fractions: $\dfrac{5\pi}{6}$ and $\dfrac{5\pi}{3}$`, r`Sixths are multiples of $30^\circ$, thirds are multiples of $60^\circ$. $\dfrac{5\pi}{6}=150^\circ$ but $\dfrac{5\pi}{3}=300^\circ$.`, r`Convert to degrees as a check.`],
            [r`Writing $\sin^2\theta+\cos^2\theta=1$ as $\sin\theta+\cos\theta=1$`, r`At $45^\circ$: $\dfrac{\sqrt2}{2}+\dfrac{\sqrt2}{2}=\sqrt2\ne1$.`, r`Keep the squares.`],
            [r`Saying $\tan90^\circ=0$`, r`The x-coordinate is $0$, so $\tan=\dfrac10$ cannot be found.`, r`Write "does not exist".`],
            [r`Using the calculator in the wrong mode`, r`$\cos(30)$ means $30^\circ$ or $30$ radians depending on the mode.`, r`Match the mode to the unit.`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`When you use the Pythagorean identity you get a $\pm$ answer. Always use the quadrant to pick one sign. Writing both signs, or only the positive one, loses the mark.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC (end-of-course exam)",
      blocks: [
        {
          type: "list",
          items: [
            r`**Read the point:** given a point on the circle, name $\cos\theta$, $\sin\theta$ and sometimes the angle in degrees or radians.`,
            r`**Exact values:** evaluate $\sin$ and $\cos$ of special angles, mixed between degrees and radians. Answers are exact, never decimals.`,
            r`**Combine values:** add, subtract or multiply two exact values. Keep the signs and common denominators.`,
            r`**Work backward:** given a value such as $-\dfrac12$, find the angle or angles, often two of them in $[0,2\pi)$.`,
            r`**Convert units:** change degrees to radians and back.`,
            r`**Point or ratio problems:** find all six trig values from a point, or from a ratio and a quadrant, using $r=\sqrt{x^2+y^2}$ or the identity.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Before you answer, sketch a quick circle. Mark the quadrant and ask whether your answer should be positive or negative. This single check catches most sign mistakes.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      [r`Unit circle`, r`Radius $1$, center $(0,0)$, $x^2+y^2=1$`, r`Turn counterclockwise from the positive x-axis to find the point for an angle.`],
      [r`Sine and cosine`, r`$(x,y)=(\cos\theta,\sin\theta)$`, r`Cosine is the x-coordinate and sine is the y-coordinate. Both are between $-1$ and $1$.`],
      [r`Pythagorean identity`, r`$\sin^2\theta+\cos^2\theta=1$`, r`Find one function from the other, then use the quadrant to choose the sign.`],
      [r`Degrees and radians`, r`$\text{rad}=\text{deg}\cdot\dfrac{\pi}{180}$, $\text{deg}=\text{rad}\cdot\dfrac{180}{\pi}$`, r`$180^\circ=\pi$. Replace $\pi$ with $180^\circ$ to check an angle.`],
      [r`First-quadrant values`, r`$30^\circ:\left(\dfrac{\sqrt3}{2},\dfrac12\right)$, $45^\circ:\left(\dfrac{\sqrt2}{2},\dfrac{\sqrt2}{2}\right)$, $60^\circ:\left(\dfrac12,\dfrac{\sqrt3}{2}\right)$`, r`Sine goes $0,\dfrac12,\dfrac{\sqrt2}{2},\dfrac{\sqrt3}{2},1$. Cosine goes the other way.`],
      [r`Reference angle`, r`QII: $\pi-\theta$. QIII: $\theta-\pi$. QIV: $2\pi-\theta$.`, r`Acute angle to the x-axis. It gives the size. The quadrant gives the sign.`],
      [r`Quadrant signs`, r`I: all $+$. II: sine $+$. III: tangent $+$. IV: cosine $+$.`, r`Cosine follows x (left or right). Sine follows y (up or down).`],
      [r`Axis angles`, r`$0^\circ:(1,0)$, $90^\circ:(0,1)$, $180^\circ:(-1,0)$, $270^\circ:(0,-1)$`, r`Ask which coordinate is $0$.`],
      [r`Coterminal angles`, r`$\theta\pm360^\circ k$ or $\theta\pm2\pi k$`, r`Add or subtract full turns to get an angle between $0$ and one turn.`],
      [r`Tangent and reciprocals`, r`$\tan\theta=\dfrac{\sin\theta}{\cos\theta}$, $\csc=\dfrac1{\sin}$, $\sec=\dfrac1{\cos}$, $\cot=\dfrac1{\tan}$`, r`Tangent does not exist at $90^\circ$ and $270^\circ$.`],
      [r`Point not on the circle`, r`$r=\sqrt{x^2+y^2}$, $\sin\theta=\dfrac yr$, $\cos\theta=\dfrac xr$`, r`Find $r$ first. Keep the signs of $x$ and $y$.`],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u7.unit-circle-values.exact",
    "u7.unit-circle-values.read-point",
    "u7.unit-circle-values.combine",
    "u7.unit-circle-values.solve-angle",
    "u7.trig-from-point.from-point",
    "u7.trig-from-point.from-ratio",
    "u7.deg-rad.convert",
    "u7.deg-rad.match",
    "u7.reference-angles.find",
    "u7.quadrant-signs.which-quadrant",
    "u7.quadrant-signs.select-signs",
    "u7.coterminal.principal",
    "u7.pythagorean-identity.find-other",
    "u7.pythagorean-identity.true-statements",
  ],
};
