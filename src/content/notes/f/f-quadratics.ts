import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-quadratics",
  unitId: "f",
  title: "Quadratic Functions and Equations",
  subtitle: "The curve called a parabola, and four ways to solve an equation with x squared in it.",
  bigIdea:
    "A **quadratic** is an expression whose highest power of $x$ is $x^2$. Its graph is a U-shaped curve called a **parabola**, and solving a quadratic equation means finding where that curve crosses the x-axis. You need this in Math 3 for projectile and area problems, for converting between forms, and for the new kind of number (complex numbers, explained at the end of this page) that appears when the curve never reaches the x-axis.",
  before: ["f-exponents-roots", "f-solving-equations", "f-coordinate-plane", "f-functions", "f-polynomials", "f-factoring"],
  videos: [
    {
      youtubeId: "aLMcf8HMl4U",
      title: "Quadratic Equations - Formulas and Notes",
      seconds: 721,
      why: "A review of the main quadratic equation formulas and notes. It goes with the sections **The forms of a quadratic**, **Four ways to solve a quadratic equation** and **The discriminant: how many solutions?**.",
    },
    {
      youtubeId: "qsA3e5lGwKo",
      title: "How To Find The Vertex of a Parabola - Standard Form, Factored & Vertex Form",
      seconds: 1083,
      why: "Finding the vertex of a parabola from standard, factored and vertex form. It goes with the sections **The parabola: a picture first** and **The forms of a quadratic**.",
    },
    {
      youtubeId: "83WrPCagHRg",
      title: "Solving Quadratic Equations With Imaginary Numbers",
      seconds: 499,
      why: "Solving quadratic equations whose answers involve imaginary numbers. It goes with the section **When the answer is not real: the number i**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a quadratic is and why you care",
      blocks: [
        {
          type: "text",
          text: "Throw a ball into the air. It rises, slows down, stops for an instant, and falls. If you plot its height against time, the points form a smooth curve shaped like a hill. That curve is a **parabola**, and the rule for its height is a **quadratic**.",
        },
        {
          type: "list",
          items: [
            "A **quadratic** has $x^2$ as its highest power of $x$. The word comes from the Latin for \"square\".",
            "Quadratics describe **thrown objects**, the **area** of a shape when a side length is unknown, and the **profit** of a business that has a best price.",
            "Solving a quadratic equation means finding the $x$-values that make it true. On the graph these are the places where the parabola crosses the x-axis.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will convert between three forms of a quadratic, solve with four methods, and find answers that are not on the real number line at all. This page builds each of those from zero.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Expression and power",
          meaning: "An **expression** is numbers and letters combined, such as $3x+2$. A **power** is a small raised number that says how many times to multiply: $x^2=x\\cdot x$.",
          example: "$x^2$ with $x=5$ is $5\\cdot5=25$.",
        },
        {
          type: "term",
          term: "Real number",
          meaning: "Any number on the ordinary number line: whole numbers, negatives, fractions and numbers like $\\sqrt2$. Numbers that are not on this line come up at the end of this page.",
          example: "$-4$, $0$, $\\frac12$ and $\\sqrt7$ are all real numbers.",
        },
        {
          type: "term",
          term: "Trinomial and factor",
          meaning: "A **trinomial** is an expression with three terms, such as $x^2-5x+6$. A **factor** is a piece you multiply to make a product. Factoring means rewriting a sum as a product.",
          example: "$x^2-5x+6=(x-2)(x-3)$. The factors are $(x-2)$ and $(x-3)$.",
        },
        {
          type: "term",
          term: "Quadratic function",
          meaning: "A rule that turns each input $x$ into an output $y$ using $y=ax^2+bx+c$, where $a\\neq0$.",
          example: "$y=x^2-2x-3$. Here $a=1$, $b=-2$, $c=-3$.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "A number multiplied by a letter. In $ax^2+bx+c$, the numbers $a$ and $b$ are coefficients. The number $c$ stands alone and is called the **constant**.",
          example: "In $3x^2-5x+2$: $a=3$, $b=-5$, $c=2$. Keep the sign with the number.",
        },
        {
          type: "term",
          term: "Parabola",
          meaning: "The U-shaped curve that is the graph of a quadratic function.",
          example: "The graph of $y=x^2$ is a parabola that opens upward.",
        },
        {
          type: "term",
          term: "Vertex",
          meaning: "The turning point of the parabola: its lowest point if it opens up, its highest point if it opens down.",
          example: "For $y=x^2$ the vertex is $(0,0)$.",
        },
        {
          type: "term",
          term: "Axis of symmetry",
          meaning: "The vertical line through the vertex. If you fold the graph along it, the two halves match exactly.",
          example: "For $y=x^2$ the axis of symmetry is the line $x=0$.",
        },
        {
          type: "term",
          term: "x-intercept (root, zero)",
          meaning: "A point where the graph crosses the x-axis, so $y=0$. Its x-value is called a **root** or a **zero** of the function, and it is a solution of $ax^2+bx+c=0$.",
          example: "$y=x^2-4$ crosses the x-axis at $x=-2$ and $x=2$, because $(-2)^2-4=0$ and $2^2-4=0$.",
        },
        {
          type: "term",
          term: "y-intercept",
          meaning: "The point where the graph crosses the y-axis, so $x=0$. For a quadratic in standard form it is always $(0,c)$.",
          example: "For $y=x^2-2x-3$, put in $x=0$: $y=-3$. The y-intercept is $(0,-3)$.",
        },
      ],
    },
    {
      id: "parabola-picture",
      title: "The parabola: a picture first",
      blocks: [
        {
          type: "text",
          text: "Look at the picture before reading any rules. The graph below is $y=x^2-2x-3$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 5],
              y: [-6, 6],
              curves: [{ kind: "fn", expr: "x^2-2*x-3", domain: [-2.2, 4.2], tone: "accent", label: "y = x^2 - 2x - 3" }],
              points: [
                { x: 1, y: -4, label: "vertex (1, -4)", tone: "danger" },
                { x: -1, y: 0, label: "(-1, 0)", tone: "success" },
                { x: 3, y: 0, label: "(3, 0)", tone: "success" },
                { x: 0, y: -3, label: "(0, -3)", tone: "warning" },
              ],
              vlines: [{ x: 1, tone: "muted", label: "x = 1" }],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "The vertex is the lowest point. The dashed line $x=1$ is the axis of symmetry. The x-intercepts $-1$ and $3$ sit the same distance (2 units) on either side of it.",
          },
        },
        {
          type: "list",
          items: [
            "The curve is **symmetric**: the left side is a mirror image of the right side.",
            "The two x-intercepts are equally far from the axis of symmetry, so the axis is halfway between them: $\\dfrac{-1+3}{2}=1$.",
            "This one opens **up** and has a lowest point. Other parabolas open down and have a highest point.",
          ],
        },
      ],
      subsections: [
        {
          id: "opens-up-down",
          title: "Which way does it open?",
          blocks: [
            {
              type: "text",
              text: "The sign of $a$ in $y=ax^2+bx+c$ decides the direction. The size of $a$ decides how narrow or wide the curve is.",
            },
            {
              type: "table",
              headers: ["If", "The parabola", "The vertex is", "Example"],
              rows: [
                ["$a>0$", "opens up (like a smile)", "the lowest point (a **minimum**)", "$y=2x^2$"],
                ["$a<0$", "opens down (like a frown)", "the highest point (a **maximum**)", "$y=-x^2+4$"],
                ["$|a|$ large", "narrow and steep", "-", "$y=5x^2$"],
                ["$|a|$ small (between 0 and 1)", "wide and flat", "-", "$y=\\frac{1}{4}x^2$"],
              ],
              caption: "$|a|$ is the absolute value of $a$, its size ignoring the sign.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-2, 6],
                  y: [-2, 6],
                  curves: [{ kind: "fn", expr: "-(x-2)^2+4", domain: [-0.3, 4.3], tone: "accent", label: "y = -(x-2)^2 + 4" }],
                  points: [
                    { x: 2, y: 4, label: "vertex (2, 4)", tone: "danger" },
                    { x: 0, y: 0, label: "(0, 0)", tone: "success" },
                    { x: 4, y: 0, label: "(4, 0)", tone: "success" },
                  ],
                  vlines: [{ x: 2, tone: "muted", label: "x = 2" }],
                  xLabel: "x",
                  yLabel: "y",
                },
                caption: "Here $a=-1$, so the parabola opens down and the vertex $(2,4)$ is the highest point. The ball-in-the-air picture looks like this.",
              },
            },
          ],
        },
        {
          id: "number-of-intercepts",
          title: "How many x-intercepts can there be?",
          blocks: [
            {
              type: "text",
              text: "A parabola can cross the x-axis twice, touch it once at the vertex, or miss it completely. Later you will see how to tell which one from the numbers alone.",
            },
            {
              type: "table",
              headers: ["Picture", "Real solutions of $ax^2+bx+c=0$", "Example"],
              rows: [
                ["Crosses the x-axis twice", "two different solutions", "$x^2-2x-3=0$: $x=-1,\\ 3$"],
                ["Just touches the x-axis at the vertex", "one solution (a **double root**)", "$x^2-6x+9=0$: $x=3$"],
                ["Never reaches the x-axis", "no real solutions", "$x^2+4=0$: none on the number line"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "forms",
      title: "The forms of a quadratic",
      blocks: [
        {
          type: "text",
          text: "The same parabola can be written three ways. Each form makes one fact easy to read. Take $y=x^2-2x-3$ as the running example. It is the same curve as in the picture above.",
        },
      ],
      subsections: [
        {
          id: "standard-form",
          title: "Standard form: shows the y-intercept",
          blocks: [
            {
              type: "equation",
              name: "Standard form of a quadratic",
              latex: "y = ax^2 + bx + c\\qquad (a\\neq 0)",
              inWords: "y equals a times x squared, plus b times x, plus c.",
              symbols: [
                { symbol: "y", meaning: "The output: the height of the curve above (or below) the x-axis at a given $x$." },
                { symbol: "x", meaning: "The input, a letter that stands for a number." },
                { symbol: "a", meaning: "The coefficient of $x^2$. It cannot be 0, or the $x^2$ would disappear and the graph would be a line. Its sign decides if the parabola opens up or down." },
                { symbol: "b", meaning: "The coefficient of $x$. It helps decide where the vertex is." },
                { symbol: "c", meaning: "The constant. It is the y-intercept, because putting $x=0$ makes the first two terms zero." },
                { symbol: "\\neq", meaning: "\"Is not equal to\"." },
              ],
              use: "Use it to read the y-intercept $(0,c)$ and the direction. Every quadratic can be written this way.",
              example: "For $y=x^2-2x-3$: $a=1$, $b=-2$, $c=-3$. Check the y-intercept: $y=0^2-2(0)-3=-3$.",
            },
            {
              type: "equation",
              name: "Vertex of a quadratic in standard form",
              latex: "h=-\\dfrac{b}{2a},\\qquad k=f(h)",
              inWords: "The x-coordinate of the vertex is the opposite of b, divided by two times a. The y-coordinate is what you get by putting that x back into the function.",
              symbols: [
                { symbol: "h", meaning: "The x-coordinate of the vertex. It is also the axis of symmetry, the line $x=h$." },
                { symbol: "k", meaning: "The y-coordinate of the vertex." },
                { symbol: "-\\dfrac{b}{2a}", meaning: "Minus $b$ over $2a$. This is where the parabola turns. When there are x-intercepts, it is exactly halfway between them." },
                { symbol: "f(h)", meaning: "Function notation: the output of the function when the input is $h$. Put $h$ in place of every $x$ and calculate." },
              ],
              use: "Use it to find the vertex when you are given standard form. It works whether or not the parabola crosses the x-axis.",
              example: "For $y=x^2-2x-3$: $h=-\\dfrac{-2}{2(1)}=\\dfrac{2}{2}=1$. Then $k=1^2-2(1)-3=1-2-3=-4$. The vertex is $(1,-4)$.",
              formulaId: "u1.standard-quadratic",
            },
          ],
        },
        {
          id: "vertex-form",
          title: "Vertex form: shows the vertex",
          blocks: [
            {
              type: "equation",
              name: "Vertex form of a quadratic",
              latex: "y = a(x-h)^2 + k",
              inWords: "y equals a times (x minus h) all squared, plus k. The brackets mean do the subtraction first, then square the result.",
              symbols: [
                { symbol: "a", meaning: "The same $a$ as in standard form. It decides direction and width." },
                { symbol: "h", meaning: "The x-coordinate of the vertex. Notice the **minus** sign: $y=(x-3)^2$ has $h=3$, and $y=(x+3)^2$ has $h=-3$." },
                { symbol: "k", meaning: "The y-coordinate of the vertex. It is the highest or lowest value of $y$." },
                { symbol: "(h,k)", meaning: "The vertex. Writing two numbers in parentheses separated by a comma is an ordered pair: the x-value, then the y-value." },
              ],
              use: "Use it to read the vertex at a glance, to graph by shifting $y=ax^2$, or to write the equation when you know the vertex and one other point.",
              example: "$y=2(x-3)^2+1$ has $a=2$ (opens up), vertex $(3,1)$. Put $x=3$: $y=2(0)^2+1=1$, the lowest value.",
              formulaId: "u1.vertex-form",
            },
            {
              type: "text",
              text: "Our running example in vertex form is $y=(x-1)^2-4$. Check it by expanding: $(x-1)^2=(x-1)(x-1)=x^2-x-x+1=x^2-2x+1$. Subtract 4: $x^2-2x-3$. It matches, and it shows the vertex $(1,-4)$ directly.",
            },
          ],
        },
        {
          id: "factored-form",
          title: "Factored (intercept) form: shows the x-intercepts",
          blocks: [
            {
              type: "equation",
              name: "Factored (intercept) form of a quadratic",
              latex: "y = a(x-p)(x-q)",
              inWords: "y equals a times (x minus p), times (x minus q). Each bracket is one factor.",
              symbols: [
                { symbol: "a", meaning: "The same $a$ as in the other forms." },
                { symbol: "p", meaning: "One x-intercept (root). Again, notice the minus sign: $(x-5)$ gives $p=5$." },
                { symbol: "q", meaning: "The other x-intercept (root). It can equal $p$." },
                { symbol: "(x-p)(x-q)", meaning: "Two **factors** multiplied. A factor is something multiplied with another thing to make a product." },
              ],
              use: "Use it to read the x-intercepts $(p,0)$ and $(q,0)$. Not every quadratic can be written this way using real numbers, only those that cross or touch the x-axis.",
              example: "$y=(x+1)(x-3)$ has $p=-1$ and $q=3$. Expand: $x^2-3x+x-3=x^2-2x-3$. It matches.",
              formulaId: "u1.intercept-form",
            },
            {
              type: "table",
              headers: ["Form", "Looks like", "Easy to read", "Running example"],
              rows: [
                ["Standard", "$y=ax^2+bx+c$", "y-intercept $(0,c)$; opens up or down", "$y=x^2-2x-3$"],
                ["Vertex", "$y=a(x-h)^2+k$", "vertex $(h,k)$; axis $x=h$", "$y=(x-1)^2-4$"],
                ["Factored", "$y=a(x-p)(x-q)$", "x-intercepts $p$ and $q$", "$y=(x+1)(x-3)$"],
              ],
              caption: "All three rows describe the same parabola.",
            },
            {
              type: "callout",
              tone: "why",
              text: "The axis of symmetry is halfway between the roots, so $h=\\dfrac{p+q}{2}$. For the roots $-1$ and $3$ this gives $\\dfrac{-1+3}{2}=1$. That is why the same number $h=1$ shows up in both the factored form and the vertex form.",
            },
            {
              type: "example",
              title: "Convert standard form to vertex form",
              problem: "Write $y=2x^2-8x+3$ in vertex form $y=a(x-h)^2+k$.",
              steps: [
                { text: "Read $a$, $b$ and $c$ from standard form. The $a$ stays the same in vertex form.", math: "a=2,\\quad b=-8,\\quad c=3" },
                { text: "Find $h$ with $h=-\\dfrac{b}{2a}$. Put in the numbers and be careful with the sign: the opposite of $-8$ is $8$.", math: "h=-\\dfrac{-8}{2(2)}=\\dfrac{8}{4}=2" },
                { text: "Find $k$ by putting $x=h=2$ into the original function.", math: "k=2(2)^2-8(2)+3=8-16+3=-5" },
                { text: "Write the vertex form with $a=2$, $h=2$, $k=-5$. Subtracting $h$ gives $(x-2)$, and adding a negative $k$ gives $-5$.", math: "y=2(x-2)^2-5" },
              ],
              answer: "$y=2(x-2)^2-5$. Check by expanding: $2(x^2-4x+4)-5=2x^2-8x+8-5=2x^2-8x+3$, which is the original.",
            },
          ],
        },
      ],
    },
    {
      id: "solving",
      title: "Four ways to solve a quadratic equation",
      blocks: [
        {
          type: "text",
          text: "To **solve** $ax^2+bx+c=0$ means to find every $x$ that makes it true. These are also the x-intercepts of the parabola. The four methods below all work. Which one is fastest depends on how the equation looks.",
        },
        {
          type: "table",
          headers: ["Method", "Best when", "Always works?"],
          rows: [
            ["Factoring", "the numbers are small and the trinomial factors", "No: only if it factors"],
            ["Square roots", "there is a squared bracket and no plain $x$ term", "No: only that shape"],
            ["Completing the square", "$a=1$ and $b$ is even; also how the formula is made", "Yes"],
            ["Quadratic formula", "nothing else looks easy", "Yes"],
          ],
        },
      ],
      subsections: [
        {
          id: "factoring",
          title: "Method 1: factoring",
          blocks: [
            {
              type: "text",
              text: "First, a fact about zero: if two numbers multiply to give $0$, at least one of them must be $0$. For example, $5\\cdot0=0$ and $0\\cdot7=0$, but $5\\cdot7=35$. Factoring uses this fact.",
            },
            {
              type: "equation",
              name: "Zero product property",
              latex: "\\text{If } A\\cdot B=0,\\ \\text{then } A=0\\ \\text{or}\\ B=0",
              inWords: "If two quantities multiply to give zero, then at least one of them is zero.",
              symbols: [
                { symbol: "A", meaning: "The first factor. It can be a number or an expression such as $x-2$." },
                { symbol: "B", meaning: "The second factor." },
                { symbol: "\\text{or}", meaning: "In math, \"or\" means at least one of the two is true (possibly both)." },
              ],
              use: "Use it after the equation is written as a product equal to $0$. It does **not** work if the right side is any number other than $0$.",
              example: "$(x-2)(x-3)=0$ means $x-2=0$ or $x-3=0$, so $x=2$ or $x=3$.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Move every term to one side so the other side is $0$.",
                "Factor the trinomial (see the Factoring notes). If there is a common factor, take it out first.",
                "Set each factor equal to $0$.",
                "Solve each small equation.",
                "Check each answer in the original equation.",
              ],
            },
            {
              type: "example",
              title: "Solve $x^2-5x+6=0$ by factoring",
              problem: "Find every $x$ with $x^2-5x+6=0$.",
              steps: [
                { text: "One side is already $0$. To factor $x^2-5x+6$, look for two numbers that multiply to $c=6$ and add to $b=-5$. Try pairs of 6: $1\\cdot6$ adds to 7; $2\\cdot3$ adds to 5; $(-2)(-3)$ multiplies to 6 and adds to $-5$. The pair is $-2$ and $-3$.", math: "(-2)(-3)=6,\\quad (-2)+(-3)=-5" },
                { text: "Write the factored form using that pair.", math: "(x-2)(x-3)=0" },
                { text: "Use the zero product property: set each factor to $0$.", math: "x-2=0\\quad\\text{or}\\quad x-3=0" },
                { text: "Solve each by adding the number to both sides.", math: "x=2\\quad\\text{or}\\quad x=3" },
                { text: "Check $x=2$: $4-10+6=0$. Check $x=3$: $9-15+6=0$. Both work.", math: "2^2-5(2)+6=0,\\quad 3^2-5(3)+6=0" },
              ],
              answer: "$x=2$ or $x=3$.",
            },
            {
              type: "example",
              title: "Solve $2x^2+7x-4=0$ by factoring",
              problem: "Find every $x$ with $2x^2+7x-4=0$. Here $a=2$, so the trinomial needs a little more work.",
              steps: [
                { text: "Multiply $a$ and $c$: $2\\cdot(-4)=-8$. Find two numbers that multiply to $-8$ and add to $b=7$. Try $8$ and $-1$: $8\\cdot(-1)=-8$ and $8+(-1)=7$.", math: "8\\cdot(-1)=-8,\\quad 8+(-1)=7" },
                { text: "Split the middle term $7x$ into $8x-x$. This does not change the value, because $8x-x=7x$.", math: "2x^2+8x-x-4=0" },
                { text: "Group into two pairs and take out the common factor of each pair: $2x$ from the first pair, $-1$ from the second.", math: "2x(x+4)-1(x+4)=0" },
                { text: "Both pairs now contain $(x+4)$. Take it out as a common factor.", math: "(2x-1)(x+4)=0" },
                { text: "Set each factor to $0$ and solve. For the first, add 1 to both sides, then divide both sides by 2.", math: "2x-1=0\\Rightarrow x=\\dfrac12,\\qquad x+4=0\\Rightarrow x=-4" },
              ],
              answer: "$x=\\dfrac12$ or $x=-4$. Check $x=-4$: $2(16)+7(-4)-4=32-28-4=0$.",
            },
          ],
        },
        {
          id: "square-roots",
          title: "Method 2: taking square roots",
          blocks: [
            {
              type: "text",
              text: "If the equation is a squared quantity equal to a number, undo the square with a square root. Remember from the Exponents and Roots notes that two numbers square to the same positive value, such as $3^2=9$ and $(-3)^2=9$, so you must keep both.",
            },
            {
              type: "equation",
              name: "Square root property",
              latex: "u^2=k\\ \\Longrightarrow\\ u=\\pm\\sqrt{k}\\qquad (k\\ge 0)",
              inWords: "If something squared equals k, then that something equals plus or minus the square root of k.",
              symbols: [
                { symbol: "u", meaning: "Whatever is being squared. It can be a letter, or a bracket such as $(x-2)$." },
                { symbol: "k", meaning: "A number on the other side. For real answers it must be $0$ or positive." },
                { symbol: "\\pm", meaning: "\"Plus or minus\": a short way to list two answers, one with $+$ and one with $-$." },
                { symbol: "\\Longrightarrow", meaning: "An arrow meaning \"so\" or \"it follows that\"." },
                { symbol: "\\ge", meaning: "\"Is greater than or equal to\"." },
              ],
              use: "Use it when the squared quantity is alone on one side. If $k<0$ there is no real answer (see the section on $i$).",
              example: "$x^2=49$ gives $x=\\pm\\sqrt{49}=\\pm7$. Check: $7^2=49$ and $(-7)^2=49$.",
            },
            {
              type: "example",
              title: "Solve $3(x-2)^2-48=0$ with square roots",
              problem: "Find every $x$ with $3(x-2)^2-48=0$.",
              steps: [
                { text: "Get the squared bracket alone. First add 48 to both sides to cancel the $-48$.", math: "3(x-2)^2=48" },
                { text: "Divide both sides by 3 to cancel the multiplication by 3.", math: "(x-2)^2=16" },
                { text: "Take the square root of both sides. Keep both signs, because both $4^2$ and $(-4)^2$ equal 16.", math: "x-2=\\pm4" },
                { text: "Add 2 to both sides, then write the two answers separately.", math: "x=2+4=6\\quad\\text{or}\\quad x=2-4=-2" },
              ],
              answer: "$x=6$ or $x=-2$. Check $x=-2$: $3(-4)^2-48=3(16)-48=0$.",
            },
          ],
        },
        {
          id: "completing-square",
          title: "Method 3: completing the square",
          blocks: [
            {
              type: "text",
              text: "Most quadratics do not factor nicely and do not come with a squared bracket. **Completing the square** turns one into the square-root shape by adding the missing number. It builds on a pattern: $(x+3)^2=(x+3)(x+3)=x^2+3x+3x+9=x^2+6x+9$. The middle number $6$ is twice $3$, and the last number $9$ is $3^2$.",
            },
            {
              type: "equation",
              name: "Completing the square",
              latex: "x^2+bx+\\left(\\dfrac{b}{2}\\right)^2=\\left(x+\\dfrac{b}{2}\\right)^2",
              inWords: "If you add the square of half of b to x squared plus b x, you get a perfect square: x plus half of b, all squared.",
              symbols: [
                { symbol: "x^2+bx", meaning: "The start of a quadratic whose $x^2$ coefficient is $1$." },
                { symbol: "\\dfrac{b}{2}", meaning: "Half of the coefficient of $x$." },
                { symbol: "\\left(\\dfrac{b}{2}\\right)^2", meaning: "That half, squared. This is the missing number you add." },
                { symbol: "\\left(x+\\dfrac{b}{2}\\right)^2", meaning: "A **perfect square**: a bracket multiplied by itself." },
              ],
              use: "Use it when $a=1$. If $a\\neq1$, divide every term by $a$ first. When solving an equation, add the same number to **both** sides.",
              example: "For $x^2+6x$: half of 6 is 3, and $3^2=9$. So $x^2+6x+9=(x+3)^2$.",
              formulaId: "u1.completing-square",
            },
            {
              type: "example",
              title: "Solve $x^2+6x+2=0$ by completing the square",
              problem: "Find every $x$ with $x^2+6x+2=0$. This does not factor with whole numbers.",
              steps: [
                { text: "Move the constant to the right side by subtracting 2 from both sides. This leaves only the $x^2$ and $x$ terms on the left.", math: "x^2+6x=-2" },
                { text: "Take half of the coefficient of $x$: half of 6 is 3. Square it: $3^2=9$.", math: "\\left(\\dfrac62\\right)^2=3^2=9" },
                { text: "Add 9 to **both** sides, so the equation stays balanced.", math: "x^2+6x+9=-2+9" },
                { text: "Rewrite the left side as a perfect square, and add on the right.", math: "(x+3)^2=7" },
                { text: "Take the square root of both sides, keeping both signs.", math: "x+3=\\pm\\sqrt7" },
                { text: "Subtract 3 from both sides.", math: "x=-3\\pm\\sqrt7" },
              ],
              answer: "$x=-3+\\sqrt7\\approx-0.354$ or $x=-3-\\sqrt7\\approx-5.646$. These are exact answers; the decimals are rounded to three places.",
            },
          ],
        },
        {
          id: "quadratic-formula",
          title: "Method 4: the quadratic formula",
          blocks: [
            {
              type: "text",
              text: "If you complete the square on the general equation $ax^2+bx+c=0$, using letters in place of numbers, you get one formula that solves every quadratic. You can then plug in numbers without doing the steps each time.",
            },
            {
              type: "equation",
              name: "Quadratic formula",
              latex: "x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
              inWords: "x equals the opposite of b, plus or minus the square root of b squared minus four a c, all divided by two a.",
              symbols: [
                { symbol: "x", meaning: "The solutions of $ax^2+bx+c=0$." },
                { symbol: "a,\\ b,\\ c", meaning: "The coefficients from standard form $ax^2+bx+c=0$, with the signs. $a\\neq0$." },
                { symbol: "-b", meaning: "The opposite of $b$. If $b=-3$, then $-b=3$." },
                { symbol: "\\pm", meaning: "\"Plus or minus\": calculate once with $+$ and once with $-$ to get two answers." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "Square root of everything under the bar." },
                { symbol: "b^2-4ac", meaning: "The **discriminant**: $b$ squared, minus 4 times $a$ times $c$." },
                { symbol: "2a", meaning: "Two times $a$. The **whole** top is divided by it, not only the root." },
              ],
              use: "Use it when the equation is in standard form $ax^2+bx+c=0$ (right side exactly $0$). It always works.",
              example: "For $x^2-2x-3=0$: $a=1$, $b=-2$, $c=-3$. $x=\\dfrac{2\\pm\\sqrt{4+12}}{2}=\\dfrac{2\\pm4}{2}$, so $x=3$ or $x=-1$.",
              formulaId: "u1.quadratic-formula",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Write the equation as $ax^2+bx+c=0$. Move terms until the right side is $0$.",
                "Read $a$, $b$ and $c$, with their signs. If a term is missing, its coefficient is $0$.",
                "Put them into the formula in brackets, especially negative numbers.",
                "Work out the discriminant under the root first.",
                "Finish with $+$ and with $-$. Simplify the fractions.",
              ],
            },
            {
              type: "example",
              title: "Solve $2x^2-3x-5=0$ with the formula",
              problem: "Find every $x$ with $2x^2-3x-5=0$.",
              steps: [
                { text: "Read the coefficients from $2x^2-3x-5=0$. Keep the signs.", math: "a=2,\\quad b=-3,\\quad c=-5" },
                { text: "Put them into the formula. The opposite of $b=-3$ is $3$. Put brackets around $-3$ and $-5$ so signs stay correct.", math: "x=\\dfrac{-(-3)\\pm\\sqrt{(-3)^2-4(2)(-5)}}{2(2)}" },
                { text: "Work out the inside of the root: $(-3)^2=9$, and $4\\cdot2\\cdot(-5)=-40$, so $9-(-40)=9+40=49$.", math: "x=\\dfrac{3\\pm\\sqrt{49}}{4}" },
                { text: "Take the square root: $\\sqrt{49}=7$.", math: "x=\\dfrac{3\\pm7}{4}" },
                { text: "Do the plus case and the minus case separately.", math: "x=\\dfrac{3+7}{4}=\\dfrac{10}{4}=\\dfrac52,\\qquad x=\\dfrac{3-7}{4}=\\dfrac{-4}{4}=-1" },
              ],
              answer: "$x=\\dfrac52$ or $x=-1$. Check $x=-1$: $2(1)+3-5=0$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "The formula is completing the square done once and for all. Divide $ax^2+bx+c=0$ by $a$, move $\\frac{c}{a}$ across, add $\\left(\\frac{b}{2a}\\right)^2$ to both sides, write the left side as $\\left(x+\\frac{b}{2a}\\right)^2$, and take the square root. Simplifying leaves exactly the formula above.",
            },
          ],
        },
      ],
    },
    {
      id: "discriminant",
      title: "The discriminant: how many solutions?",
      blocks: [
        {
          type: "text",
          text: "In the quadratic formula, the part under the square root decides what kind of answers you get. You can work it out before solving anything, and it tells you how the parabola meets the x-axis.",
        },
        {
          type: "equation",
          name: "Discriminant",
          latex: "D=b^2-4ac",
          inWords: "D equals b squared minus four times a times c.",
          symbols: [
            { symbol: "D", meaning: "The discriminant: a single number built from the coefficients. The word means \"the thing that tells apart\"." },
            { symbol: "a,\\ b,\\ c", meaning: "The coefficients of $ax^2+bx+c=0$." },
            { symbol: "b^2", meaning: "$b$ times itself. It is never negative, so $(-3)^2=9$." },
            { symbol: "4ac", meaning: "4 times $a$ times $c$. Watch the signs: it can be negative." },
          ],
          use: "Use it to predict the number and type of solutions without solving, or to check an answer.",
          example: "For $x^2-2x-3$: $D=(-2)^2-4(1)(-3)=4+12=16$. It is positive, so two real solutions.",
          formulaId: "u1.discriminant",
        },
        {
          type: "table",
          headers: ["Sign of $D$", "Solutions", "The parabola", "Example", "$D$ for the example"],
          rows: [
            ["$D>0$, perfect square", "two real, rational", "crosses the x-axis twice", "$x^2-2x-3=0$", "$4+12=16$"],
            ["$D>0$, not a perfect square", "two real, irrational (involve a root)", "crosses the x-axis twice", "$x^2+6x+2=0$", "$36-8=28$"],
            ["$D=0$", "one real solution (double root)", "touches the x-axis at the vertex", "$x^2-6x+9=0$", "$36-36=0$"],
            ["$D<0$", "no real solutions; two complex solutions", "never reaches the x-axis", "$x^2+2x+5=0$", "$4-20=-16$"],
          ],
          caption: "A **rational** number can be written as a fraction of whole numbers. An **irrational** number, such as $\\sqrt7$, cannot.",
        },
        {
          type: "callout",
          tone: "why",
          text: "The formula adds and subtracts $\\sqrt{D}$. If $D=0$, adding and subtracting zero gives the same answer twice. If $D<0$, $\\sqrt{D}$ is not a real number, so there is no real x-intercept, which is the same as the parabola missing the axis.",
        },
      ],
    },
    {
      id: "imaginary",
      title: "When the answer is not real: the number i",
      blocks: [
        {
          type: "text",
          text: "Try to solve $x^2=-9$. No real number squared gives a negative answer: $3^2=9$ and $(-3)^2=9$. Mathematicians fixed this by inventing one new number whose square is $-1$.",
        },
        {
          type: "term",
          term: "Imaginary unit",
          meaning: "The number $i$ defined by $i^2=-1$, so $i=\\sqrt{-1}$. The name \"imaginary\" is historical. It is a perfectly good number.",
          example: "$i\\cdot i=-1$.",
        },
        {
          type: "equation",
          name: "Square root of a negative number",
          latex: "\\sqrt{-k}=i\\sqrt{k}\\qquad (k>0)",
          inWords: "The square root of a negative number is i times the square root of the positive version.",
          symbols: [
            { symbol: "k", meaning: "A positive number. $-k$ is the negative number under the root." },
            { symbol: "i", meaning: "The imaginary unit, with $i^2=-1$." },
            { symbol: ">", meaning: "\"Is greater than\". Here $k$ must be positive." },
          ],
          use: "Use it to simplify a root of a negative number so you can finish the quadratic formula.",
          example: "$\\sqrt{-25}=i\\sqrt{25}=5i$. Check: $(5i)^2=25i^2=25(-1)=-25$.",
          formulaId: "u2.imaginary-unit",
        },
        {
          type: "term",
          term: "Complex number",
          meaning: "A number written $a+bi$, where $a$ and $b$ are real numbers. $a$ is the **real part** and $b$ is the **imaginary part**. Every real number is complex with $b=0$.",
          example: "$3+4i$ has real part 3 and imaginary part 4. The number $5$ is $5+0i$.",
        },
        {
          type: "example",
          title: "Solve $x^2-4x+13=0$ (complex answers)",
          problem: "Find every solution of $x^2-4x+13=0$, using complex numbers if needed.",
          steps: [
            { text: "Read $a=1$, $b=-4$, $c=13$ and check the discriminant first.", math: "D=(-4)^2-4(1)(13)=16-52=-36" },
            { text: "$D<0$, so there are no real solutions. Use the quadratic formula and keep the negative under the root.", math: "x=\\dfrac{4\\pm\\sqrt{-36}}{2}" },
            { text: "Simplify the root using $\\sqrt{-36}=i\\sqrt{36}=6i$.", math: "x=\\dfrac{4\\pm6i}{2}" },
            { text: "Divide both parts of the top by 2.", math: "x=2\\pm3i" },
          ],
          answer: "$x=2+3i$ or $x=2-3i$. Check $x=2+3i$: $(2+3i)^2=4+12i+9i^2=-5+12i$, then $-5+12i-4(2+3i)+13=-5+12i-8-12i+13=0$.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Complex solutions of a quadratic with real coefficients come in pairs that differ only in the sign of the $i$ part: $2+3i$ and $2-3i$. Such a pair is called **conjugates**. You use this idea again in Math 3.",
        },
      ],
    },
    {
      id: "choosing",
      title: "Choosing a method and worked examples",
      blocks: [
        {
          type: "table",
          headers: ["If the equation looks like", "Try", "Example"],
          rows: [
            ["a squared bracket, no separate $x$ term", "square roots", "$(x+1)^2=9$"],
            ["no constant term", "factor out $x$", "$x^2-7x=0$"],
            ["a trinomial with small whole numbers", "factoring", "$x^2+x-12=0$"],
            ["it does not factor, or you are not sure", "quadratic formula", "$3x^2+2x-4=0$"],
            ["you need the vertex form too", "completing the square", "$x^2-8x+3$"],
          ],
        },
        {
          type: "example",
          title: "Easy: no constant term",
          problem: "Solve $x^2-7x=0$.",
          steps: [
            { text: "Both terms contain $x$, so factor it out. This is a common factor.", math: "x(x-7)=0" },
            { text: "Use the zero product property: one factor is $0$.", math: "x=0\\quad\\text{or}\\quad x-7=0" },
            { text: "Solve the second by adding 7.", math: "x=0\\quad\\text{or}\\quad x=7" },
          ],
          answer: "$x=0$ or $x=7$. Do not divide both sides by $x$: that would lose the answer $x=0$.",
        },
        {
          type: "example",
          title: "Medium: rearrange first, then factor",
          problem: "Solve $x^2+x=12$.",
          steps: [
            { text: "The right side is not 0, so the zero product property cannot be used yet. Subtract 12 from both sides.", math: "x^2+x-12=0" },
            { text: "Find two numbers that multiply to $-12$ and add to $1$. Try $4$ and $-3$: $4\\cdot(-3)=-12$ and $4+(-3)=1$.", math: "(x+4)(x-3)=0" },
            { text: "Set each factor to 0 and solve.", math: "x+4=0\\Rightarrow x=-4,\\qquad x-3=0\\Rightarrow x=3" },
          ],
          answer: "$x=-4$ or $x=3$. Check $x=3$: $9+3=12$.",
        },
        {
          type: "example",
          title: "Hard: the formula with a complex answer",
          problem: "Solve $3x^2+2x+5=0$.",
          steps: [
            { text: "Read the coefficients and find the discriminant.", math: "a=3,\\ b=2,\\ c=5,\\quad D=2^2-4(3)(5)=4-60=-56" },
            { text: "$D<0$, so the answers are complex. Put the numbers into the formula.", math: "x=\\dfrac{-2\\pm\\sqrt{-56}}{6}" },
            { text: "Simplify $\\sqrt{-56}$. Pull out the largest perfect square: $56=4\\cdot14$, so $\\sqrt{56}=2\\sqrt{14}$. Then the root is $2i\\sqrt{14}$.", math: "\\sqrt{-56}=i\\sqrt{4\\cdot14}=2i\\sqrt{14}" },
            { text: "Put it back and divide every term of the top by 2, the common factor of $-2$, $2$ and $6$.", math: "x=\\dfrac{-2\\pm2i\\sqrt{14}}{6}=\\dfrac{-1\\pm i\\sqrt{14}}{3}" },
          ],
          answer: "$x=\\dfrac{-1+i\\sqrt{14}}{3}$ or $x=\\dfrac{-1-i\\sqrt{14}}{3}$.",
        },
        {
          type: "try",
          prompt: "Solve $x^2-7x+10=0$ by factoring.",
          hint: "Find two numbers that multiply to 10 and add to $-7$.",
          answer: "The numbers are $-2$ and $-5$, so $(x-2)(x-5)=0$ and $x=2$ or $x=5$.",
        },
        {
          type: "try",
          prompt: "Find the vertex of $y=x^2+6x+5$ and say whether it is a maximum or a minimum.",
          hint: "Use $h=-\\dfrac{b}{2a}$, then put $h$ back into the function.",
          answer: "$h=-\\dfrac{6}{2}=-3$ and $k=(-3)^2+6(-3)+5=9-18+5=-4$. The vertex is $(-3,-4)$. Since $a=1>0$ it opens up, so it is a minimum.",
        },
        {
          type: "try",
          prompt: "Use the discriminant to say how many real solutions $2x^2+3x+4=0$ has.",
          hint: "Here $a=2$, $b=3$, $c=4$.",
          answer: "$D=3^2-4(2)(4)=9-32=-23$. It is negative, so there are no real solutions (two complex solutions).",
        },
        {
          type: "try",
          prompt: "Solve $x^2+4=0$.",
          hint: "Subtract 4 from both sides, then take square roots. Use $\\sqrt{-4}=2i$.",
          answer: "$x^2=-4$, so $x=\\pm\\sqrt{-4}=\\pm2i$.",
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
            ["Solving $x^2-5x+6=2$ as $(x-2)(x-3)=2$, so $x=4$ and $x=5$", "The zero product property needs the other side to be 0.", "Subtract 2 first: $x^2-5x+4=0$, so $x=1$ or $x=4$."],
            ["$x^2=16$ so $x=4$", "$(-4)^2$ is also 16. You lose an answer.", "$x=\\pm4$"],
            ["Reading $y=(x+3)^2$ as vertex $(3,\\cdot)$", "The form has a minus: $x+3=x-(-3)$, so $h=-3$.", "Vertex $x$-coordinate is $-3$."],
            ["$x=\\dfrac{-b\\pm\\sqrt{D}}{2a}$ with only the root divided by $2a$", "The $2a$ divides the **whole** top.", "$\\dfrac{-b\\pm\\sqrt D}{2a}$"],
            ["Using $-b$ with $b=-3$ and writing $-3$", "The opposite of $-3$ is $+3$.", "$-b=-(-3)=3$"],
            ["Completing the square by adding to one side only", "The equation is no longer balanced.", "Add $\\left(\\frac b2\\right)^2$ to **both** sides."],
            ["Completing the square when $a\\neq1$ without dividing", "The pattern needs $x^2$ with coefficient 1.", "Divide every term by $a$ first."],
            ["$\\sqrt{-9}=-3$", "$(-3)^2=+9$, not $-9$.", "$\\sqrt{-9}=3i$"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Dividing both sides of $x^2=5x$ by $x$ gives $x=5$ and silently drops the answer $x=0$. Move everything to one side and factor: $x^2-5x=0$ gives $x(x-5)=0$, so $x=0$ or $x=5$.",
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
            "**Quadratic review (Unit 1):** you convert among standard, intercept and vertex form, and solve by factoring, completing the square, the formula and square roots. A rocket or ball height model asks for the maximum height (the vertex) and the landing time (the positive root).",
            "**Complex numbers (Unit 2):** solutions of the form $a+bi$ and their conjugates come straight from a negative discriminant.",
            "**Higher-degree polynomials (Unit 2):** x-intercepts are roots, and the same factoring and zero product ideas extend past degree 2.",
            "**Inverse functions and transformations:** the vertex form $a(x-h)^2+k$ is the basic curve $y=x^2$ moved $h$ units to the right (left if $h$ is negative) and $k$ units up (down if $k$ is negative), and undoing a quadratic (finding its inverse) only works if you keep one side of the vertex, and often needs completing the square.",
            "**Systems:** a line and a parabola can meet in 0, 1 or 2 points, which is a discriminant question.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Quadratic and parabola", "Highest power $x^2$; the graph is a U-shaped parabola. $a>0$ opens up, $a<0$ opens down.", "$y=-x^2+4$ opens down"],
      ["Vertex and axis", "Vertex $(h,k)$ with $h=-\\dfrac{b}{2a}$, $k=f(h)$. The axis of symmetry is $x=h$.", "$y=x^2-2x-3$: vertex $(1,-4)$"],
      ["Intercepts", "y-intercept is $(0,c)$. x-intercepts are the solutions of $ax^2+bx+c=0$.", "$(0,-3)$; $x=-1,3$"],
      ["Three forms", "Standard $ax^2+bx+c$, vertex $a(x-h)^2+k$, factored $a(x-p)(x-q)$.", "$(x-1)^2-4=(x+1)(x-3)$"],
      ["Factoring", "Write as a product equal to 0, then set each factor to 0.", "$x^2-5x+6=0$: $x=2,3$"],
      ["Square roots", "$u^2=k$ gives $u=\\pm\\sqrt k$; keep both signs.", "$(x-2)^2=16$: $x=6,-2$"],
      ["Completing the square", "Add $\\left(\\dfrac b2\\right)^2$ to both sides when $a=1$.", "$x^2+6x+2=0$: $x=-3\\pm\\sqrt7$"],
      ["Quadratic formula", "$x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ always works.", "$2x^2-3x-5=0$: $x=\\frac52,-1$"],
      ["Discriminant", "$D>0$: two real; $D=0$: one real; $D<0$: two complex.", "$x^2+2x+5$: $D=-16$"],
      ["Imaginary unit", "$i^2=-1$, $\\sqrt{-k}=i\\sqrt k$; complex numbers are $a+bi$.", "$x^2+4=0$: $x=\\pm2i$"],
    ],
    caption: "Always set the equation equal to 0 before factoring or using the formula.",
  },
  practice: ["f.factoring-basics.solve-by-factoring", "f.factoring-basics.trinomial"],
};
