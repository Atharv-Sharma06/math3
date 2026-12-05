import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-lines",
  unitId: "f",
  title: "Slope and Equations of Lines",
  subtitle: "How steep a line is, and the ways to write its equation.",
  bigIdea:
    "A straight line has one number that tells you how steep it is, called its **slope**. Once you know the slope and one point, you can write an equation for the whole line in any of three forms. Math 3 starts with lines in Unit 1, and the same ideas of slope and rate of change come back in functions, systems of equations and geometry.",
  before: ["f-signed-arithmetic", "f-fractions", "f-solving-equations", "f-coordinate-plane"],
  videos: [
    {
      youtubeId: "jlkE4VCnhdE",
      title: "How To Find The Slope of a Line | Algebra",
      seconds: 611,
      why: "A video on finding the slope of a line. It goes with the sections **Slope: how steep a line is** and **The slope formula**. It covers slope only, so use these notes for the equation forms.",
    },
    {
      youtubeId: "qXX47hS2KLw",
      title: "Slope Intercept Form Y=mx+b | Algebra",
      seconds: 519,
      why: "A video on slope-intercept form. It goes with the section **Slope-intercept form: y = mx + b**.",
    },
    {
      youtubeId: "yoHs1h5qtuQ",
      title: "Point Slope Form - Basic Introduction - Algebra",
      seconds: 773,
      why: "A video introducing point-slope form. It goes with the section **Point-slope form and standard form**. For standard form and for parallel and perpendicular lines, use these notes.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a line is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a hill. Some hills rise gently and some are steep. A road sign might say \"6% grade\" to tell drivers how steep the road is. Math has the same idea for a **line** drawn on a graph. One number says how much the line goes up or down as you move to the right.",
        },
        {
          type: "list",
          items: [
            "A **line** is a straight path that never bends. It goes on forever in both directions.",
            "The number that says how steep it is, and which way it tilts, is the **slope**.",
            "An **equation of a line** is a rule that is true for every point on the line, and false for every point off it.",
            "Many real situations change at a steady rate: a phone plan that costs the same per month, or a plant that grows the same number of inches each week. A line models them.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will write lines in Unit 1, solve systems where two lines cross, and use slopes to test whether sides of a shape are parallel or perpendicular. This page builds each tool from the start. You should already be comfortable with negative numbers, fractions, solving simple equations and plotting points $(x,y)$.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Ordered pair",
          meaning: "Two numbers in parentheses, $(x,y)$, that locate a point. The first number says how far to go right (or left if negative). The second says how far to go up (or down if negative).",
          example: "$(3,-2)$ is 3 to the right and 2 down from the origin.",
        },
        {
          type: "term",
          term: "Axis and origin",
          meaning: "The **x-axis** is the flat number line across the graph. The **y-axis** is the upright number line. They cross at the **origin**, the point $(0,0)$.",
          example: "The point $(0,5)$ is on the y-axis, 5 steps above the origin.",
        },
        {
          type: "term",
          term: "Substitute (plug in)",
          meaning: "To **substitute** means to replace a letter with a number. Then you work out the result.",
          example: "In $y=2x+1$, substitute $x=3$ to get $y=2(3)+1=7$.",
        },
        {
          type: "term",
          term: "Distribute",
          meaning: "To **distribute** means to multiply the number outside parentheses by each term inside.",
          example: "$2(x+3)=2x+6$.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter that stands for a number that can change or is not known yet.",
          example: "In $y=2x+1$, the letters $x$ and $y$ are variables. If $x=3$, then $y=7$.",
        },
        {
          type: "term",
          term: "Rise and run",
          meaning: "To get from one point on a line to another, you move sideways and then up or down. The sideways move is the **run**. The up or down move is the **rise**. Up is positive, down is negative. Right is positive, left is negative.",
          example: "From $(1,2)$ to $(4,8)$: run $=4-1=3$ and rise $=8-2=6$.",
        },
        {
          type: "term",
          term: "Slope",
          meaning: "How steep a line is. It is the rise divided by the run. The letter $m$ is the usual name for it.",
          example: "A line that rises 6 while it runs 3 has slope $\\dfrac{6}{3}=2$.",
        },
        {
          type: "term",
          term: "Rate of change",
          meaning: "How much one quantity changes for each 1 unit change in another. For a line it is the same thing as slope, and it comes with units.",
          example: "A saver adds 20 dollars every week. The rate of change is 20 dollars per week.",
        },
        {
          type: "term",
          term: "Intercept",
          meaning: "A point where the line crosses an axis. The **y-intercept** is where it crosses the vertical axis, so $x=0$ there. The **x-intercept** is where it crosses the horizontal axis, so $y=0$ there.",
          example: "The line $y=2x-4$ crosses the y-axis at $(0,-4)$ and the x-axis at $(2,0)$.",
        },
        {
          type: "term",
          term: "Reciprocal and negative reciprocal",
          meaning: "The **reciprocal** of a fraction is the fraction flipped upside down. The **negative reciprocal** is the flipped fraction with its sign changed.",
          example: "The reciprocal of $\\dfrac23$ is $\\dfrac32$. The negative reciprocal of $\\dfrac23$ is $-\\dfrac32$. The negative reciprocal of $5$ (which is $\\dfrac51$) is $-\\dfrac15$.",
        },
      ],
    },
    {
      id: "slope",
      title: "Slope: how steep a line is",
      blocks: [
        {
          type: "text",
          text: "Look at the picture first. Pick any two points on a line. Walk from the left point to the right point by going across (the run) and then up (the rise). The ratio of those two moves is the same for every pair of points on the same line. That fixed ratio is what makes it a line.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-2, 5],
              y: [-3, 5],
              curves: [
                { kind: "fn", expr: "2*x-1", domain: [-1, 3], tone: "accent", label: "y = 2x - 1" },
                { kind: "segment", from: [0, -1], to: [2, -1], tone: "success", dashed: true },
                { kind: "segment", from: [2, -1], to: [2, 3], tone: "danger", dashed: true },
              ],
              points: [
                { x: 0, y: -1, label: "(0, -1)", tone: "accent" },
                { x: 2, y: 3, label: "(2, 3)", tone: "accent" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "From $(0,-1)$ to $(2,3)$ the run is 2 (green, across) and the rise is 4 (red, up). The slope is $\\dfrac{4}{2}=2$. Any other two points on this line also give 2.",
          },
        },
        {
          type: "equation",
          name: "Slope as rise over run",
          latex: "m=\\dfrac{\\text{rise}}{\\text{run}}",
          inWords: "Slope equals the rise divided by the run.",
          symbols: [
            { symbol: "m", meaning: "The slope of the line. By convention the letter $m$ is used for slope." },
            { symbol: "\\text{rise}", meaning: "How far you move up (positive) or down (negative) between two points." },
            { symbol: "\\text{run}", meaning: "How far you move right (positive) or left (negative) between two points." },
            { symbol: "\\dfrac{\\ }{\\ }", meaning: "The fraction bar means divide: rise divided by run." },
          ],
          use: "Use it when you can see two points on a graph and count the squares between them. Read the points from left to right so the run is positive.",
          example: "Rise 4 and run 2 give $m=\\dfrac42=2$.",
        },
        {
          type: "text",
          text: "A slope of 2 means: for every 1 step to the right, the line goes up 2. A slope written as a fraction, such as $\\dfrac34$, means: for every 4 steps right, go up 3.",
        },
      ],
      subsections: [
        {
          id: "four-kinds",
          title: "Four kinds of slope",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-5, 5],
                  y: [-5, 5],
                  curves: [
                    { kind: "fn", expr: "x", domain: [-4, 4], tone: "success", label: "positive" },
                    { kind: "fn", expr: "-x", domain: [-4, 4], tone: "danger", label: "negative" },
                    { kind: "fn", expr: "3", domain: [-5, 5], tone: "accent", label: "zero" },
                  ],
                  vlines: [{ x: -3, tone: "warning", label: "vertical" }],
                  xLabel: "x",
                  yLabel: "y",
                },
                caption: "Read every line from left to right. Green goes up (positive slope). Red goes down (negative slope). The flat line has zero slope. The vertical line has no defined slope.",
              },
            },
            {
              type: "table",
              headers: ["Slope", "Direction reading left to right", "Example equation", "Rise and run"],
              rows: [
                ["**Positive** ($m>0$)", "goes up", "$y=2x+1$", "rise and run have the same sign"],
                ["**Negative** ($m<0$)", "goes down", "$y=-x+3$", "rise and run have opposite signs"],
                ["**Zero** ($m=0$)", "flat, horizontal", "$y=3$", "rise is 0, run is not 0"],
                ["**Not defined**", "straight up and down, vertical", "$x=-3$", "run is 0, so you would divide by 0"],
              ],
              caption: "A bigger number without its sign, such as 5 compared with 1, means a steeper line.",
            },
            {
              type: "callout",
              tone: "why",
              text: "A vertical line has run 0. Slope is rise divided by run, and dividing by 0 has no answer. That is why its slope is called **not defined**, which is different from **zero**. A flat line has rise 0, and $\\dfrac{0}{\\text{run}}=0$ is a perfectly good number.",
            },
          ],
        },
      ],
    },
    {
      id: "slope-formula",
      title: "The slope formula",
      blocks: [
        {
          type: "text",
          text: "Counting squares only works when the graph is drawn for you. If you are given two points as numbers, you can compute the rise and run by subtracting. The rise is the change in $y$. The run is the change in $x$. To label the points, we write small numbers called **subscripts** below the letters: $(x_1,y_1)$ is the first point and $(x_2,y_2)$ is the second. The subscripts are labels, not multipliers.",
        },
        {
          type: "equation",
          name: "Slope formula",
          latex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
          inWords: "Slope equals the second y minus the first y, all divided by the second x minus the first x.",
          symbols: [
            { symbol: "m", meaning: "The slope." },
            { symbol: "(x_1,y_1)", meaning: "The first point. The small 1 is a label that says \"first\", not a number to multiply." },
            { symbol: "(x_2,y_2)", meaning: "The second point. The small 2 says \"second\"." },
            { symbol: "y_2-y_1", meaning: "The change in $y$ from the first point to the second. It is the rise." },
            { symbol: "x_2-x_1", meaning: "The change in $x$ from the first point to the second. It is the run. It cannot be 0." },
          ],
          use: "Use it with any two points on a line, a table or a graph. Subtract in the **same order** on the top and the bottom. The answer does not depend on which point you call first. It requires $x_1\\neq x_2$ (otherwise the line is vertical).",
          example: "Points $(2,5)$ and $(6,3)$. Let $(x_1,y_1)=(2,5)$ and $(x_2,y_2)=(6,3)$. Then $m=\\dfrac{3-5}{6-2}=\\dfrac{-2}{4}=-\\dfrac12$.",
          formulaId: "u1.slope",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Keep the order the same on top and bottom. If you do $y_2-y_1$ on top but $x_1-x_2$ on the bottom, the sign of your answer flips. For the points above, $\\dfrac{3-5}{2-6}=\\dfrac{-2}{-4}=+\\dfrac12$ is **wrong**. Also, put rise on top. $\\dfrac{x_2-x_1}{y_2-y_1}$ is run over rise, which is not the slope.",
        },
        {
          type: "example",
          title: "Slope through two points with negative numbers",
          problem: "Find the slope of the line through $(-2,7)$ and $(4,-5)$.",
          steps: [
            { text: "Name the points. Choose the first point to be $(-2,7)$ and the second to be $(4,-5)$. Naming them lets you plug in without mixing up the order.", math: "(x_1,y_1)=(-2,7),\\ (x_2,y_2)=(4,-5)" },
            { text: "Write the slope formula, so you can see where each number goes.", math: "m=\\dfrac{y_2-y_1}{x_2-x_1}" },
            { text: "Plug in. Put parentheses around each number so the negative signs are not lost.", math: "m=\\dfrac{(-5)-(7)}{(4)-(-2)}" },
            { text: "Simplify the top. Subtracting 7 from $-5$ moves you 7 more to the left of $-5$.", math: "-5-7=-12" },
            { text: "Simplify the bottom. Subtracting a negative is the same as adding: $4-(-2)=4+2$.", math: "4-(-2)=6" },
            { text: "Divide. $-12\\div6=-2$.", math: "m=\\dfrac{-12}{6}=-2" },
          ],
          answer: "$m=-2$. The line goes down 2 for every 1 step right. Check by swapping the order: $\\dfrac{7-(-5)}{-2-4}=\\dfrac{12}{-6}=-2$.",
        },
        {
          type: "text",
          text: "Slope is also a **rate of change**. If a table or word problem gives you two data points, the slope tells you how fast the quantity changes, with units of \"$y$-units per $x$-unit\".",
        },
        {
          type: "example",
          title: "Slope as a rate of change",
          problem: "A student has 50 dollars saved after 2 weeks and 110 dollars saved after 5 weeks. Find the rate of change in dollars per week.",
          steps: [
            { text: "Each data point is (weeks, dollars). The input $x$ is the number of weeks, and the output $y$ is the dollars saved.", math: "(x_1,y_1)=(2,50),\\ (x_2,y_2)=(5,110)" },
            { text: "Find the change in dollars (the rise): $110-50=60$.", math: "y_2-y_1=60" },
            { text: "Find the change in weeks (the run): $5-2=3$.", math: "x_2-x_1=3" },
            { text: "Divide the change in dollars by the change in weeks.", math: "m=\\dfrac{60}{3}=20" },
          ],
          answer: "$m=20$ dollars per week. The student saves 20 dollars each week.",
        },
      ],
    },
    {
      id: "slope-intercept",
      title: "Slope-intercept form: y = mx + b",
      blocks: [
        {
          type: "text",
          text: "An equation of a line connects $x$ and $y$. The most useful form shows the slope and the y-intercept directly. Start at the y-intercept, then use the slope to step along the line.",
        },
        {
          type: "equation",
          name: "Slope-intercept form",
          latex: "y = mx + b",
          inWords: "y equals m times x, plus b.",
          symbols: [
            { symbol: "y", meaning: "The up-and-down coordinate of any point on the line." },
            { symbol: "x", meaning: "The left-and-right coordinate of the same point." },
            { symbol: "m", meaning: "The slope. Writing $mx$ side by side means $m$ times $x$." },
            { symbol: "b", meaning: "The y-intercept value: the $y$ where the line crosses the y-axis, so the point is $(0,b)$. Put $x=0$ to see it: $y=m\\cdot0+b=b$." },
          ],
          use: "Use it to graph a line quickly, or to write the line once you know the slope and the starting value $b$. To find $b$ from a known point, substitute the point and solve.",
          example: "$y=3x-7$ has slope $m=3$ and y-intercept $b=-7$, so it crosses the y-axis at $(0,-7)$. At $x=2$: $y=3(2)-7=6-7=-1$.",
          formulaId: "u1.slope-intercept",
        },
        {
          type: "text",
          text: "If the number in front of $x$ is not written, as in $y=x+4$, it is 1. If there is no $x$ term, as in $y=3$, the slope is 0.",
        },
      ],
      subsections: [
        {
          id: "graph-from-form",
          title: "Method: graph a line from y = mx + b",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Read $m$ and $b$ from the equation.",
                "Plot the y-intercept $(0,b)$. This is your starting point.",
                "Write the slope as a fraction $\\dfrac{\\text{rise}}{\\text{run}}$. A whole number $m$ is $\\dfrac{m}{1}$. A negative slope puts the minus sign on the rise.",
                "From the starting point, move the rise (up if positive, down if negative), then move the run to the right. Plot that point.",
                "Repeat once or twice, then draw a straight line through the points.",
              ],
            },
            {
              type: "example",
              title: "Graph $y=\\tfrac{2}{3}x-1$",
              problem: "Find three points on $y=\\dfrac23x-1$ and describe the graph.",
              steps: [
                { text: "Compare with $y=mx+b$. The number in front of $x$ is the slope and the last number is $b$.", math: "m=\\dfrac23,\\ b=-1" },
                { text: "The y-intercept is $(0,b)$, so plot $(0,-1)$ as the starting point.", math: "(0,-1)" },
                { text: "The slope $\\dfrac23$ means rise 2, run 3. From $(0,-1)$ go up 2 and right 3.", math: "(0+3,\\,-1+2)=(3,1)" },
                { text: "Repeat the same move from $(3,1)$ to get a third point.", math: "(3+3,\\,1+2)=(6,3)" },
                { text: "Check one point in the equation, so you know the steps were right. At $x=3$: $y=\\dfrac23(3)-1=2-1=1$, which matches $(3,1)$.", math: "\\dfrac23(3)-1=1" },
              ],
              answer: "A line through $(0,-1)$, $(3,1)$ and $(6,3)$. It slopes up to the right.",
            },
          ],
        },
        {
          id: "find-b",
          title: "Method: find the equation from a slope and a point",
          blocks: [
            {
              type: "text",
              text: "If you know $m$ and one point $(x,y)$ on the line, put them into $y=mx+b$ and solve for $b$. That works because the point must make the equation true.",
            },
            {
              type: "example",
              title: "Write the line with slope 3 through $(4,5)$",
              problem: "Write the equation of the line with slope 3 that passes through $(4,5)$.",
              steps: [
                { text: "Start with the form and plug in the slope.", math: "y=3x+b" },
                { text: "The point $(4,5)$ is on the line, so $x=4$ and $y=5$ must work. Substitute them.", math: "5=3(4)+b" },
                { text: "Multiply $3\\cdot4=12$.", math: "5=12+b" },
                { text: "Solve for $b$ by undoing the addition: subtract 12 from both sides.", math: "b=5-12=-7" },
                { text: "Write the full equation with $m=3$ and $b=-7$.", math: "y=3x-7" },
              ],
              answer: "$y=3x-7$. Check: at $x=4$, $y=3(4)-7=5$.",
            },
          ],
        },
      ],
    },
    {
      id: "point-slope-standard",
      title: "Point-slope form and standard form",
      blocks: [
        {
          type: "text",
          text: "Two more forms are used a lot. Each is the best choice in a different situation.",
        },
      ],
      subsections: [
        {
          id: "point-slope",
          title: "Point-slope form",
          blocks: [
            {
              type: "text",
              text: "Take any point $(x,y)$ on the line and a known point $(x_1,y_1)$ on it. The slope between them is $\\dfrac{y-y_1}{x-x_1}=m$. Multiply both sides by $x-x_1$ and you get the form below. It skips the step of solving for $b$.",
            },
            {
              type: "equation",
              name: "Point-slope form",
              latex: "y - y_1 = m(x - x_1)",
              inWords: "y minus y-one equals m times the quantity x minus x-one.",
              symbols: [
                { symbol: "x,\\ y", meaning: "Variables that stand for the coordinates of any point on the line." },
                { symbol: "(x_1,y_1)", meaning: "One specific point you know on the line. The numbers go here and stay fixed." },
                { symbol: "m", meaning: "The slope of the line." },
                { symbol: "m(x-x_1)", meaning: "The slope times the whole bracket. The parentheses mean $m$ multiplies both $x$ and $x_1$ when you remove them." },
              ],
              use: "Use it when you know a point and the slope, or two points (find $m$ first, then use either point). Then rewrite as $y=mx+b$ if you want.",
              example: "Slope 2 through $(3,-1)$: $y-(-1)=2(x-3)$, which is $y+1=2(x-3)$.",
              formulaId: "u1.point-slope",
            },
            {
              type: "callout",
              tone: "warning",
              text: "The coordinates of the point are subtracted, so watch their signs. For the point $(3,-1)$, the $y$ side is $y-(-1)$, which becomes $y+1$. Do not write $y-1$. For a point with $x_1=-2$, write $x+2$.",
            },
            {
              type: "example",
              title: "Two points to slope-intercept form",
              problem: "Write the equation of the line through $(-1,5)$ and $(3,-3)$ in the form $y=mx+b$.",
              steps: [
                { text: "Find the slope first. Subtract in the same order on top and bottom.", math: "m=\\dfrac{-3-5}{3-(-1)}" },
                { text: "Simplify. The top is $-3-5=-8$ and the bottom is $3+1=4$.", math: "m=\\dfrac{-8}{4}=-2" },
                { text: "Use point-slope form with the point $(-1,5)$. Subtracting $-1$ makes a plus sign.", math: "y-5=-2\\,(x+1)" },
                { text: "Distribute the $-2$ to both terms inside the parentheses: $-2\\cdot x=-2x$ and $-2\\cdot1=-2$.", math: "y-5=-2x-2" },
                { text: "Add 5 to both sides to get $y$ alone.", math: "y=-2x-2+5=-2x+3" },
                { text: "Check with the other point $(3,-3)$: $-2(3)+3=-6+3=-3$.", math: "-2(3)+3=-3" },
              ],
              answer: "$y=-2x+3$. The slope is $-2$ and the y-intercept is $(0,3)$.",
            },
          ],
        },
        {
          id: "standard-form",
          title: "Standard form and intercepts",
          blocks: [
            {
              type: "text",
              text: "In **standard form** both $x$ and $y$ sit on the left and a plain number sits on the right. Teachers prefer whole numbers for $A$, $B$ and $C$. It is the easiest form for finding the intercepts.",
            },
            {
              type: "equation",
              name: "Standard form of a line",
              latex: "Ax + By = C",
              inWords: "A times x, plus B times y, equals C.",
              symbols: [
                { symbol: "A", meaning: "The number multiplying $x$. A fixed number." },
                { symbol: "B", meaning: "The number multiplying $y$. A fixed number. $A$ and $B$ are not both 0." },
                { symbol: "C", meaning: "The number on the right side, a fixed number." },
                { symbol: "x,\\ y", meaning: "The variables, the coordinates of any point on the line." },
              ],
              use: "Use it to find intercepts and when solving systems of equations. To find the slope, solve for $y$ and read $m$.",
              example: "$3x+4y=12$ has $A=3$, $B=4$, $C=12$.",
              formulaId: "u1.standard-form-line",
            },
            {
              type: "text",
              text: "**To find the x-intercept**, set $y=0$ (the point is on the x-axis) and solve for $x$. **To find the y-intercept**, set $x=0$ and solve for $y$. For $3x+4y=12$: with $y=0$, $3x=12$ so $x=4$, giving $(4,0)$. With $x=0$, $4y=12$ so $y=3$, giving $(0,3)$.",
            },
            {
              type: "equation",
              name: "Slope from standard form",
              latex: "m=-\\dfrac{A}{B}\\quad (B\\neq 0)",
              inWords: "The slope equals negative A over B.",
              symbols: [
                { symbol: "m", meaning: "The slope of the line $Ax+By=C$." },
                { symbol: "A", meaning: "The number multiplying $x$." },
                { symbol: "B", meaning: "The number multiplying $y$. It cannot be 0, since 0 gives a vertical line." },
                { symbol: "-", meaning: "The minus sign comes from moving $Ax$ to the other side of the equation." },
              ],
              use: "Use it as a shortcut to read the slope. It comes from solving $By=-Ax+C$ for $y$, which is $y=-\\dfrac{A}{B}x+\\dfrac{C}{B}$.",
              example: "For $3x+4y=12$: $m=-\\dfrac34$. Check: $4y=-3x+12$, so $y=-\\dfrac34x+3$.",
            },
            {
              type: "example",
              title: "Slope and intercepts from standard form",
              problem: "For $5x-3y=12$, find the slope, the y-intercept and the x-intercept.",
              steps: [
                { text: "Solve for $y$. First subtract $5x$ from both sides so only the $y$ term stays on the left.", math: "-3y=-5x+12" },
                { text: "Divide **every** term by $-3$. Dividing $-5x$ by $-3$ gives $\\tfrac53x$, and $12\\div(-3)=-4$.", math: "y=\\dfrac53x-4" },
                { text: "Read $m$ and $b$. The slope is $\\dfrac53$ and the y-intercept is $(0,-4)$.", math: "m=\\dfrac53,\\ (0,-4)" },
                { text: "For the x-intercept, put $y=0$ in the original equation. Then $5x=12$.", math: "5x-3(0)=12" },
                { text: "Divide both sides by 5.", math: "x=\\dfrac{12}{5}" },
              ],
              answer: "Slope $\\dfrac53$, y-intercept $(0,-4)$, x-intercept $\\left(\\dfrac{12}{5},0\\right)$, which is $(2.4,0)$.",
            },
          ],
        },
        {
          id: "compare-forms",
          title: "Which form to use",
          blocks: [
            {
              type: "table",
              headers: ["Form", "Equation", "Shows right away", "Best for"],
              rows: [
                ["**Slope-intercept**", "$y=mx+b$", "slope $m$ and y-intercept $b$", "graphing, and writing from a slope and starting value"],
                ["**Point-slope**", "$y-y_1=m(x-x_1)$", "slope $m$ and a point $(x_1,y_1)$", "writing a line from a point and a slope, or from two points"],
                ["**Standard**", "$Ax+By=C$", "nothing directly (set a variable to 0 for the intercepts)", "intercepts, and systems of equations"],
              ],
              caption: "All three describe the same line. You can convert between them by rearranging the equation.",
            },
            {
              type: "text",
              text: "Two special lines have their own simple forms. A **horizontal line** has slope 0 and equation $y=k$, such as $y=3$. A **vertical line** has slope that is not defined and equation $x=h$, such as $x=-3$. Here $k$ and $h$ are fixed numbers.",
            },
          ],
        },
      ],
    },
    {
      id: "parallel-perpendicular",
      title: "Parallel and perpendicular lines",
      blocks: [
        {
          type: "term",
          term: "Parallel lines",
          meaning: "Two different lines in the same flat plane that never meet. They keep the same distance apart because they tilt the same way.",
          example: "$y=2x+1$ and $y=2x-5$ are parallel.",
        },
        {
          type: "term",
          term: "Perpendicular lines",
          meaning: "Lines that cross at a right angle, an angle of 90 degrees, like the corner of a page.",
          example: "$y=2x$ and $y=-\\tfrac12x$ are perpendicular.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-5, 5],
              y: [-5, 5],
              curves: [
                { kind: "fn", expr: "2*x", domain: [-2.5, 2.5], tone: "accent", label: "y = 2x" },
                { kind: "fn", expr: "2*x-3", domain: [-0.9, 2.5], tone: "success", label: "y = 2x - 3" },
                { kind: "fn", expr: "-0.5*x", domain: [-4.5, 4.5], tone: "danger", label: "y = -x/2" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "The blue and green lines have the same slope 2, so they are parallel. The red line has slope $-\\tfrac12$, the negative reciprocal of 2, so it meets the blue line at a right angle.",
          },
        },
        {
          type: "equation",
          name: "Parallel and perpendicular slopes",
          latex: "\\text{parallel: } m_1 = m_2 \\qquad \\text{perpendicular: } m_1 m_2 = -1",
          inWords: "Parallel lines have equal slopes. Perpendicular lines have slopes whose product is negative one, which means each slope is the negative reciprocal of the other.",
          symbols: [
            { symbol: "m_1", meaning: "The slope of the first line. The small 1 is a label." },
            { symbol: "m_2", meaning: "The slope of the second line." },
            { symbol: "m_1m_2", meaning: "The two slopes multiplied together." },
            { symbol: "-1", meaning: "The product of perpendicular slopes. It means one slope is positive, one is negative, and they are flips of each other." },
          ],
          use: "Use it when a problem says \"parallel to\" or \"perpendicular to\" a given line. Perpendicular: the rule needs both slopes to exist. A horizontal line and a vertical line are perpendicular even though $m_1m_2$ cannot be computed for the vertical one.",
          example: "A line with $m_1=\\dfrac23$: a parallel line has $m_2=\\dfrac23$. A perpendicular line has $m_2=-\\dfrac32$, and $\\dfrac23\\cdot\\left(-\\dfrac32\\right)=-1$.",
          formulaId: "u1.parallel-perpendicular",
        },
        {
          type: "example",
          title: "Parallel and perpendicular lines through a point",
          problem: "A line is $2x+3y=6$. Write the equation of the line through $(3,-1)$ that is parallel to it, and the line through $(4,5)$ that is perpendicular to it.",
          steps: [
            { text: "Find the slope of the given line. Use $m=-\\dfrac{A}{B}$ with $A=2$ and $B=3$. (Or solve for $y$: $3y=-2x+6$, so $y=-\\dfrac23x+2$.)", math: "m=-\\dfrac23" },
            { text: "A parallel line has the same slope, $-\\dfrac23$. Use point-slope form with the point $(3,-1)$.", math: "y-(-1)=-\\dfrac23(x-3)" },
            { text: "Distribute: $-\\dfrac23\\cdot x=-\\dfrac23x$ and $-\\dfrac23\\cdot(-3)=+2$.", math: "y+1=-\\dfrac23x+2" },
            { text: "Subtract 1 from both sides.", math: "y=-\\dfrac23x+1" },
            { text: "A perpendicular line has the negative reciprocal slope. Flip $-\\dfrac23$ to get $-\\dfrac32$, then change the sign to get $\\dfrac32$. Check: $-\\dfrac23\\cdot\\dfrac32=-1$.", math: "m=\\dfrac32" },
            { text: "Use point-slope form with the point $(4,5)$.", math: "y-5=\\dfrac32(x-4)" },
            { text: "Distribute: $\\dfrac32\\cdot4=6$. Then add 5 to both sides.", math: "y=\\dfrac32x-6+5=\\dfrac32x-1" },
          ],
          answer: "Parallel: $y=-\\dfrac23x+1$. Perpendicular: $y=\\dfrac32x-1$. Check: $(3,-1)$ gives $-2+1=-1$, and $(4,5)$ gives $6-1=5$.",
        },
      ],
    },
    {
      id: "method",
      title: "Step-by-step: which tool to reach for",
      blocks: [
        {
          type: "table",
          headers: ["You are given", "Do this", "Result"],
          rows: [
            ["Two points", "Use $m=\\dfrac{y_2-y_1}{x_2-x_1}$, then point-slope with either point", "equation in point-slope form, rearranged to $y=mx+b$"],
            ["A slope and a point", "Use point-slope, or put the point in $y=mx+b$ to find $b$", "$y=mx+b$"],
            ["A graph", "Read the y-intercept, then count rise over run", "$m$ and $b$, so $y=mx+b$"],
            ["Standard form", "Solve for $y$, or use $m=-\\dfrac AB$. Set a variable to 0 for intercepts", "slope and both intercepts"],
            ["\"Parallel to\" a line", "Same slope", "$m_2=m_1$"],
            ["\"Perpendicular to\" a line", "Flip the fraction and change the sign", "$m_2=-\\dfrac{1}{m_1}$"],
          ],
        },
        {
          type: "example",
          title: "A line from a word problem",
          problem: "A gym charges a sign-up fee plus a monthly price. After 2 months you have paid 50 dollars in total, and after 5 months, 110 dollars. Write an equation for the total cost $y$ after $x$ months.",
          steps: [
            { text: "Two (months, dollars) points are given. Find the slope between $(2,50)$ and $(5,110)$.", math: "m=\\dfrac{110-50}{5-2}=\\dfrac{60}{3}=20" },
            { text: "The slope 20 is the monthly price: 20 dollars for each extra month. Now start with $y=20x+b$.", math: "y=20x+b" },
            { text: "Use the point $(2,50)$ to find $b$.", math: "50=20(2)+b" },
            { text: "Multiply $20\\cdot2=40$, then subtract 40 from both sides.", math: "b=50-40=10" },
            { text: "Write the equation. The $b$ is the cost at $x=0$ months, the sign-up fee of 10 dollars.", math: "y=20x+10" },
            { text: "Check with the other point: $20(5)+10=110$.", math: "20(5)+10=110" },
          ],
          answer: "$y=20x+10$: a 10 dollar fee plus 20 dollars per month.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Practice, easy to hard",
      blocks: [
        {
          type: "try",
          prompt: "Find the slope of the line through $(1,2)$ and $(4,8)$.",
          hint: "Rise is $8-2$. Run is $4-1$.",
          answer: "$m=\\dfrac{8-2}{4-1}=\\dfrac63=2$.",
        },
        {
          type: "try",
          prompt: "Give the slope and y-intercept of $y=-\\dfrac12x+4$, and say whether the line goes up or down from left to right.",
          hint: "Compare it with $y=mx+b$.",
          answer: "$m=-\\dfrac12$ and $b=4$, so the y-intercept is $(0,4)$. The slope is negative, so the line goes down from left to right.",
        },
        {
          type: "try",
          prompt: "Write the equation of the line with slope $-3$ through $(2,1)$ in $y=mx+b$ form.",
          hint: "Use $1=-3(2)+b$ and solve for $b$.",
          answer: "$1=-6+b$, so $b=7$. The line is $y=-3x+7$.",
        },
        {
          type: "try",
          prompt: "Find the intercepts of $4x+2y=8$ and its slope.",
          hint: "Set $y=0$ for the x-intercept and $x=0$ for the y-intercept. The slope is $-\\dfrac AB$.",
          answer: "With $y=0$: $4x=8$, so $x=2$, giving $(2,0)$. With $x=0$: $2y=8$, so $y=4$, giving $(0,4)$. Slope $=-\\dfrac42=-2$.",
        },
        {
          type: "try",
          prompt: "Find the slope of a line perpendicular to $y=\\dfrac45x-3$, then write the equation of the line with that slope through $(0,2)$.",
          hint: "Flip $\\dfrac45$ and change the sign. The point $(0,2)$ is on the y-axis, so you can read $b$.",
          answer: "The negative reciprocal of $\\dfrac45$ is $-\\dfrac54$. The point $(0,2)$ is the y-intercept, so $b=2$ and the line is $y=-\\dfrac54x+2$.",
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
            ["$m=\\dfrac{x_2-x_1}{y_2-y_1}$", "That is run over rise. Slope is rise over run.", "$m=\\dfrac{y_2-y_1}{x_2-x_1}$"],
            ["$\\dfrac{y_2-y_1}{x_1-x_2}$", "Subtracting in opposite orders flips the sign.", "Same order on top and bottom."],
            ["Slope of a vertical line is 0", "Run is 0, so you divide by 0. It is not defined. Zero slope is the flat line.", "Vertical: not defined. Horizontal: 0."],
            ["Reading $b$ as the slope in $y=mx+b$", "The slope is the number multiplying $x$.", "In $y=3x-7$, $m=3$ and $b=-7$."],
            ["$y-1=2(x-3)$ for the point $(3,-1)$", "The sign of $y_1=-1$ was lost.", "$y-(-1)=y+1$, so $y+1=2(x-3)$."],
            ["Perpendicular slope of $\\dfrac23$ is $\\dfrac32$", "The flip is right but the sign must also change.", "$-\\dfrac32$"],
            ["Slope of $3x+4y=12$ is $3$", "$A$ is not the slope. Solve for $y$ first.", "$m=-\\dfrac34$"],
            ["Dividing only one term by $-3$ when solving for $y$", "Every term on the right side must be divided.", "$-3y=-5x+12$ gives $y=\\dfrac53x-4$."],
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
            "**Linear Review (Unit 1, Day 1):** writing lines in all three forms, and using parallel and perpendicular slopes. This page is the starting point.",
            "**Transformations and piecewise functions (Unit 1):** a line is the simplest function, and pieces of piecewise functions are often lines with a restricted $x$ range. Shifts and stretches change $b$ and $m$.",
            "**Systems of equations (Unit 1):** two lines on one graph. The point where they cross solves both equations. Standard form is convenient for elimination.",
            "**Inverse functions (Unit 1):** the inverse of a line swaps $x$ and $y$. For a line that is not horizontal, the graph is mirrored across $y=x$, and the slope becomes the reciprocal (a horizontal line has no inverse function).",
            "**Rate of change in later units:** the slope formula measures how fast a function changes between two inputs, even for curves. Geometry in Unit 5 uses slopes to prove sides are parallel or perpendicular.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Slope", "How steep a line is: rise over run", "rise 4, run 2: $m=2$"],
      ["Slope formula", "$m=\\dfrac{y_2-y_1}{x_2-x_1}$, same order top and bottom", "$(2,5),(6,3)$: $m=-\\dfrac12$"],
      ["Kinds of slope", "Positive goes up, negative goes down, horizontal is 0, vertical is not defined", "$y=3$ has $m=0$; $x=-3$ is not defined"],
      ["Rate of change", "Slope with units: change in $y$ per 1 change in $x$", "20 dollars per week"],
      ["Slope-intercept form", "$y=mx+b$: slope $m$, y-intercept $(0,b)$", "$y=3x-7$"],
      ["Point-slope form", "$y-y_1=m(x-x_1)$ from a point and a slope", "$y+1=2(x-3)$"],
      ["Standard form", "$Ax+By=C$; slope $-\\dfrac AB$; set $y=0$ or $x=0$ for the intercepts", "$3x+4y=12$: $(4,0)$, $(0,3)$, $m=-\\dfrac34$"],
      ["Parallel lines", "Same slope, $m_1=m_2$", "$y=2x+1$ and $y=2x-5$"],
      ["Perpendicular lines", "Negative reciprocal slopes, $m_1m_2=-1$", "$\\dfrac23$ and $-\\dfrac32$"],
    ],
    caption: "Every form describes the same straight line. The slope formula needs $x_1\\neq x_2$. The product rule for perpendicular slopes needs both slopes to exist.",
  },
  practice: ["u1.linear-forms.two-points", "u1.linear-forms.standard-form", "u1.linear-forms.parallel-perpendicular"],
};
