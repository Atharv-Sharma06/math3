import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u1-d1-linear-review",
  unitId: "u1",
  title: "Linear Review",
  subtitle: "Straight lines: how fast they change, where they start, and how to write them as equations.",
  bigIdea: r`A **linear function** changes by the same amount every time the input goes up by one. That steady change is the **slope**, and the starting value is the **y-intercept**. Once you know those two numbers you know the whole line, and you can write it, graph it, and use it to answer questions about real situations. Almost every later topic in this course starts from this idea.`,
  before: ["f-signed-arithmetic", "f-variables-expressions", "f-solving-equations", "f-coordinate-plane", "f-functions"],
  videos: [
    {
      youtubeId: "fyJAOD3X5tw",
      title: "How To Find The Slope and Y Intercept of a Line | Linear Equations - Algebra",
      seconds: 916,
      why: r`Shows how to find the slope and the y-intercept of a line from its equation. Watch it after **The words you need** and with **Slope-intercept form: y = mx + b**.`,
    },
    {
      youtubeId: "jlkE4VCnhdE",
      title: "How To Find The Slope of a Line | Algebra",
      seconds: 611,
      why: r`Shows how to find the slope of a line. Watch it with **The slope formula and the intercepts**.`,
    },
    {
      youtubeId: "y8rNfztyoyU",
      title: "How To Graph Linear Equations In Slope Intercept Form and Standard Form - Algebra",
      seconds: 645,
      why: r`Shows how to graph lines written in slope-intercept form and in standard form. Watch it with **Standard form and converting between forms**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a linear function is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Many things change at a steady pace. A phone plan that costs the same amount every month, a car driving at a fixed speed, or a worker who makes the same number of bracelets every hour all behave this way. A linear function is the math tool for these steady situations. In later units you will compare it with curved functions, so you need to know it well.`,
        },
        {
          type: "term",
          term: "Variable",
          meaning: r`A letter that stands for a number that can change. In this topic $x$ is the **input** (the number you choose) and $y$ is the **output** (the number you get).`,
          example: r`If $y = 2x + 3$ and you choose $x = 5$, then $y = 2(5) + 3 = 13$.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: r`A rule that gives exactly one output for each input. Function notation writes the output of a function named $f$ at input $x$ as $f(x)$. It is read "f of x", and it does **not** mean $f$ times $x$.`,
          example: r`If $B(t) = 0.3t + 12$, then $B(40)$ means "put $t = 40$ into the rule".`,
        },
        {
          type: "term",
          term: "Linear function",
          meaning: r`A function whose graph is a straight line. The input $x$ appears only to the first power (not $x^2$, not $\sqrt{x}$, and not in a denominator), and the output changes by the same amount for every 1-unit step in the input.`,
          example: r`$y = 2x + 3$ is linear. $y = x^2 - 4$ is not, because of the $x^2$.`,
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
          meaning: r`Two numbers written $(x, y)$ that name one point on a graph. The first number tells you how far to go left or right, and the second tells you how far to go up or down.`,
          example: r`$(4, -5)$ is the point 4 to the right and 5 down from the center $(0,0)$.`,
        },
        {
          type: "term",
          term: "Slope (rate of change)",
          meaning: r`How much $y$ changes for each 1-unit increase in $x$. A positive slope means the line goes up as you move right. A negative slope means it goes down. A slope of $0$ is a flat line.`,
          example: r`A slope of $2$ means $y$ goes up by 2 each time $x$ goes up by 1.`,
        },
        {
          type: "term",
          term: "y-intercept",
          meaning: r`The point where the line crosses the $y$-axis (the vertical number line). Every point on the $y$-axis has $x = 0$, so you find it by putting $0$ in for $x$. It is the **starting value** of the function. Write it as an ordered pair, such as $(0, 3)$.`,
        },
        {
          type: "term",
          term: "x-intercept",
          meaning: r`The point where the line crosses the $x$-axis (the horizontal number line). Every point on the $x$-axis has $y = 0$, so you find it by putting $0$ in for $y$. Write it as an ordered pair, such as $(2.4, 0)$.`,
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: r`The number multiplied by a variable. In $5x - 3y = 12$, the coefficient of $x$ is $5$ and the coefficient of $y$ is $-3$.`,
        },
        {
          type: "term",
          term: "Integer",
          meaning: r`A whole number, its negative, or zero: $\dots, -2, -1, 0, 1, 2, \dots$. Fractions and decimals are not integers.`,
          example: r`$5$, $-3$ and $0$ are integers. $2.4$ and $\tfrac{1}{2}$ are not.`,
        },
        {
          type: "term",
          term: "Ratio",
          meaning: r`One number divided by another, which compares two amounts. Here we compare how much $y$ changed to how much $x$ changed.`,
          example: r`If $y$ changes by 6 while $x$ changes by 3, the ratio is $\tfrac{6}{3} = 2$.`,
        },
        {
          type: "term",
          term: "Slope-intercept form and standard form",
          meaning: r`Two ways to write the same line. **Slope-intercept form** is $y = mx + b$, which shows the slope and y-intercept. **Standard form** is $Ax + By = C$, where $A$, $B$ and $C$ are integers, which makes the intercepts easy to find.`,
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: slope is rise over run",
      blocks: [
        {
          type: "text",
          text: r`Picture a line on a grid. Pick two points on it. Walking from the first point to the second, you move some distance sideways and some distance up or down.`,
        },
        {
          type: "list",
          items: [
            r`The sideways move is the **run** (the change in $x$). Right is positive, left is negative.`,
            r`The up or down move is the **rise** (the change in $y$). Up is positive, down is negative.`,
            r`**Slope = rise divided by run.** It tells you how many units the line climbs for each 1 unit you move right.`,
          ],
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-5, 6],
              y: [-7, 9],
              curves: [{ kind: "fn", expr: "-2*x+3", tone: "accent" }],
              points: [
                { x: -2, y: 7, label: "(-2, 7)" },
                { x: 4, y: -5, label: "(4, -5)" },
                { x: 0, y: 3, label: "(0, 3)", tone: "success" },
              ],
              caption: r`Going from $(-2, 7)$ to $(4, -5)$, the run is $4 - (-2) = 6$ and the rise is $-5 - 7 = -12$. The slope is $\frac{-12}{6} = -2$. The line crosses the y-axis at $(0, 3)$.`,
            },
            caption: r`The line goes down as you move right, so the slope is negative. The green point is the y-intercept.`,
          },
        },
        {
          type: "table",
          headers: ["Slope", "What the line does", "Example"],
          rows: [
            ["Positive", "Goes up from left to right", r`$m = 2$`],
            ["Negative", "Goes down from left to right", r`$m = -2$`],
            ["Zero", "Flat (horizontal)", r`$m = 0$, as in $y = 4$`],
            ["No slope", "Straight up and down (vertical)", r`$x = 3$ (no slope number)`],
          ],
          caption: "Four kinds of slope, compared.",
        },
        {
          type: "visual",
          visual: {
            kind: "graphing-calculator",
            props: { initial: ["0.3*x+12"] },
            caption: r`Try different slopes and intercepts, such as $y = 2x + 3$ or $y = -x + 5$. Watch the line pivot when the slope changes and slide up or down when the intercept changes.`,
          },
        },
      ],
    },
    {
      id: "is-it-linear",
      title: "Is it linear? Check a table or an equation",
      blocks: [
        {
          type: "text",
          text: r`There are two quick tests. Which one you use depends on whether you are given a table or an equation.`,
        },
      ],
      subsections: [
        {
          id: "linear-table",
          title: "From a table: the same ratio every time",
          blocks: [
            {
              type: "text",
              text: r`For each pair of neighboring rows, divide the change in $y$ by the change in $x$. The symbol $\Delta$ (the Greek capital letter delta) means "change in". If every ratio $\dfrac{\Delta y}{\Delta x}$ is the same number, the table is linear.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["$x$", "$0$", "$1$", "$3$", "$6$"],
                  rows: [
                    ["$y$", "$4$", "$6$", "$10$", "$16$"],
                    [r`$\Delta y / \Delta x$`, "", r`$\frac{2}{1} = 2$`, r`$\frac{4}{2} = 2$`, r`$\frac{6}{3} = 2$`],
                  ],
                  caption: "The x-steps are uneven (1, 2, 3), but every ratio is 2, so the table is linear.",
                },
                caption: "The x-steps are uneven (1, 2, 3), but every ratio is 2, so the table is linear.",
              },
            },
            {
              type: "callout",
              tone: "warning",
              text: r`A constant change in $y$ is not enough. If $y$ goes up by 2 each row while $x$ jumps by 1 and then by 3, the ratios are $\frac{2}{1} = 2$ and $\frac{2}{3}$. They differ, so the table is **not** linear. Always divide by the change in $x$.`,
            },
            {
              type: "table",
              headers: [r`$x$`, r`$y$`, r`$\Delta y / \Delta x$`, "Linear?"],
              rows: [
                [r`$0, 1, 2, 3$`, r`$3, 5, 7, 9$`, r`$2, 2, 2$`, "Yes"],
                [r`$0, 1, 2, 3$`, r`$1, 2, 4, 8$`, r`$1, 2, 4$`, "No (ratios keep changing)"],
                [r`$1, 2, 4, 5$`, r`$5, 8, 14, 17$`, r`$3, 3, 3$`, "Yes"],
              ],
              caption: "Three tables checked by dividing the change in y by the change in x.",
            },
          ],
        },
        {
          id: "linear-equation",
          title: "From an equation: x only to the first power",
          blocks: [
            {
              type: "text",
              text: r`Four words help here. An **exponent** is the small raised number that says how many times to multiply, so $x^2 = x \cdot x$ ("x squared"). A **square root** $\sqrt{x}$ is the number that multiplies by itself to give $x$. A **denominator** is the bottom of a fraction. "**First power**" means the variable has no exponent written (it is $x^1$).`,
            },
            {
              type: "list",
              items: [
                r`**Linear:** $y = 3x - 7$, $h(x) = 3 - \tfrac{x}{2}$, $2x + 5y = 10$. The variables are only multiplied by numbers and added or subtracted.`,
                r`**Not linear:** $y = x^2 - 4$ (squared), $y = \sqrt{x}$ (root), $y = \dfrac{1}{x}$ ($x$ in a denominator), $y = 2^x$ ($x$ in an exponent).`,
              ],
            },
            {
              type: "try",
              prompt: r`Is the table with $x = 1, 2, 4, 7$ and $y = 2, 5, 11, 20$ linear?`,
              hint: r`Find $\Delta y / \Delta x$ for each neighboring pair of rows.`,
              answer: r`The ratios are $\frac{5-2}{2-1} = 3$, $\frac{11-5}{4-2} = \frac{6}{2} = 3$ and $\frac{20-11}{7-4} = \frac{9}{3} = 3$. All equal 3, so it is linear.`,
            },
          ],
        },
      ],
    },
    {
      id: "slope-formula",
      title: "The slope formula and the intercepts",
      blocks: [
        {
          type: "text",
          text: r`Rise over run turns into a formula when you name the two points. Call the first point $(x_1, y_1)$ and the second $(x_2, y_2)$. The small numbers below the letters are **subscripts**. They are labels that mean "first" and "second", not multiplication.`,
        },
        {
          type: "equation",
          name: "Slope between two points",
          latex: r`m = \frac{y_2 - y_1}{x_2 - x_1}`,
          inWords: r`The slope equals the second y minus the first y, divided by the second x minus the first x.`,
          symbols: [
            { symbol: "m", meaning: r`the slope of the line (rise over run).` },
            { symbol: "(x_1, y_1)", meaning: r`the first point. $x_1$ is its x-coordinate and $y_1$ is its y-coordinate.` },
            { symbol: "(x_2, y_2)", meaning: r`the second point.` },
            { symbol: "y_2 - y_1", meaning: r`the change in $y$ (the rise). Subtract the first y from the second.` },
            { symbol: "x_2 - x_1", meaning: r`the change in $x$ (the run). Subtract the first x from the second, in the **same order**.` },
          ],
          use: r`Use it with any two points on a line, with two rows of a table, or with two points read from a graph. It needs $x_1 \neq x_2$, because dividing by 0 is not allowed. A vertical line has no slope (the slope is not defined).`,
          example: r`Points $(1, 5)$ and $(4, -1)$: $m = \dfrac{-1 - 5}{4 - 1} = \dfrac{-6}{3} = -2$.`,
          formulaId: "u1.slope",
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why does the formula work? Subtracting $y_1$ from $y_2$ measures how far up you went, and subtracting $x_1$ from $x_2$ measures how far right you went. Dividing rise by run tells you the rise for **one** unit of run. That is exactly the definition of slope. If you swap the points, both subtractions change sign, so the answer stays the same, but only if you swap **both**.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Use the same order on top and bottom. $\dfrac{y_2 - y_1}{x_1 - x_2}$ gives the opposite sign. Also keep rise over run: $\dfrac{x_2 - x_1}{y_2 - y_1}$ is upside down.`,
        },
      ],
      subsections: [
        {
          id: "finding-intercepts",
          title: "Finding the intercepts",
          blocks: [
            {
              type: "list",
              items: [
                r`**y-intercept:** put $x = 0$ in the equation and solve for $y$. The answer is the point $(0, \text{ that number})$.`,
                r`**x-intercept:** put $y = 0$ in the equation and solve for $x$. The answer is the point $(\text{that number}, 0)$.`,
              ],
            },
            {
              type: "text",
              text: r`Example with $y = -2x + 3$. For the y-intercept, $y = -2(0) + 3 = 3$, so the point is $(0, 3)$. For the x-intercept, set $0 = -2x + 3$. Subtract 3 from both sides to get $-3 = -2x$. Divide both sides by $-2$ to get $x = 1.5$, so the point is $(1.5, 0)$.`,
            },
            {
              type: "text",
              text: r`**From a table:** pick any two rows. Each row is a point $(x, y)$, so use the slope formula on them. In the table with $x = 0, 1, 3, 6$ and $y = 4, 6, 10, 16$, the rows $(0, 4)$ and $(1, 6)$ give $m = \frac{6 - 4}{1 - 0} = 2$. **From a graph:** pick two points that sit exactly on grid crossings, count the rise and the run, and divide. The y-intercept is where the line crosses the vertical axis.`,
            },
            {
              type: "try",
              prompt: r`Find the slope of the line through $(3, 2)$ and $(7, 10)$.`,
              hint: r`Rise is $10 - 2$. Run is $7 - 3$.`,
              answer: r`$m = \dfrac{10 - 2}{7 - 3} = \dfrac{8}{4} = 2$.`,
            },
          ],
        },
      ],
    },
    {
      id: "slope-intercept",
      title: "Slope-intercept form: y = mx + b",
      blocks: [
        {
          type: "text",
          text: r`Think of $y = mx + b$ as a story. You start at $b$ when $x = 0$. Then every 1 unit you move right, you add $m$. After $x$ steps you have added $m$ a total of $x$ times, which is $mx$.`,
        },
        {
          type: "equation",
          name: "Slope-intercept form",
          latex: r`y = mx + b`,
          inWords: r`y equals m times x plus b.`,
          symbols: [
            { symbol: "y", meaning: r`the output, the height of the line at a given $x$.` },
            { symbol: "x", meaning: r`the input.` },
            { symbol: "m", meaning: r`the slope. It is the number multiplied by $x$.` },
            { symbol: "b", meaning: r`the y-intercept: the value of $y$ when $x = 0$. The point is $(0, b)$.` },
            { symbol: "mx", meaning: r`$m$ times $x$. It is the total change from the starting value.` },
          ],
          use: r`Use it to read the slope and y-intercept straight off an equation, to graph a line, and to write a line once you know $m$ and $b$. To find $b$ from one point, substitute the point and solve.`,
          example: r`$y = 2x + 3$ has slope $2$ and y-intercept $(0, 3)$. At $x = 5$: $y = 2(5) + 3 = 10 + 3 = 13$.`,
          formulaId: "u1.slope-intercept",
        },
        {
          type: "text",
          text: r`To graph $y = 2x + 3$: plot $(0, 3)$. The slope $2 = \frac{2}{1}$ means "up 2, right 1", so the next point is $(1, 5)$. Draw the line through them.`,
        },
        {
          type: "try",
          prompt: r`State the slope and y-intercept of $y = -\tfrac{1}{2}x + 6$.`,
          answer: r`Slope $-\tfrac{1}{2}$ (down 1 for every 2 to the right). The y-intercept is $(0, 6)$.`,
        },
      ],
    },
    {
      id: "writing-equations",
      title: "Method: write the equation of a line",
      blocks: [
        {
          type: "text",
          text: r`This is the main skill of the day. You are given two points (or a table, or a graph) and you must produce $y = mx + b$.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Find the slope $m$ with the slope formula. Keep the same order on top and bottom.`,
            r`Substitute $m$ and **one** of the points into $y = mx + b$.`,
            r`Solve for $b$ by undoing the addition and multiplication.`,
            r`Write the equation with $m$ and $b$ filled in.`,
            r`Check by putting the **other** point in. It must work too.`,
          ],
        },
        {
          type: "example",
          title: "A table to an equation",
          problem: r`The table gives $x = 0, 2, 5, 9$ and $y = 3, 7, 13, 21$. Is it linear? If so, write the equation.`,
          steps: [
            { text: r`Find $\Delta y / \Delta x$ for each pair of neighboring rows. Every ratio should match if the table is linear.`, math: r`\frac{7-3}{2-0} = \frac{4}{2} = 2,\quad \frac{13-7}{5-2} = \frac{6}{3} = 2,\quad \frac{21-13}{9-5} = \frac{8}{4} = 2` },
            { text: r`All three ratios are 2, so the table is linear and the slope is $m = 2$.` },
            { text: r`The row with $x = 0$ shows the y-intercept directly, because $b$ is the value of $y$ when $x = 0$. So $b = 3$.`, math: r`y = 2x + 3` },
            { text: r`Check with the last row, $x = 9$. If the equation is right it gives $21$.`, math: r`2(9) + 3 = 18 + 3 = 21 \checkmark` },
          ],
          answer: r`Yes, it is linear: $y = 2x + 3$.`,
        },
        {
          type: "example",
          title: "Equation from two points",
          problem: r`Write the equation of the line through $(-2, 7)$ and $(4, -5)$.`,
          steps: [
            { text: r`Find the slope. Use $(-2, 7)$ as the first point and $(4, -5)$ as the second, in the same order on top and bottom. Subtracting a negative adds: $4 - (-2) = 6$.`, math: r`m = \frac{-5 - 7}{4 - (-2)} = \frac{-12}{6} = -2` },
            { text: r`Substitute $m = -2$ and the point $(-2, 7)$ into $y = mx + b$, putting $-2$ where $x$ is and $7$ where $y$ is.`, math: r`7 = -2(-2) + b` },
            { text: r`Multiply: $-2 \times -2 = 4$. Then undo the $+4$ by subtracting 4 from both sides.`, math: r`7 = 4 + b \;\Rightarrow\; b = 3` },
            { text: r`Write the equation. Check with the other point $(4, -5)$: $-2(4) + 3 = -8 + 3 = -5$, which matches.`, math: r`y = -2x + 3` },
          ],
          answer: r`$y = -2x + 3$`,
        },
        {
          type: "try",
          prompt: r`Write the equation of the line through $(3, 2)$ and $(7, 10)$.`,
          hint: r`The slope is 2. Substitute $(3, 2)$ to find $b$.`,
          answer: r`$m = 2$. Then $2 = 2(3) + b$, so $2 = 6 + b$ and $b = -4$. The equation is $y = 2x - 4$. Check: $2(7) - 4 = 10$.`,
        },
      ],
      subsections: [
        {
          id: "point-slope",
          title: "Shortcut: point-slope form",
          blocks: [
            {
              type: "term",
              term: "Distribute",
              meaning: r`Multiply the number outside a parenthesis by **each** term inside it.`,
              example: r`$3(x - 4) = 3x - 12$. Both $x$ and $-4$ get multiplied by 3.`,
            },
            {
              type: "text",
              text: r`If you know the slope and one point, you can write the line without solving for $b$ first.`,
            },
            {
              type: "equation",
              name: "Point-slope form",
              latex: r`y - y_1 = m(x - x_1)`,
              inWords: r`y minus y-one equals m times the quantity x minus x-one.`,
              symbols: [
                { symbol: "m", meaning: r`the slope of the line.` },
                { symbol: "(x_1, y_1)", meaning: r`one known point on the line. $x_1$ and $y_1$ are its coordinates.` },
                { symbol: "x, y", meaning: r`the variables: the coordinates of any point on the line.` },
              ],
              use: r`Use it when a problem gives a point and a slope. You can leave it as is or simplify to $y = mx + b$. Distribute $m$ to **both** terms in the parentheses. For a point with a negative coordinate, $x - (-2)$ becomes $x + 2$.`,
              example: r`Slope $-\tfrac{1}{2}$ through $(4, 3)$: $y - 3 = -\tfrac{1}{2}(x - 4)$. Distribute: $y - 3 = -\tfrac{1}{2}x + 2$. Add 3: $y = -\tfrac{1}{2}x + 5$.`,
              formulaId: "u1.point-slope",
            },
          ],
        },
      ],
    },
    {
      id: "standard-form",
      title: "Standard form and converting between forms",
      blocks: [
        {
          type: "text",
          text: r`Standard form puts both variables on the left and an integer on the right.`,
        },
        {
          type: "equation",
          name: "Standard form of a line and its intercepts",
          latex: r`Ax + By = C,\quad x\text{-int } \left(\tfrac{C}{A}, 0\right),\quad y\text{-int } \left(0, \tfrac{C}{B}\right),\quad m = -\tfrac{A}{B}`,
          inWords: r`A times x plus B times y equals C. The x-intercept is C over A, the y-intercept is C over B, and the slope is negative A over B.`,
          symbols: [
            { symbol: "A, B, C", meaning: r`integers (they can be negative or zero). $A$ is normally written non-negative, and $A$ and $B$ are not both 0.` },
            { symbol: "x, y", meaning: r`the variables.` },
            { symbol: r`\tfrac{C}{A}`, meaning: r`the x-coordinate of the x-intercept. Put $y = 0$ to get $Ax = C$, then divide by $A$. Needs $A \neq 0$.` },
            { symbol: r`\tfrac{C}{B}`, meaning: r`the y-coordinate of the y-intercept. Put $x = 0$ to get $By = C$, then divide by $B$. Needs $B \neq 0$.` },
            { symbol: r`-\tfrac{A}{B}`, meaning: r`the slope, which you get by solving for $y$. Needs $B \neq 0$.` },
          ],
          use: r`Use it to find intercepts quickly (cover one variable, solve the other) and later for solving systems. Convert to $y = mx + b$ to graph by slope.`,
          example: r`$5x - 3y = 12$: x-intercept $\frac{12}{5} = 2.4$, so $(2.4, 0)$. y-intercept $\frac{12}{-3} = -4$, so $(0, -4)$. Slope $-\frac{5}{-3} = \frac{5}{3}$.`,
          formulaId: "u1.standard-form-line",
        },
        {
          type: "text",
          text: r`**Standard to slope-intercept:** solve for $y$. Move the $x$-term to the other side (its sign flips), then divide **every** term by the coefficient of $y$. **Slope-intercept to standard:** multiply by the common denominator to clear fractions, then move the $x$-term to the left.`,
        },
        {
          type: "example",
          title: "Convert and find intercepts",
          problem: r`For $5x - 3y = 12$, write the slope-intercept form and both intercepts.`,
          steps: [
            { text: r`Subtract $5x$ from both sides to get the $y$-term alone. The $5x$ changes sign when it moves.`, math: r`-3y = -5x + 12` },
            { text: r`Divide **every** term by $-3$, because $y$ is multiplied by $-3$. Two negatives make a positive: $\frac{-5}{-3} = \frac{5}{3}$ and $\frac{12}{-3} = -4$.`, math: r`y = \frac{5}{3}x - 4` },
            { text: r`The y-intercept is $b$, written as a point.`, math: r`(0, -4)` },
            { text: r`For the x-intercept put $y = 0$ in the standard form, then divide both sides by 5.`, math: r`5x - 3(0) = 12 \;\Rightarrow\; 5x = 12 \;\Rightarrow\; x = \frac{12}{5}` },
            { text: r`Write it as a point. Check: $\frac{5}{3}\cdot\frac{12}{5} - 4 = 4 - 4 = 0$.`, math: r`\left(\tfrac{12}{5}, 0\right) = (2.4, 0)` },
          ],
          answer: r`$y = \tfrac{5}{3}x - 4$; intercepts $(0, -4)$ and $\left(\tfrac{12}{5}, 0\right)$.`,
        },
        {
          type: "example",
          title: "Slope-intercept to standard form",
          problem: r`Write $y = \tfrac{3}{4}x - 2$ in standard form with whole-number coefficients.`,
          steps: [
            { text: r`Multiply every term by 4 to clear the fraction. Each term must be multiplied, not just one.`, math: r`4y = 3x - 8` },
            { text: r`Subtract $3x$ from both sides so both variables are on the left.`, math: r`-3x + 4y = -8` },
            { text: r`Standard form is usually written with a non-negative first number, so change every sign. Multiply every term by $-1$ to get it.`, math: r`3x - 4y = 8` },
            { text: r`Check with the y-intercept $(0, -2)$: $3(0) - 4(-2) = 8$.`, math: r`0 + 8 = 8 \checkmark` },
          ],
          answer: r`$3x - 4y = 8$ (equivalently $-3x + 4y = -8$; both describe the same line).`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Sign slips are the most common error here. In $3x - 2y = 9$, moving $3x$ gives $-2y = -3x + 9$, and dividing by $-2$ gives $y = \tfrac{3}{2}x - \tfrac{9}{2}$. Writing $+\tfrac{9}{2}$ is wrong: every term, including the last, is divided by $-2$.`,
        },
        {
          type: "try",
          prompt: r`Find the slope and both intercepts of $4x + 2y = 10$.`,
          hint: r`Solve for $y$ first by subtracting $4x$ and dividing every term by 2.`,
          answer: r`$2y = -4x + 10$, so $y = -2x + 5$. The slope is $-2$. The y-intercept is $(0, 5)$. For the x-intercept, $4x = 10$, so $x = 2.5$ and the point is $(2.5, 0)$.`,
        },
      ],
    },
    {
      id: "models",
      title: "Linear models: using lines in real situations",
      blocks: [
        {
          type: "text",
          text: r`In a word problem the slope is a **rate** (something per something) and the y-intercept is the **starting amount**. Name the function with a letter that fits, such as $B(t)$ for bracelets after $t$ minutes. When you finish, write a sentence with the quantity, the number and the **units**.`,
        },
        {
          type: "example",
          title: "A linear model in context",
          problem: r`A shop already has 12 bracelets made and makes 3 more every 10 minutes. Write $B(t)$, the number of bracelets after $t$ minutes. Find $B(40)$ and the time when $B(t) = 45$.`,
          steps: [
            { text: r`The rate is 3 bracelets per 10 minutes. Divide to get the rate per 1 minute: $3 \div 10 = 0.3$. The starting amount (at $t = 0$) is 12.`, math: r`B(t) = 0.3t + 12` },
            { text: r`To find $B(40)$, put $40$ in for $t$ and follow the order of operations (multiply, then add).`, math: r`B(40) = 0.3(40) + 12 = 12 + 12 = 24` },
            { text: r`To find when $B(t) = 45$, write the equation. Undo the addition first by subtracting 12 from both sides.`, math: r`0.3t + 12 = 45 \;\Rightarrow\; 0.3t = 33` },
            { text: r`Undo the multiplication by dividing both sides by 0.3.`, math: r`t = \frac{33}{0.3} = 110` },
            { text: r`Check: $0.3(110) + 12 = 33 + 12 = 45$. Now write the meaning with units.` },
          ],
          answer: r`$B(t) = 0.3t + 12$. After 40 minutes there are 24 bracelets. There are 45 bracelets after 110 minutes.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Evaluating means the input is given and you find the output: $B(40)$. Solving means the output is given and you find the input: $B(t) = 45$. Evaluating is plug in and compute. Solving is undo the steps.`,
        },
        {
          type: "try",
          prompt: r`A pool has 50 gallons of water and a hose adds 5 gallons each minute. Write $W(t)$ for the gallons after $t$ minutes, and find $W(8)$.`,
          hint: r`The rate is the slope and the starting amount is the y-intercept.`,
          answer: r`$W(t) = 5t + 50$. $W(8) = 5(8) + 50 = 40 + 50 = 90$. After 8 minutes there are 90 gallons.`,
        },
      ],
    },
    {
      id: "parallel-perpendicular",
      title: "Extension: parallel and perpendicular lines",
      blocks: [
        {
          type: "term",
          term: "Parallel lines",
          meaning: r`Lines on the same flat surface (such as one sheet of graph paper) that never meet. They are tilted the same amount, so they have the same slope.`,
        },
        {
          type: "term",
          term: "Perpendicular lines",
          meaning: r`Lines that meet at a right angle (a square corner, 90 degrees).`,
        },
        {
          type: "term",
          term: "Negative reciprocal",
          meaning: r`To find it, flip the fraction (swap top and bottom) **and** change the sign. A whole number like $5$ is the fraction $\tfrac{5}{1}$ first.`,
          example: r`The negative reciprocal of $\tfrac{2}{3}$ is $-\tfrac{3}{2}$. The negative reciprocal of $-4$ (which is $-\tfrac{4}{1}$) is $\tfrac{1}{4}$.`,
        },
        {
          type: "equation",
          name: "Parallel and perpendicular slopes",
          latex: r`\text{parallel: } m_1 = m_2 \qquad \text{perpendicular: } m_1 m_2 = -1`,
          inWords: r`Parallel lines have equal slopes. Perpendicular lines have slopes that multiply to negative one.`,
          symbols: [
            { symbol: "m_1", meaning: r`the slope of the first line. The subscript 1 is a label.` },
            { symbol: "m_2", meaning: r`the slope of the second line.` },
            { symbol: "m_1 m_2", meaning: r`$m_1$ times $m_2$. If the product is $-1$, each slope is the negative reciprocal of the other.` },
          ],
          use: r`Use it when a problem says "parallel to" or "perpendicular to" a given line. The perpendicular rule needs both lines to be neither vertical nor horizontal (a vertical line is perpendicular to a horizontal one).`,
          example: r`A line perpendicular to $y = \tfrac{2}{3}x + 1$ has slope $-\tfrac{3}{2}$, because $\tfrac{2}{3} \cdot \left(-\tfrac{3}{2}\right) = -1$.`,
          formulaId: "u1.parallel-perpendicular",
        },
        {
          type: "example",
          title: "A perpendicular line through a point",
          problem: r`Write the equation of the line through $(4, 3)$ that is perpendicular to $y = \tfrac{2}{3}x + 1$.`,
          steps: [
            { text: r`The given slope is $\tfrac{2}{3}$. A perpendicular slope is its negative reciprocal: flip to $\tfrac{3}{2}$ and change the sign.`, math: r`m = -\frac{3}{2}` },
            { text: r`Use point-slope form with the point $(4, 3)$.`, math: r`y - 3 = -\tfrac{3}{2}(x - 4)` },
            { text: r`Distribute $-\tfrac{3}{2}$ to both terms: $-\tfrac{3}{2}\cdot x = -\tfrac{3}{2}x$ and $-\tfrac{3}{2}\cdot(-4) = 6$.`, math: r`y - 3 = -\tfrac{3}{2}x + 6` },
            { text: r`Add 3 to both sides. Check with the point: $-\tfrac{3}{2}(4) + 9 = -6 + 9 = 3$.`, math: r`y = -\tfrac{3}{2}x + 9` },
          ],
          answer: r`$y = -\tfrac{3}{2}x + 9$.`,
        },
        {
          type: "try",
          prompt: r`Find the slope of a line parallel to $y = -4x + 1$, and the slope of one perpendicular to it.`,
          answer: r`Parallel: $-4$ (the same slope). Perpendicular: $\tfrac{1}{4}$, because $-4 \cdot \tfrac{1}{4} = -1$.`,
        },
      ],
    },
    {
      id: "intersections",
      title: "Where two lines meet",
      blocks: [
        {
          type: "text",
          text: r`Two lines that are not parallel cross at exactly one point. At that point both equations are true for the same $x$ and $y$. To find it, set the two expressions for $y$ equal, solve for $x$, then use either equation to find $y$. Three lines can meet at one point too: find where two of them meet, then check that the third line passes through that same point. A later day returns to this in more depth.`,
        },
        {
          type: "example",
          title: "Intersection of two lines",
          problem: r`Find where $y = 2x + 3$ and $y = -x + 9$ meet.`,
          steps: [
            { text: r`At the meeting point both give the same $y$, so set the right sides equal.`, math: r`2x + 3 = -x + 9` },
            { text: r`Add $x$ to both sides to collect the $x$ terms on the left.`, math: r`3x + 3 = 9` },
            { text: r`Subtract 3, then divide by 3.`, math: r`3x = 6 \;\Rightarrow\; x = 2` },
            { text: r`Put $x = 2$ in the first equation to find $y$. Check in the second: $-2 + 9 = 7$ also.`, math: r`y = 2(2) + 3 = 7` },
          ],
          answer: r`The lines meet at $(2, 7)$.`,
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
            [r`Calling a table linear because $y$ rises by the same amount while $x$ does not`, r`Slope compares the change in $y$ to the change in $x$.`, r`Compute $\Delta y / \Delta x$ for every pair of rows.`],
            [r`Using $\frac{y_2 - y_1}{x_1 - x_2}$`, "The sign of the slope comes out wrong.", "Use the same point order on top and bottom."],
            [r`Slope as run over rise`, "It is upside down.", "Say it: rise over run."],
            [r`Writing an intercept as just a number`, "An intercept is a point.", r`Write $(0, b)$ and $(a, 0)$.`],
            [r`Forgetting to flip a sign when solving $3x - 2y = 9$ for $y$`, r`Moving $3x$ and dividing by $-2$ both change signs.`, r`Write $-2y = -3x + 9$ and divide every term.`],
            [r`Reading the slope of $Ax + By = C$ as $A$`, r`The slope is $-\tfrac{A}{B}$.`, r`Solve for $y$ first.`],
            [r`Giving a model answer as a bare number`, "It has no meaning without units.", r`Write a sentence, such as "After 40 minutes, 24 bracelets have been made."`],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Check any equation you write by putting the **other** point in. It takes ten seconds and catches most sign errors.`,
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
            r`**Linear or not:** decide from a table (constant ratio, including uneven $x$-steps) or from an equation (degree 1).`,
            r`**Slope and intercepts:** from two points, a table or a graph. Write intercepts as ordered pairs.`,
            r`**Write the equation:** from two points, a table, a graph or a word problem, then check with the other point.`,
            r`**Convert forms:** slope-intercept to standard and back, watching every sign.`,
            r`**Models:** evaluate $B(40)$, solve $B(t) = 100$, and explain each answer in a sentence with units.`,
            r`**Intersections:** the point where two or three lines meet.`,
            r`**Slope-intercept versus standard form:** be able to name each form and say what it shows.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`On a graph, pick two points that sit exactly on grid crossings. They give whole-number rise and run, so the slope is easy to read.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      ["Linear table", r`$\dfrac{\Delta y}{\Delta x}$ is the same for every neighboring pair`, "Divide the change in y by the change in x for each pair, even if the x-steps are uneven."],
      ["Linear equation", r`$x$ only to the first power`, r`No $x^2$, no $\sqrt{x}$, no $x$ in a denominator or exponent.`],
      ["Slope", r`$m = \dfrac{y_2 - y_1}{x_2 - x_1}$`, "Rise over run, same order top and bottom. Vertical lines have no slope."],
      ["Intercepts", r`y-int: put $x = 0$. x-int: put $y = 0$.`, r`Write as points: $(0, b)$ and $(a, 0)$.`],
      ["Slope-intercept form", r`$y = mx + b$`, "Find m, substitute a point, solve for b, check with the other point."],
      ["Point-slope form", r`$y - y_1 = m(x - x_1)$`, "Use when you know a point and the slope. Distribute to both terms."],
      ["Standard form", r`$Ax + By = C$, slope $-\tfrac{A}{B}$`, "Solve for y to convert. Divide every term. Clear fractions to go back."],
      ["Models", r`slope = rate, y-intercept = start`, "Evaluate to find an output, solve to find an input, then answer in a sentence with units."],
      ["Parallel and perpendicular", r`$m_1 = m_2$; $m_1 m_2 = -1$`, "Perpendicular slopes are negative reciprocals."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u1.linear-forms.two-points",
    "u1.linear-forms.standard-form",
    "u1.linear-forms.parallel-perpendicular",
    "u1.linear-forms.table",
    "u1.linear-forms.word-model",
  ],
};
