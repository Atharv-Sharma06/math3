import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u1-d2-quadratic-review",
  unitId: "u1",
  title: "Quadratic Review",
  subtitle: "The U-shaped curve, its three equation forms, and four ways to solve for where it crosses zero.",
  bigIdea: r`A **quadratic** is an expression with an $x^2$ in it, and its graph is a U-shaped curve called a **parabola**. The same curve can be written in three forms, and each form shows a different feature for free: the turning point, the zeros, or the height at $x=0$. You use quadratics to model things that rise and fall, such as a rocket, and you solve them to find where the curve crosses the $x$-axis.`,
  before: ["f-variables-expressions", "f-solving-equations", "f-polynomials", "f-exponents-roots", "f-functions", "f-coordinate-plane"],
  videos: [
    {
      youtubeId: "qsA3e5lGwKo",
      title: "How To Find The Vertex of a Parabola - Standard Form, Factored & Vertex Form",
      seconds: 1083,
      why: r`Finding the vertex of a parabola when it is written in standard, factored and vertex form. Watch it with **Reading the features** and **The three forms, one at a time**.`,
    },
    {
      youtubeId: "WOb25i8FBBw",
      title: "How To Solve Quadratic Equations By Completing The Square",
      seconds: 787,
      why: r`Solving quadratic equations by completing the square. It goes with **Method 3: completing the square**.`,
    },
    {
      youtubeId: "qwpxeaz2GBI",
      title: "Solving Quadratic Equations Using The Quadratic Formula & By Factoring - Algebra 2",
      seconds: 671,
      why: r`Solving quadratic equations with the quadratic formula and by factoring. It goes with **Method 1: factoring** and **Method 4: the quadratic formula**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a quadratic is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Throw a ball into the air. It rises, slows down, stops for an instant at the top, then falls. If you plot its height against the time, you get a smooth arch. That arch is the shape of a quadratic. Rockets, jumps, bridge cables and the best price to charge for a product all follow this shape.`,
        },
        {
          type: "term",
          term: "Variable",
          meaning: r`A letter, such as $x$, that stands for a number that can change.`,
          example: r`In $y=x+1$, if $x=4$ then $y=5$.`,
        },
        {
          type: "term",
          term: "Exponent (power)",
          meaning: r`A small raised number that says how many times to multiply a number by itself. $x^2$ means $x\cdot x$ and is read "x squared".`,
          example: r`$5^2=5\cdot5=25$.`,
        },
        {
          type: "term",
          term: "Quadratic",
          meaning: r`An expression or function whose highest power of $x$ is $x^2$. The word comes from "quad", meaning square.`,
          example: r`$y=x^2-4x+3$ is quadratic. $y=2x+3$ is not, because it has no $x^2$.`,
        },
        {
          type: "term",
          term: "Parabola",
          meaning: r`The U-shaped curve you get when you graph a quadratic. It opens up like a bowl or opens down like an arch.`,
        },
        {
          type: "list",
          items: [
            r`This day reviews quadratics from Math 1 and 2. You need it for everything later in the unit, such as systems with a parabola and transformations.`,
            r`You will do four jobs: **read** features from an equation, **convert** between forms, **write** an equation from information, and **solve** an equation.`,
          ],
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: r`Every feature below is a part of the parabola. Learn the words first, because the rest of the notes use them.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: r`The number multiplied by a variable. In $3x^2-12x-36$, the coefficients are $3$ and $-12$. The $-36$ on its own is the **constant term**: it has no variable.`,
        },
        {
          type: "term",
          term: "Vertex",
          meaning: r`The turning point of the parabola. It is the lowest point (a **minimum**) if the parabola opens up, and the highest point (a **maximum**) if it opens down.`,
          example: r`The ball at the top of its arch is at the vertex.`,
        },
        {
          type: "term",
          term: "Axis of symmetry",
          meaning: r`The vertical line through the vertex. A parabola is a mirror image of itself across this line. The line is written $x=h$, where $h$ is the $x$-coordinate of the vertex.`,
        },
        {
          type: "term",
          term: "Mirror points",
          meaning: r`Two points on the parabola at the same height, one on each side of the axis of symmetry and the same distance from it.`,
        },
        {
          type: "term",
          term: "$x$-intercept (zero, root)",
          meaning: r`A point where the graph crosses the $x$-axis, so $y=0$. Its $x$-value is called a **zero** or **root** of the function, and a **solution** of the equation $y=0$.`,
          example: r`The point $(1,0)$ is an $x$-intercept, and $1$ is a zero.`,
        },
        {
          type: "term",
          term: "$y$-intercept",
          meaning: r`The point where the graph crosses the $y$-axis, so $x=0$.`,
        },
        {
          type: "term",
          term: "Domain and range",
          meaning: r`The **domain** is every $x$-value the function can take. The **range** is every $y$-value it can produce. They are written in interval notation, where a square bracket includes the end value and a round bracket does not.`,
          example: r`$[2,\infty)$ means every number from 2 upward, including 2. The symbol $\infty$ means "without end", so it always gets a round bracket.`,
        },
        {
          type: "table",
          headers: ["Feature", "What it is", "How to find it"],
          rows: [
            ["Vertex", r`The turning point $(h,k)$`, r`Read it from vertex form, or $h=-\frac{b}{2a}$ then $k=f(h)$`],
            ["Axis of symmetry", r`The line $x=h$`, r`Same $h$ as the vertex`],
            ["$x$-intercepts", r`Points $(p,0)$ and $(q,0)$`, r`Set $y=0$ and solve (there may be none)`],
            ["$y$-intercept", r`The point $(0,c)$`, r`Set $x=0$`],
            ["Opens", "Up or down", r`Up if $a>0$, down if $a<0$`],
            ["Domain", r`All real numbers $(-\infty,\infty)$`, "Always, for a parabola"],
            ["Range", r`$[k,\infty)$ if up, $(-\infty,k]$ if down`, r`Use the $y$-value of the vertex`],
          ],
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: one parabola, every feature",
      blocks: [
        {
          type: "text",
          text: r`Look at the picture before the rules. This is $f(x)=-2(x-3)^2+8$. The vertex is the top point, so the parabola opens down. The two points on the $x$-axis are mirror points: each is 2 units from the dashed axis of symmetry.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 7],
              y: [-12, 10],
              curves: [{ kind: "fn", expr: "-2*(x-3)^2+8", tone: "accent" }],
              vlines: [{ x: 3, tone: "muted", label: "x = 3" }],
              points: [
                { x: 3, y: 8, label: "vertex (3, 8)", tone: "success" },
                { x: 1, y: 0, label: "(1, 0)" },
                { x: 5, y: 0, label: "(5, 0)" },
                { x: 0, y: -10, label: "(0, -10)" },
              ],
              caption: "The points (1, 0) and (5, 0) are mirror images across x = 3.",
            },
            caption: r`$f(x)=-2(x-3)^2+8$. Vertex $(3,8)$, axis $x=3$, $x$-intercepts $(1,0)$ and $(5,0)$, $y$-intercept $(0,-10)$.`,
          },
        },
        {
          type: "list",
          items: [
            r`The **vertex** $(3,8)$ is on the axis of symmetry $x=3$.`,
            r`The **$x$-intercepts** are $1$ and $5$. The axis sits at $x=3$, exactly halfway between them: $\frac{1+5}{2}=3$.`,
            r`Because the curve is a mirror image, you only need one side. Find a point, then reflect it across the axis to get its twin.`,
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why is the vertex halfway between the $x$-intercepts? The two intercepts are mirror points at the same height, $y=0$. Mirror points are the same distance from the axis, so the axis is exactly halfway between them, and the vertex is on the axis.`,
        },
        {
          type: "text",
          text: r`**Opening direction.** Parabolas fall into two types. The number $a$ (explained next) decides which one.`,
        },
        {
          type: "table",
          headers: ["Feature", r`$a>0$`, r`$a<0$`],
          rows: [
            ["Opens", "Up (a bowl)", "Down (an arch)"],
            ["Vertex is a", "Minimum (lowest point)", "Maximum (highest point)"],
            ["Range", r`$[k,\infty)$`, r`$(-\infty,k]$`],
          ],
          caption: r`Here $k$ is the $y$-value of the vertex.`,
        },
      ],
    },
    {
      id: "three-forms",
      title: "The three forms, one at a time",
      blocks: [
        {
          type: "text",
          text: r`One parabola can be written three ways. They all describe the same curve. You pick the form that gives you what you want to know.`,
        },
      ],
      subsections: [
        {
          id: "vertex-form",
          title: "Vertex form: shows the vertex",
          blocks: [
            {
              type: "equation",
              name: "Vertex form",
              latex: r`y=a(x-h)^2+k`,
              inWords: r`y equals a times the quantity x minus h, squared, plus k.`,
              symbols: [
                { symbol: "x", meaning: r`the input. You choose it. It goes along the horizontal axis.` },
                { symbol: "y", meaning: r`the output. It goes along the vertical axis. Many books write $f(x)$ instead, which is read "f of x" and means the same thing.` },
                { symbol: "a", meaning: r`the number out front. Its sign sets the opening direction ($a>0$ up, $a<0$ down). A bigger $|a|$ makes the parabola narrower. It cannot be $0$.` },
                { symbol: "h", meaning: r`the $x$-coordinate of the vertex. The minus sign is part of the form, so $(x+3)$ means $h=-3$.` },
                { symbol: "k", meaning: r`the $y$-coordinate of the vertex. It keeps its sign.` },
                { symbol: "(x-h)^2", meaning: r`the quantity in parentheses is squared, so it is never negative.` },
              ],
              use: r`Use it to read the vertex $(h,k)$ and axis $x=h$ at a glance, or to write an equation from a vertex and one other point. Needs $a\ne0$.`,
              example: r`$y=3(x+4)^2-7$. Write $x+4$ as $x-(-4)$, so $h=-4$ and $k=-7$. The vertex is $(-4,-7)$ and $a=3>0$, so it opens up.`,
              formulaId: "u1.vertex-form",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`The vertex of $y=a(x+3)^2+1$ is $(-3,1)$, not $(3,1)$. The form has $x-h$. To match it, rewrite $x+3$ as $x-(-3)$, then read $h=-3$.`,
            },
          ],
        },
        {
          id: "intercept-form",
          title: "Intercept form: shows the zeros",
          blocks: [
            {
              type: "term",
              term: "Zero-product property",
              meaning: r`If two numbers multiply to 0, at least one of them is 0. So if $A\cdot B=0$, then $A=0$ or $B=0$.`,
              example: r`If $(x-1)(x-5)=0$, then $x-1=0$ or $x-5=0$.`,
            },
            {
              type: "equation",
              name: "Intercept (factored) form",
              latex: r`y=a(x-p)(x-q)`,
              inWords: r`y equals a times the quantity x minus p, times the quantity x minus q.`,
              symbols: [
                { symbol: "a", meaning: r`the same leading number as in the other forms. It sets the opening direction and width. It cannot be $0$.` },
                { symbol: "p", meaning: r`one zero. The $x$-intercept is $(p,0)$. The minus sign is part of the form, so $(x+3)$ means $p=-3$.` },
                { symbol: "q", meaning: r`the other zero. The $x$-intercept is $(q,0)$. The letters $p$ and $q$ are two names for the two zeros.` },
                { symbol: "(x-p)(x-q)", meaning: r`two factors multiplied together. Setting $y=0$ makes one factor zero, by the zero-product property.` },
              ],
              use: r`Use it to read the zeros, to solve $y=0$, or to write an equation from two $x$-intercepts and one other point. Not every parabola has $x$-intercepts, so not every parabola has this form with real $p$ and $q$.`,
              example: r`$y=-2(x+1)(x-3)$. $x+1=x-(-1)$, so the zeros are $-1$ and $3$. The vertex $x$ is $\frac{-1+3}{2}=1$.`,
              formulaId: "u1.intercept-form",
            },
            {
              type: "equation",
              name: "Vertex halfway between the zeros",
              latex: r`h=\frac{p+q}{2}`,
              inWords: r`The vertex x-value is the average of the two zeros.`,
              symbols: [
                { symbol: "h", meaning: r`the $x$-coordinate of the vertex and the axis of symmetry $x=h$.` },
                { symbol: "p,\ q", meaning: r`the two zeros. Adding them and dividing by 2 gives the number halfway between.` },
                { symbol: "2", meaning: r`the number of values being averaged.` },
              ],
              use: r`Use it when you know the two $x$-intercepts. Then put $x=h$ into the equation to get $k$.`,
              example: r`Zeros $-1$ and $3$: $h=\dfrac{-1+3}{2}=\dfrac{2}{2}=1$.`,
            },
          ],
        },
        {
          id: "standard-form",
          title: "Standard form: shows the $y$-intercept",
          blocks: [
            {
              type: "equation",
              name: "Standard form and its vertex",
              latex: r`y=ax^2+bx+c,\qquad h=-\frac{b}{2a},\quad k=f(h)`,
              inWords: r`y equals a x squared plus b x plus c. The vertex x-value is the opposite of b, divided by two a. The vertex y-value is the function evaluated at that x-value.`,
              symbols: [
                { symbol: "a", meaning: r`the coefficient of $x^2$. It cannot be $0$, or the $x^2$ disappears.` },
                { symbol: "b", meaning: r`the coefficient of $x$. Keep its sign when you use it.` },
                { symbol: "c", meaning: r`the constant term. The $y$-intercept is $(0,c)$, because $x=0$ kills the other two terms.` },
                { symbol: "h", meaning: r`the $x$-coordinate of the vertex and the axis $x=h$.` },
                { symbol: "k", meaning: r`the $y$-coordinate of the vertex.` },
                { symbol: "-\\frac{b}{2a}", meaning: r`the opposite of $b$, divided by $2a$. It is the midpoint between the zeros when they exist.` },
                { symbol: "f(h)", meaning: r`function notation, read "f of h". It means: put $h$ in place of $x$ and work out the result.` },
              ],
              use: r`Use $h=-\frac{b}{2a}$ to find the vertex when you are given standard form. Then substitute $h$ back to get $k$.`,
              example: r`$y=2x^2-12x+7$ has $a=2$, $b=-12$. $h=-\dfrac{-12}{2\cdot2}=\dfrac{12}{4}=3$. $k=2(3)^2-12(3)+7=18-36+7=-11$. The vertex is $(3,-11)$.`,
              formulaId: "u1.standard-quadratic",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`The $y$-intercept $(0,c)$ is **not** the vertex. It is only the point on the curve at $x=0$. Find the vertex with $h=-\frac{b}{2a}$.`,
            },
          ],
        },
        {
          id: "compare-forms",
          title: "Side by side",
          blocks: [
            {
              type: "table",
              headers: ["Form", "Equation", "Shows right away", "Best for"],
              rows: [
                ["Vertex", r`$y=a(x-h)^2+k$`, r`Vertex $(h,k)$, axis $x=h$`, "Graphing, max or min, range"],
                ["Intercept (factored)", r`$y=a(x-p)(x-q)$`, r`Zeros $p$ and $q$`, "Solving $y=0$, graphing from zeros"],
                ["Standard", r`$y=ax^2+bx+c$`, r`$y$-intercept $(0,c)$`, "Adding, comparing, the quadratic formula"],
              ],
              caption: r`$a$ is the same number in all three forms.`,
            },
          ],
        },
      ],
    },
    {
      id: "features",
      title: "Reading the features and graphing",
      blocks: [
        {
          type: "text",
          text: r`Your teacher, Mr. Gloade, fills in a feature table for each parabola. Use this order and each answer helps with the next.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Opens:** look at the sign of $a$. Positive is up, negative is down. This also tells you max or min.`,
            r`**Vertex and axis:** read $(h,k)$ from vertex form, or use $h=-\frac{b}{2a}$ and $k=f(h)$. The axis is $x=h$.`,
            r`**$y$-intercept:** put $x=0$ into the equation.`,
            r`**$x$-intercepts:** put $y=0$ and solve (see the four methods below).`,
            r`**Domain and range:** domain is always $(-\infty,\infty)$. Range starts or ends at $k$, depending on the opening.`,
            r`**Graph:** plot the vertex, then a point such as the $y$-intercept, then its **mirror point** across the axis. Draw a smooth curve through them.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`To find a mirror point, measure how far the point is from the axis $x=h$ and go the same distance the other way. The point $(0,-10)$ is 3 units left of $x=3$, so its mirror is 3 units right at $(6,-10)$.`,
        },
        {
          type: "example",
          title: "Every feature from vertex form",
          problem: r`List the features of $f(x)=-2(x-3)^2+8$.`,
          steps: [
            { text: r`Match the equation to $y=a(x-h)^2+k$. Here $a=-2$, $h=3$ and $k=8$. Read the vertex and the axis straight from the form.`, math: r`\text{vertex }(3,8),\qquad\text{axis }x=3` },
            { text: r`The number $a=-2$ is negative, so the parabola opens down and the vertex $8$ is a maximum.`, math: r`a=-2<0\;\Rightarrow\;\text{opens down, maximum }8` },
            { text: r`For the $y$-intercept, put $x=0$. First work inside the parentheses, then square, then multiply, then add.`, math: r`f(0)=-2(0-3)^2+8=-2(9)+8=-18+8=-10` },
            { text: r`For the $x$-intercepts, set $f(x)=0$. Subtract 8 from both sides, then divide both sides by $-2$ to get the square alone.`, math: r`-2(x-3)^2=-8\;\Rightarrow\;(x-3)^2=4` },
            { text: r`Take the square root of both sides. Both $+2$ and $-2$ square to 4, so use $\pm$. Then add 3 to both sides.`, math: r`x-3=\pm2\;\Rightarrow\;x=3\pm2\;\Rightarrow\;x=1\text{ or }5` },
            { text: r`The domain is all real numbers. The range goes from the maximum down.`, math: r`\text{domain }(-\infty,\infty),\qquad\text{range }(-\infty,8]` },
          ],
          answer: r`Vertex $(3,8)$, axis $x=3$, opens down (maximum $8$), $y$-intercept $(0,-10)$, $x$-intercepts $(1,0)$ and $(5,0)$, domain $(-\infty,\infty)$, range $(-\infty,8]$.`,
        },
        {
          type: "try",
          prompt: r`State the vertex, the axis of symmetry, whether it opens up or down, and the range of $y=3(x+4)^2-7$.`,
          hint: r`Rewrite $x+4$ as $x-(-4)$.`,
          answer: r`Vertex $(-4,-7)$, axis $x=-4$. Since $a=3>0$ it opens up, so $-7$ is the minimum and the range is $[-7,\infty)$.`,
        },
        {
          type: "try",
          prompt: r`Find the vertex of $y=x^2+4x-5$ using $h=-\frac{b}{2a}$.`,
          hint: r`Here $a=1$ and $b=4$. Put $h$ back in for $k$.`,
          answer: r`$h=-\dfrac{4}{2\cdot1}=-2$. $k=(-2)^2+4(-2)-5=4-8-5=-9$. The vertex is $(-2,-9)$.`,
        },
      ],
    },
    {
      id: "converting",
      title: "Converting between the forms",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade's conversion chart moves a quadratic around the three forms. Going from a factored form to standard means **multiplying out**. Going back means **factoring** or **completing the square**.`,
        },
        {
          type: "table",
          headers: ["Convert", "Method"],
          rows: [
            ["Intercept to standard", r`Multiply the two factors (FOIL), then multiply every term by $a$.`],
            ["Vertex to standard", r`Expand the square $(x-h)^2$, multiply by $a$, then add $k$.`],
            ["Standard to intercept", r`Take out any common factor, factor the trinomial, put $a$ in front.`],
            ["Standard to vertex", r`Complete the square (next subsection).`],
          ],
        },
        {
          type: "text",
          text: r`**FOIL** is a memory aid for multiplying two sets of parentheses: multiply the **F**irst terms, **O**uter terms, **I**nner terms and **L**ast terms, then add. For example $(x+1)(x-3)=x^2-3x+x-3=x^2-2x-3$.`,
        },
        {
          type: "example",
          title: "Intercept form to standard form",
          problem: r`Write $y=-2(x+1)(x-3)$ in standard form.`,
          steps: [
            { text: r`Multiply the two factors first. FOIL: $x\cdot x$, $x\cdot(-3)$, $1\cdot x$, $1\cdot(-3)$.`, math: r`(x+1)(x-3)=x^2-3x+x-3` },
            { text: r`Combine the like terms $-3x$ and $x$, which both have $x$.`, math: r`=x^2-2x-3` },
            { text: r`Multiply every term by $a=-2$. Multiplying by a negative flips each sign.`, math: r`y=-2(x^2-2x-3)=-2x^2+4x+6` },
            { text: r`Check with a number. At $x=0$, intercept form gives $-2(1)(-3)=6$ and standard form gives $6$.`, math: r`y=-2x^2+4x+6\;\checkmark` },
          ],
          answer: r`$y=-2x^2+4x+6$. The $y$-intercept is $(0,6)$.`,
        },
        {
          type: "try",
          prompt: r`Write $y=2(x-3)^2-11$ in standard form.`,
          hint: r`Expand $(x-3)^2=(x-3)(x-3)$ first, then multiply every term by 2, then subtract 11.`,
          answer: r`$(x-3)^2=x^2-6x+9$. Times 2: $2x^2-12x+18$. Subtract 11: $y=2x^2-12x+7$.`,
        },
        {
          type: "try",
          prompt: r`Write $y=2x^2-8x-10$ in intercept form.`,
          hint: r`Take out the common factor 2. Then find two numbers that multiply to $-5$ and add to $-4$.`,
          answer: r`$y=2(x^2-4x-5)=2(x-5)(x+1)$. The zeros are $5$ and $-1$.`,
        },
      ],
      subsections: [
        {
          id: "completing-square-convert",
          title: "Standard to vertex form: completing the square",
          blocks: [
            {
              type: "term",
              term: "Perfect square trinomial",
              meaning: r`A three-term expression that is a binomial squared, such as $x^2+6x+9=(x+3)^2$. The middle term is twice the product of the two parts, and the last term is the square of the second part.`,
            },
            {
              type: "text",
              text: r`The idea: $x^2+bx$ is missing a number to be a perfect square. **Completing the square** means adding that number. Picture a square of side $x$ and two strips of width $\frac{b}{2}$ along its sides. The missing corner is a small square of area $\left(\frac{b}{2}\right)^2$.`,
            },
            {
              type: "equation",
              name: "Completing the square",
              latex: r`x^2+bx+\left(\frac{b}{2}\right)^2=\left(x+\frac{b}{2}\right)^2`,
              inWords: r`x squared plus b x plus the square of half of b equals the quantity x plus half of b, squared.`,
              symbols: [
                { symbol: "x", meaning: r`the variable.` },
                { symbol: "b", meaning: r`the coefficient of $x$ once $x^2$ has a coefficient of exactly 1. Keep its sign.` },
                { symbol: "\\frac{b}{2}", meaning: r`half of $b$.` },
                { symbol: "\\left(\\frac{b}{2}\\right)^2", meaning: r`half of $b$, squared. This is the number you add to complete the square.` },
              ],
              use: r`Use it to turn standard form into vertex form, or to solve $ax^2+bx+c=0$ when it does not factor. If $a\ne1$, take $a$ out of the $x$-terms first, and remember that what you add inside is multiplied by $a$.`,
              example: r`$x^2+8x$: half of 8 is 4, and $4^2=16$. So $x^2+8x+16=(x+4)^2$. Check: $(x+4)(x+4)=x^2+4x+4x+16$.`,
              formulaId: "u1.completing-square",
            },
            {
              type: "example",
              title: "Standard form to vertex form",
              problem: r`Write $y=2x^2-12x+7$ in vertex form and name the vertex.`,
              steps: [
                { text: r`Subtract the constant 7 from both sides so the $x$ terms are alone. Then factor $a=2$ out of the $x$ terms. Now the inside starts with $x^2$.`, math: r`y-7=2x^2-12x=2(x^2-6x)` },
                { text: r`Half of $-6$ is $-3$, and $(-3)^2=9$. Add 9 inside the parentheses to make a perfect square.`, math: r`x^2-6x+9=(x-3)^2` },
                { text: r`That 9 sits inside parentheses that are multiplied by 2, so you really added $2\cdot9=18$. To keep the equation balanced, add 18 to the other side too.`, math: r`y-7+18=2(x^2-6x+9)` },
                { text: r`Simplify the left side. Rewrite the right side as a square.`, math: r`y+11=2(x-3)^2` },
                { text: r`Subtract 11 from both sides to get $y$ alone.`, math: r`y=2(x-3)^2-11` },
                { text: r`Check with the standard-form vertex: $h=-\frac{-12}{4}=3$ and $f(3)=18-36+7=-11$. It matches $(h,k)=(3,-11)$.`, math: r`\text{vertex }(3,-11)\;\checkmark` },
              ],
              answer: r`$y=2(x-3)^2-11$, vertex $(3,-11)$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`With $a\ne1$, add $a\left(\frac{b}{2}\right)^2$ to the other side, not just $\left(\frac{b}{2}\right)^2$. In the example above that is $18$, not $9$.`,
            },
            {
              type: "try",
              prompt: r`Write $y=x^2+8x+3$ in vertex form.`,
              hint: r`Half of 8 is 4, and $4^2=16$. Add 16 to both sides.`,
              answer: r`$y-3+16=x^2+8x+16$, so $y+13=(x+4)^2$ and $y=(x+4)^2-13$. The vertex is $(-4,-13)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "writing-equations",
      title: "Writing a quadratic from information",
      blocks: [
        {
          type: "text",
          text: r`Pick the form that matches what you are given. In both cases there is one unknown left, $a$. Put in the extra point to find it.`,
        },
        {
          type: "table",
          headers: ["You are given", "Use", "Then"],
          rows: [
            ["Two $x$-intercepts and one other point", r`$y=a(x-p)(x-q)$`, r`Put the point in to solve for $a$.`],
            ["The vertex and one other point", r`$y=a(x-h)^2+k$`, r`Put the point in to solve for $a$.`],
          ],
          caption: "Finally, write the answer in the form the question asks for, and only that form.",
        },
        {
          type: "example",
          title: "From two intercepts and a point",
          problem: r`A parabola has $x$-intercepts $(-3,0)$ and $(1,0)$ and $y$-intercept $(0,-2)$. Write its equation in standard form.`,
          steps: [
            { text: r`Use intercept form with $p=-3$ and $q=1$. Since $x-(-3)=x+3$, the factors are $(x+3)$ and $(x-1)$.`, math: r`y=a(x+3)(x-1)` },
            { text: r`Substitute the extra point $(0,-2)$, which means $x=0$ and $y=-2$.`, math: r`-2=a(0+3)(0-1)=a(3)(-1)=-3a` },
            { text: r`Divide both sides by $-3$ to find $a$.`, math: r`a=\dfrac{-2}{-3}=\dfrac{2}{3}` },
            { text: r`Multiply the factors: $(x+3)(x-1)=x^2-x+3x-3=x^2+2x-3$.`, math: r`y=\dfrac{2}{3}(x^2+2x-3)` },
            { text: r`Multiply every term by $\frac{2}{3}$: $\frac{2}{3}\cdot2=\frac{4}{3}$ and $\frac{2}{3}\cdot(-3)=-2$.`, math: r`y=\dfrac{2}{3}x^2+\dfrac{4}{3}x-2` },
            { text: r`Check: $a=\frac{2}{3}>0$ so it opens up, which fits a $y$-intercept below the axis between the two zeros. At $x=1$: $\frac{2}{3}+\frac{4}{3}-2=0$.`, math: r`y=\dfrac{2}{3}x^2+\dfrac{4}{3}x-2\;\checkmark` },
          ],
          answer: r`$y=\frac{2}{3}x^2+\frac{4}{3}x-2$.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Mr. Gloade's answer key for this graph shows $y=-\frac{2}{3}x^2+\frac{8}{3}x-2$. That is wrong: it opens down, and at $x=-3$ it gives $-16$, not $0$. Trust the worked answer above.`,
        },
        {
          type: "example",
          title: "From a vertex and a point",
          problem: r`A parabola has vertex $(1,4)$ and passes through $(3,0)$. Write its equation in vertex form.`,
          steps: [
            { text: r`The vertex gives $h=1$ and $k=4$. Put them into vertex form.`, math: r`y=a(x-1)^2+4` },
            { text: r`Substitute the point $(3,0)$, meaning $x=3$ and $y=0$.`, math: r`0=a(3-1)^2+4=4a+4` },
            { text: r`Subtract 4 from both sides, then divide by 4.`, math: r`4a=-4\;\Rightarrow\;a=-1` },
            { text: r`Put $a$ back. Check: at $x=3$, $-(2)^2+4=0$. And $a<0$ fits a parabola that goes down to $(3,0)$ from the vertex above it.`, math: r`y=-(x-1)^2+4\;\checkmark` },
          ],
          answer: r`$y=-(x-1)^2+4$. In standard form, $y=-x^2+2x+3$.`,
        },
        {
          type: "try",
          prompt: r`Write the equation, in vertex form, of the parabola with vertex $(-2,3)$ that passes through $(0,-5)$.`,
          hint: r`Put $x=0$, $y=-5$ into $y=a(x+2)^2+3$.`,
          answer: r`$-5=a(2)^2+3=4a+3$, so $4a=-8$ and $a=-2$. The equation is $y=-2(x+2)^2+3$.`,
        },
      ],
    },
    {
      id: "solving",
      title: "Four ways to solve $ax^2+bx+c=0$",
      blocks: [
        {
          type: "text",
          text: r`To **solve** a quadratic equation means to find every $x$ that makes it true. Those $x$-values are the zeros, and on the graph they are the $x$-intercepts. First move every term to one side so the other side is $0$. Always take out a **GCF** (greatest common factor) first. That is the largest number that divides every term, and it makes the numbers smaller.`,
        },
        {
          type: "table",
          headers: ["Method", "Use it when", "Idea"],
          rows: [
            ["Factoring", "The numbers factor nicely", r`Rewrite as a product equal to 0, then use the zero-product property.`],
            ["Square roots", r`There is no $x$ term, or the equation is $(\ldots)^2=$ a number`, r`Isolate the squared part, then take $\pm\sqrt{\ }$.`],
            ["Completing the square", "Any quadratic; good when $b$ is even", "Build a perfect square on one side."],
            ["Quadratic formula", "Always works", r`Put $a$, $b$, $c$ into the formula.`],
          ],
        },
      ],
      subsections: [
        {
          id: "method-factoring",
          title: "Method 1: factoring",
          blocks: [
            {
              type: "text",
              text: r`To factor $x^2+bx+c$, find two numbers that **multiply to $c$** and **add to $b$**. Then use the zero-product property from the intercept form section: set each factor equal to $0$.`,
            },
            {
              type: "example",
              title: "Take out the GCF, factor, solve",
              problem: r`Solve $3x^2-12x-36=0$.`,
              steps: [
                { text: r`Every term divides by 3, so divide both sides by 3. This gives smaller numbers, and $0\div3=0$.`, math: r`x^2-4x-12=0` },
                { text: r`Find two numbers that multiply to $-12$ and add to $-4$. The pairs that multiply to $-12$ are $1,-12$; $-1,12$; $2,-6$; $-2,6$; $3,-4$; $-3,4$. Only $2$ and $-6$ add to $-4$.`, math: r`(x+2)(x-6)=0` },
                { text: r`By the zero-product property, one factor must be 0. Set each equal to 0.`, math: r`x+2=0\;\text{ or }\;x-6=0` },
                { text: r`Solve each by moving the number across.`, math: r`x=-2\;\text{ or }\;x=6` },
                { text: r`Check $x=6$ in the original: $3(36)-12(6)-36=108-72-36=0$. Check $x=-2$: $3(4)+24-36=0$.`, math: r`0=0\;\checkmark` },
              ],
              answer: r`$x=-2$ or $x=6$.`,
            },
            {
              type: "try",
              prompt: r`Solve $7v^2+35v-42=0$.`,
              hint: r`Divide by the GCF 7 first. Then find two numbers that multiply to $-6$ and add to $5$.`,
              answer: r`$v^2+5v-6=0$, so $(v+6)(v-1)=0$ and $v=-6$ or $v=1$. Check $v=1$: $7+35-42=0$.`,
            },
          ],
        },
        {
          id: "method-roots",
          title: "Method 2: square roots",
          blocks: [
            {
              type: "term",
              term: "Square root",
              meaning: r`The square root of a number is a number that gives it when multiplied by itself. $\sqrt{25}=5$ because $5\cdot5=25$. The symbol $\sqrt{\ }$ means the positive one.`,
            },
            {
              type: "equation",
              name: "Square root property",
              latex: r`x^2=n\;\Rightarrow\;x=\pm\sqrt{n}`,
              inWords: r`If x squared equals n, then x equals plus or minus the square root of n.`,
              symbols: [
                { symbol: "x", meaning: r`the unknown. It can also be a whole expression such as $(x-1)$.` },
                { symbol: "n", meaning: r`a number that must be $0$ or larger to have real solutions.` },
                { symbol: "\\pm", meaning: r`read "plus or minus". It means there are two answers, one with $+$ and one with $-$.` },
                { symbol: "\\sqrt{n}", meaning: r`the positive square root of $n$.` },
              ],
              use: r`Use it when the squared part can be isolated. Both signs are needed because $(-5)^2$ and $5^2$ both equal 25.`,
              example: r`$x^2=25$: $x=\pm\sqrt{25}=\pm5$, so $x=5$ or $x=-5$.`,
            },
            {
              type: "example",
              title: "Isolate the square, then take roots",
              problem: r`Solve $2(x-1)^2-50=0$.`,
              steps: [
                { text: r`Add 50 to both sides to move the constant away.`, math: r`2(x-1)^2=50` },
                { text: r`Divide both sides by 2 to isolate the square.`, math: r`(x-1)^2=25` },
                { text: r`Take the square root of both sides. Use $\pm$ because both $5$ and $-5$ square to 25.`, math: r`x-1=\pm5` },
                { text: r`Add 1 to both sides. Do the $+5$ and $-5$ cases separately.`, math: r`x=1+5=6\;\text{ or }\;x=1-5=-4` },
                { text: r`Check $x=-4$: $2(-5)^2-50=2(25)-50=0$.`, math: r`0=0\;\checkmark` },
              ],
              answer: r`$x=6$ or $x=-4$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Do not drop the $\pm$. Writing $x^2=25\Rightarrow x=5$ loses the solution $-5$.`,
            },
          ],
        },
        {
          id: "method-completing",
          title: "Method 3: completing the square",
          blocks: [
            {
              type: "text",
              text: r`Use the same idea as in the conversion section, but this time the equation equals 0. Divide by $a$ first if $a\ne1$. Move the constant to the right side, add $\left(\frac{b}{2}\right)^2$ to **both** sides, factor the left side as a square, then use square roots.`,
            },
            {
              type: "example",
              title: "Solve by completing the square",
              problem: r`Solve $x^2+6x+2=0$.`,
              steps: [
                { text: r`Subtract 2 from both sides so only the $x$ terms are on the left.`, math: r`x^2+6x=-2` },
                { text: r`Half of 6 is 3, and $3^2=9$. Add 9 to both sides to keep it balanced.`, math: r`x^2+6x+9=-2+9` },
                { text: r`Factor the left side into a square and add on the right.`, math: r`(x+3)^2=7` },
                { text: r`Take the square root of both sides with $\pm$.`, math: r`x+3=\pm\sqrt{7}` },
                { text: r`Subtract 3 from both sides. Since $\sqrt7\approx2.6458$ is not a whole number, leave the exact answer.`, math: r`x=-3\pm\sqrt{7}` },
                { text: r`In decimals, $x\approx-3+2.6458=-0.3542$ or $x\approx-3-2.6458=-5.6458$. Check the first one: $(-0.3542)^2+6(-0.3542)+2\approx0.1255-2.1252+2\approx0$.`, math: r`x\approx-0.354\text{ or }x\approx-5.646` },
              ],
              answer: r`$x=-3\pm\sqrt{7}$, about $-0.354$ and $-5.646$.`,
            },
          ],
        },
        {
          id: "method-formula",
          title: "Method 4: the quadratic formula",
          blocks: [
            {
              type: "text",
              text: r`If you complete the square on the general equation $ax^2+bx+c=0$, you get one formula that solves every quadratic.`,
            },
            {
              type: "equation",
              name: "Quadratic formula",
              latex: r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`,
              inWords: r`x equals the opposite of b, plus or minus the square root of b squared minus four a c, all divided by two a.`,
              symbols: [
                { symbol: "x", meaning: r`the solutions of the equation.` },
                { symbol: "a", meaning: r`the coefficient of $x^2$. It cannot be $0$.` },
                { symbol: "b", meaning: r`the coefficient of $x$, with its sign.` },
                { symbol: "c", meaning: r`the constant term, with its sign.` },
                { symbol: "-b", meaning: r`the opposite of $b$. If $b=-5$, then $-b=5$.` },
                { symbol: "\\pm", meaning: r`plus or minus: one answer with $+$, one with $-$.` },
                { symbol: "\\sqrt{\\ }", meaning: r`the square root. Its inside is the discriminant $b^2-4ac$.` },
                { symbol: "2a", meaning: r`two times $a$. The fraction bar covers the **whole** top.` },
              ],
              use: r`Use it for any quadratic that is not easy to factor. First write the equation as $ax^2+bx+c=0$. Real solutions need $b^2-4ac\ge0$. Simplify the radical and reduce the fraction at the end.`,
              example: r`$x^2-3x-4=0$: $a=1$, $b=-3$, $c=-4$. $x=\dfrac{3\pm\sqrt{9+16}}{2}=\dfrac{3\pm5}{2}$, so $x=4$ or $x=-1$.`,
              formulaId: "u1.quadratic-formula",
            },
            {
              type: "example",
              title: "Quadratic formula with a radical answer",
              problem: r`Solve $2x^2+8x+5=0$. Give exact answers, simplified.`,
              steps: [
                { text: r`The equation already equals 0. Read off the coefficients with their signs.`, math: r`a=2,\quad b=8,\quad c=5` },
                { text: r`Substitute into the formula. Put parentheses around each number so no sign is lost.`, math: r`x=\dfrac{-8\pm\sqrt{8^2-4(2)(5)}}{2(2)}` },
                { text: r`Work out the inside of the root: $8^2=64$ and $4\cdot2\cdot5=40$, so $64-40=24$. The bottom is $2\cdot2=4$.`, math: r`x=\dfrac{-8\pm\sqrt{24}}{4}` },
                { text: r`Simplify the radical. $24=4\cdot6$ and $\sqrt4=2$, so $\sqrt{24}=2\sqrt6$.`, math: r`x=\dfrac{-8\pm2\sqrt6}{4}` },
                { text: r`Divide **every** term on top by 2, and the bottom by 2, to reduce the fraction.`, math: r`x=\dfrac{-4\pm\sqrt6}{2}` },
                { text: r`Decimals as a check: $\sqrt6\approx2.4495$, so $x\approx\frac{-4+2.4495}{2}=-0.775$ or $x\approx\frac{-4-2.4495}{2}=-3.225$. Test one: $2(0.601)-6.2+5\approx0$.`, math: r`x\approx-0.775\text{ or }x\approx-3.225` },
              ],
              answer: r`$x=\dfrac{-4\pm\sqrt6}{2}$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Divide the whole top by $2a$. In $\frac{-8\pm2\sqrt6}{4}$ you may reduce to $\frac{-4\pm\sqrt6}{2}$, but writing $-8\pm\frac{2\sqrt6}{4}$ is wrong. Also write $-b$ as the opposite of $b$ and square negative numbers in parentheses: $(-3)^2=9$, not $-9$.`,
            },
          ],
        },
        {
          id: "discriminant",
          title: "The discriminant: how many solutions before you solve",
          blocks: [
            {
              type: "text",
              text: r`The part under the root in the formula, $b^2-4ac$, tells you how many real solutions there are. This is quick and needs no solving.`,
            },
            {
              type: "equation",
              name: "Discriminant",
              latex: r`D=b^2-4ac`,
              inWords: r`D equals b squared minus four times a times c.`,
              symbols: [
                { symbol: "D", meaning: r`the discriminant. It is only a name for the number $b^2-4ac$.` },
                { symbol: "a,\\ b,\\ c", meaning: r`the coefficients of $ax^2+bx+c=0$, with signs.` },
                { symbol: "b^2", meaning: r`$b$ times $b$. It is never negative, even when $b$ is negative.` },
                { symbol: "4ac", meaning: r`4 times $a$ times $c$. It is negative when $a$ and $c$ have different signs.` },
              ],
              use: r`Use it to count real solutions, or $x$-intercepts, before solving.`,
              example: r`$x^2-6x+9=0$: $D=(-6)^2-4(1)(9)=36-36=0$. One repeated solution, $x=3$.`,
              formulaId: "u1.discriminant",
            },
            {
              type: "table",
              headers: ["Discriminant", "Solutions", "The parabola"],
              rows: [
                [r`$D>0$`, "Two different real solutions", r`Crosses the $x$-axis twice`],
                [r`$D=0$`, "One repeated real solution", r`Vertex touches the $x$-axis`],
                [r`$D<0$`, "No real solutions (two non-real complex ones, met later)", r`Never reaches the $x$-axis`],
              ],
            },
            {
              type: "try",
              prompt: r`Use the discriminant to say how many real solutions $x^2-4x+7=0$ has.`,
              hint: r`$a=1$, $b=-4$, $c=7$.`,
              answer: r`$D=(-4)^2-4(1)(7)=16-28=-12<0$, so there are no real solutions.`,
            },
          ],
        },
        {
          id: "which-method",
          title: "Which method should I choose?",
          blocks: [
            {
              type: "list",
              items: [
                r`Take out the **GCF** before anything else. Then try **factoring**.`,
                r`If there is no $x$ term, or a squared bracket is already there, use **square roots**.`,
                r`If it does not factor, use the **quadratic formula**. Use **completing the square** when you also want vertex form.`,
                r`When a question names the method, use that one.`,
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why does the quadratic formula always work? Completing the square on $ax^2+bx+c=0$ in general leads to $\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}$. Taking $\pm$ square roots and moving $\frac{b}{2a}$ across gives the formula. It is the same steps as the example, done once with letters.`,
            },
          ],
        },
        {
          id: "inequalities",
          title: "Quadratic inequalities",
          blocks: [
            {
              type: "text",
              text: r`An inequality asks where the quadratic is above or below zero. Solve the matching equation first. The zeros cut the number line into pieces, and you test one number in each piece.`,
            },
            {
              type: "example",
              title: "Sign chart for a quadratic inequality",
              problem: r`Solve $x^2-x-6>0$.`,
              steps: [
                { text: r`Solve the matching equation $x^2-x-6=0$. Two numbers that multiply to $-6$ and add to $-1$ are $-3$ and $2$.`, math: r`(x-3)(x+2)=0\;\Rightarrow\;x=3\text{ or }x=-2` },
                { text: r`The zeros $-2$ and $3$ split the number line into three intervals: below $-2$, between $-2$ and $3$, above $3$. Test one number in each.`, math: r`x=-3:\;9+3-6=6\;(>0\text{, true})` },
                { text: r`Test $x=0$: it gives $-6$, which is not greater than 0. Test $x=4$: $16-4-6=6$, which is greater than 0.`, math: r`x=0:\;-6\;(\text{false}),\qquad x=4:\;6\;(\text{true})` },
                { text: r`Keep the intervals where the test was true. The inequality is strict ($>$), so the zeros are not included (round brackets).`, math: r`x<-2\;\text{ or }\;x>3` },
              ],
              answer: r`$(-\infty,-2)\cup(3,\infty)$. The symbol $\cup$ means "or" (union). For $\ge$ or $\le$, use square brackets.`,
            },
            {
              type: "try",
              prompt: r`Solve $x^2-x-6<0$ using the same zeros.`,
              hint: r`In the example, $x=0$ gave $-6$, the only negative test result.`,
              answer: r`$x=0$ gives $-6<0$, true, and the other two intervals are false, so the solution is $-2<x<3$, which is $(-2,3)$.`,
            },
          ],
        },
      ],
    },
    {
      id: "projectile",
      title: "Projectile models: a rocket's flight",
      blocks: [
        {
          type: "text",
          text: r`A **model** is an equation that describes a real situation. For a launched object, height is a quadratic of distance or time that opens down, because the object rises and then falls. The zeros tell you when and where it is at ground level, and the vertex is the highest point.`,
        },
        {
          type: "list",
          items: [
            r`**Landing:** set the height to $0$ and solve. One zero is the launch point. The other is the landing point.`,
            r`**Maximum height:** use the vertex. Its $x$-value is halfway between the zeros.`,
            r`**Where the maximum happens:** the vertex $x$-value, such as the horizontal distance or time when the object is highest.`,
          ],
        },
        {
          type: "example",
          title: "Landing point and maximum height",
          problem: r`A rocket's height in meters at a horizontal distance of $d$ meters is $h(d)=-5d^2+220d$. Find where it lands, the horizontal distance at its maximum height, and the maximum height.`,
          steps: [
            { text: r`It is on the ground when $h(d)=0$. Factor out the GCF, which is $-5d$.`, math: r`-5d^2+220d=-5d(d-44)=0` },
            { text: r`Zero-product property: $-5d=0$ gives $d=0$, and $d-44=0$ gives $d=44$.`, math: r`d=0\text{ or }d=44` },
            { text: r`$d=0$ is the launch point, so the rocket lands 44 m away.`, math: r`\text{landing at }d=44\text{ m}` },
            { text: r`The vertex is halfway between the zeros, so average them.`, math: r`d=\dfrac{0+44}{2}=22` },
            { text: r`Put $d=22$ into $h$. First $22^2=484$, then $-5\cdot484=-2420$, and $220\cdot22=4840$.`, math: r`h(22)=-5(484)+220(22)=-2420+4840=2420` },
          ],
          answer: r`It lands 44 m away. It is highest at $d=22$ m, and the maximum height is $2420$ m.`,
        },
        {
          type: "try",
          prompt: r`A ball's height in meters is $h(d)=-4d^2+120d$. Where does it land, and what is the maximum height?`,
          hint: r`Factor out $-4d$ to find the zeros. The vertex is halfway between them.`,
          answer: r`$-4d(d-30)=0$, so it lands at $d=30$ m. The vertex is at $d=15$, and $h(15)=-4(225)+120(15)=-900+1800=900$ m.`,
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
            [r`Reading $y=a(x+3)^2+1$ as vertex $(3,1)$`, r`The form is $(x-h)$, so $x+3$ means $h=-3$.`, r`Rewrite $x+3$ as $x-(-3)$.`],
            [r`Adding $\left(\frac{b}{2}\right)^2$ to one side only`, r`Equations must stay balanced. With $a\ne1$ the amount really added is $a\left(\frac{b}{2}\right)^2$.`, r`Add the same amount to both sides.`],
            [r`Writing $x^2=25\Rightarrow x=5$`, r`$(-5)^2=25$ too.`, r`Use $\pm$ and give both solutions.`],
            [r`Calling the $y$-intercept $(0,c)$ the vertex`, "The vertex is on the axis of symmetry. The $y$-intercept is usually a different point.", r`Find $h=-\frac{b}{2a}$, then $k=f(h)$.`],
            ["Using the formula before setting the equation to 0, or without taking out the GCF", r`$a$, $b$ and $c$ must come from $ax^2+bx+c=0$.`, "Move everything to one side, then divide by the GCF."],
            [r`Writing the range of a downward parabola as $[k,\infty)$`, "A downward parabola goes down from its maximum.", r`Down: $(-\infty,k]$. Up: $[k,\infty)$.`],
            [r`Dividing only part of the top by $2a$`, "The fraction bar covers the whole numerator.", "Divide every term, or leave it unreduced."],
            ["Not simplifying the radical or the fraction", "Mr. Gloade wants fully simplified answers.", r`Pull out perfect squares: $\sqrt{24}=2\sqrt6$. Reduce the fraction.`],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Whenever you finish solving, put one answer back into the original equation. It takes ten seconds and catches sign errors.`,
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
            r`**Feature table:** a quadratic in one form, and you list the vertex, axis, intercepts, opening, max or min, domain and range. Use the order in the features section.`,
            r`**Conversion chart:** fill in the missing forms. Intercept to standard is FOIL then multiply by $a$. Standard to vertex is completing the square.`,
            r`**Writing equations:** from a graph or a description. Find $a$ by substituting the extra point.`,
            r`**Solving:** take out the GCF, then pick a method. Leave answers simplified, such as $\frac{-4\pm\sqrt6}{2}$. If the question names a form, give only that form.`,
            r`**Rocket problems:** zeros give the landing point, and the vertex gives the maximum height and where it happens. Mr. Gloade's honors work also uses fractional vertices such as $\left(\frac{7}{4},-\frac{289}{8}\right)$.`,
            r`**Discriminant and inequalities:** how many solutions, and where the curve is above or below the axis.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`When you graph, mark the vertex, the $y$-intercept and its mirror point first. That gives three points on a clean curve before any calculating of extras.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      ["Parabola features", r`Opens up if $a>0$, down if $a<0$`, r`The vertex is the minimum or maximum. The range starts or ends at $k$. Domain is all real numbers.`],
      ["Vertex form", r`$y=a(x-h)^2+k$`, r`Vertex $(h,k)$, axis $x=h$. $x+3$ means $h=-3$.`],
      ["Intercept form", r`$y=a(x-p)(x-q)$`, r`Zeros $p$ and $q$. Vertex $x=\frac{p+q}{2}$.`],
      ["Standard form", r`$y=ax^2+bx+c$, $h=-\frac{b}{2a}$, $k=f(h)$`, r`$y$-intercept $(0,c)$. Put $h$ back in for $k$.`],
      ["Completing the square", r`$x^2+bx+\left(\frac{b}{2}\right)^2=\left(x+\frac{b}{2}\right)^2$`, r`Add the amount to both sides. With $a\ne1$ add $a\left(\frac{b}{2}\right)^2$.`],
      ["Writing an equation", "Intercept or vertex form plus one point", r`Substitute the point to solve for $a$.`],
      ["Factoring and square roots", r`Zero-product property; $x^2=n\Rightarrow x=\pm\sqrt n$`, r`Take out the GCF first. Keep both $\pm$ answers.`],
      ["Quadratic formula", r`$x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}$`, r`Set the equation to 0 first. Simplify the radical and fraction.`],
      ["Discriminant", r`$D=b^2-4ac$`, r`$D>0$ two real, $D=0$ one repeated, $D<0$ none real.`],
      ["Projectile", "Zeros give landing; vertex gives the maximum", r`Maximum is at the midpoint of the zeros. Evaluate $h$ there.`],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u1.quadratic-solve.inequality",
    "u1.quadratic-solve.factoring",
    "u1.quadratic-solve.square-roots",
    "u1.quadratic-solve.quadratic-formula",
    "u1.quadratic-solve.projectile",
    "u1.quadratic-features.vertex",
    "u1.quadratic-features.features",
    "u1.quadratic-features.write-vertex-form",
    "f.distribute-combine.distribute",
  ],
};
