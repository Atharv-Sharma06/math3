import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u1-d10-systems-of-equations",
  unitId: "u1",
  title: "Systems of Equations",
  subtitle: "Finding the one point that makes two rules true at the same time.",
  bigIdea:
    "A **system of equations** is two or more equations that you must satisfy together. For two lines, the answer is the point where the lines cross, and that point is written as an ordered pair $(x, y)$. Two lines can cross once, never, or lie on top of each other, so a system has one, no, or infinitely many solutions. You can find the crossing point by graphing (Mr. Gloade's Day 10 method) or exactly with algebra, using substitution or elimination.",
  before: ["f-variables-expressions", "f-solving-equations", "f-coordinate-plane", "f-lines", "u1-d1-linear-review"],
  videos: [
    {
      youtubeId: "Pd4hwS8qHms",
      title: "Solving Systems of Equations By Graphing",
      seconds: 314,
      why: "Shows how to graph the two lines of a system and read the point where they cross. Watch it with **Method 1: solve by graphing**.",
    },
    {
      youtubeId: "oKqtgz2eo-Y",
      title: "Solving Systems of Equations By Elimination & Substitution With 2 Variables",
      seconds: 626,
      why: "Shows the two algebra methods, elimination and substitution, for a system with two variables. Goes with **Method 2: substitution** and **Method 3: elimination**.",
    },
    {
      youtubeId: "rq5AjFs95qw",
      title: "Systems of Quadratic Equations",
      seconds: 680,
      why: "Shows how to solve systems that contain quadratic equations, whose graphs are curves. Goes with **A line and a parabola**. It is longer and harder, so watch it last.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a system is and why you care",
      blocks: [
        {
          type: "text",
          text: "Some questions have two facts, not one. For example: \"Two numbers add to 5, and their difference is 1. What are they?\" One fact alone has many answers (1 and 4, 2 and 3, 0 and 5, ...). Both facts together have exactly one answer (3 and 2). A system of equations is the math way to write such a question.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$ or $y$, that stands for a number we do not know yet.",
          example: "In $x + 2 = 5$, the variable $x$ is 3.",
        },
        {
          type: "term",
          term: "Equation",
          meaning: "Two expressions joined by an equals sign. It says both sides have the same value.",
          example: "$y = 2x - 1$ is an equation.",
        },
        {
          type: "term",
          term: "Linear equation",
          meaning: "An equation whose graph is a straight line. The variables appear only to the first power (no $x^2$).",
          example: "$y = x + 2$ and $3x + 4y = 10$ are linear.",
        },
        {
          type: "term",
          term: "System of equations",
          meaning: "Two or more equations considered together, with the same variables in each.",
          example: "$y = x + 2$ and $y = -2x + 8$ form a system.",
        },
        {
          type: "term",
          term: "Ordered pair",
          meaning: "Two numbers in parentheses, written $(x, y)$. The first is the $x$-value (how far right) and the second is the $y$-value (how far up). The order matters: $(2, 4)$ is not $(4, 2)$.",
        },
        {
          type: "term",
          term: "Solution of a system",
          meaning: "An ordered pair $(x, y)$ that makes **every** equation in the system true. On a graph it is a point that lies on every line.",
          example: "$(2, 4)$ is a solution of $y = x + 2$ and $y = -2x + 8$, because $4 = 2 + 2$ and $4 = -2(2) + 8$.",
        },
        {
          type: "text",
          text: "Why you care: systems model any time two things must hold at once, such as the break-even point of a business (cost equals income), two phone plans that cost the same at some number of minutes, or where two moving objects meet. Mr. Gloade tests this on Unit 1, and it comes back on the EOC (the end-of-course exam) and in later units.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: a solution is a crossing point",
      blocks: [
        {
          type: "text",
          text: "Look at the picture first. Each linear equation draws one line. The line is the set of **all** points that make that one equation true. A solution of the system must make both equations true, so it must be on both lines. The only such point is where the lines cross.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-2, 10],
              y: [-2, 9],
              curves: [
                { kind: "fn", expr: "0.5*x+1", tone: "accent" },
                { kind: "fn", expr: "-x+7", tone: "success" },
              ],
              points: [{ x: 4, y: 3, label: "(4, 3)" }],
              caption: "The lines y = x/2 + 1 and y = -x + 7 cross at (4, 3). That point is on both lines, so it is the solution.",
            },
            caption: "The lines y = x/2 + 1 and y = -x + 7 cross at (4, 3). That point is on both lines, so it is the solution.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "systems-explorer",
            props: { mode: "linear" },
            caption: "Move the lines and watch the intersection. Try to make them parallel.",
          },
        },
      ],
      subsections: [
        {
          id: "three-cases",
          title: "Three ways two lines can meet",
          blocks: [
            {
              type: "text",
              text: "Two different straight lines cross at most once. But two lines can also fail to cross, or be the same line. That gives exactly three cases. To tell them apart you compare two numbers for each line, the slope and the $y$-intercept.",
            },
            {
              type: "term",
              term: "Slope",
              meaning: "How steep a line is: how far it goes up (rise) for each step to the right (run). Up is positive, down is negative.",
              example: "Slope $\\tfrac{1}{2}$ means rise 1 for every run of 2.",
            },
            {
              type: "term",
              term: "$y$-intercept",
              meaning: "The $y$-value where the line crosses the vertical axis (the up-and-down number line). It is the point $(0, b)$.",
              example: "The line $y = x + 2$ crosses the vertical axis at $(0, 2)$, so its $y$-intercept is 2.",
            },
            {
              type: "table",
              headers: ["Case", "What the lines look like", "Slopes and intercepts", "Number of solutions"],
              rows: [
                ["Intersecting", "Cross at one point", "Different slopes", "Exactly **one**"],
                ["Parallel", "Never touch", "Same slope, different $y$-intercepts", "**None** (write $\\emptyset$)"],
                ["Coincident", "The same line", "Same slope and same $y$-intercept", "**Infinitely many**"],
              ],
              caption: "$\\emptyset$ is the empty set: the set with nothing in it.",
            },
            {
              type: "term",
              term: "Parallel lines",
              meaning: "Lines in the same plane that never meet. They go up or down at the same steepness (same slope) but sit in different places (different $y$-intercepts).",
            },
            {
              type: "term",
              term: "Coincident lines",
              meaning: "Two equations that are the same line written in different ways. Every point on the line is a solution, so there are infinitely many solutions.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [-5, 5],
                  y: [-8, 6],
                  curves: [
                    { kind: "fn", expr: "3*x-2", tone: "accent" },
                    { kind: "fn", expr: "3*x-4", tone: "success" },
                  ],
                  caption: "y = 3x - 2 and y = 3x - 4 have the same slope and different intercepts: parallel lines, no solution.",
                },
                caption: "y = 3x - 2 and y = 3x - 4 have the same slope and different intercepts: parallel lines, no solution.",
              },
            },
            {
              type: "callout",
              tone: "why",
              text: "Why parallel lines have no solution: the slope is how much $y$ changes for each step of 1 in $x$. If two lines have the same slope, they climb at the same rate, so the gap between them never changes. If the gap starts at 2 (different intercepts), it stays 2 forever and they never meet. If the gap starts at 0 (same intercept), it stays 0 and they are the same line.",
            },
          ],
        },
      ],
    },
    {
      id: "equations",
      title: "The equations you need, one at a time",
      blocks: [
        {
          type: "text",
          text: "Before solving anything you must be able to write a line in a form that is easy to graph and compare. Two forms of a line appear in this topic. A **coefficient** is the number multiplying a variable: in $3x$ the coefficient is 3.",
        },
        {
          type: "equation",
          name: "Slope-intercept form",
          latex: "y = mx + b",
          inWords: "y equals m times x plus b.",
          symbols: [
            { symbol: "y", meaning: "the vertical value of a point on the line." },
            { symbol: "x", meaning: "the horizontal value of a point on the line." },
            { symbol: "m", meaning: "the slope: rise over run." },
            { symbol: "b", meaning: "the $y$-intercept: the line crosses the $y$-axis at $(0, b)$." },
            { symbol: "mx", meaning: "$m$ times $x$ (multiplication). It is how much $y$ changes as $x$ changes." },
          ],
          use: "Use it to graph quickly (start at $(0, b)$, then use the slope) and to compare two lines in a system.",
          example: "$y = \\tfrac{1}{2}x + 1$ has $m = \\tfrac{1}{2}$ and $b = 1$. Start at $(0, 1)$, rise 1 and run 2 to reach $(2, 2)$. Check: $\\tfrac{1}{2}(2) + 1 = 2$.",
          formulaId: "u1.slope-intercept",
        },
        {
          type: "equation",
          name: "Standard form of a line",
          latex: "Ax + By = C",
          inWords: "A times x plus B times y equals C.",
          symbols: [
            { symbol: "A", meaning: "a number multiplying $x$ (the coefficient of $x$)." },
            { symbol: "B", meaning: "a number multiplying $y$ (the coefficient of $y$)." },
            { symbol: "C", meaning: "a constant number on the right side." },
            { symbol: "x, y", meaning: "the variables of the point." },
          ],
          use: "Elimination works best when both equations are in this form. To graph it, solve for $y$: subtract $Ax$ from both sides, then divide every term by $B$ (with $B \\neq 0$).",
          example: "$2x + 3y = 12$. Subtract $2x$: $3y = -2x + 12$. Divide every term by 3: $y = -\\tfrac{2}{3}x + 4$. So $m = -\\tfrac{2}{3}$ and $b = 4$.",
          formulaId: "u1.standard-form-line",
        },
        {
          type: "text",
          text: "Now the three equations that belong to systems. The first tells you the number of solutions, and the other two are the algebra methods.",
        },
        {
          type: "equation",
          name: "Classifying a linear system",
          latex: "\\begin{cases} m_1 \\neq m_2 & \\text{one solution} \\\\ m_1 = m_2,\\ b_1 \\neq b_2 & \\text{no solution} \\\\ m_1 = m_2,\\ b_1 = b_2 & \\text{infinitely many} \\end{cases}",
          inWords: "If the slopes are different, there is one solution. If the slopes are equal but the intercepts are different, there is no solution. If both are equal, there are infinitely many solutions.",
          symbols: [
            { symbol: "m_1, m_2", meaning: "the slopes of line 1 and line 2. The small numbers below the letter are subscripts: they only label which line." },
            { symbol: "b_1, b_2", meaning: "the $y$-intercepts of line 1 and line 2." },
            { symbol: "\\neq", meaning: "\"is not equal to\"." },
            { symbol: "=", meaning: "\"is equal to\"." },
            { symbol: "\\{", meaning: "the big brace on the left. It lists three separate cases; exactly one of them applies." },
          ],
          use: "Write both equations as $y = mx + b$ first, then compare. Condition: a vertical line ($x = 3$, for example) has no slope. Compare its $x$-value with the other line instead.",
          example: "$y = 3x - 2$ and $6x - 2y = 8$. The second becomes $-2y = -6x + 8$, so $y = 3x - 4$. Slopes: $3 = 3$. Intercepts: $-2 \\neq -4$. No solution.",
          formulaId: "u1.system-cases",
        },
        {
          type: "equation",
          name: "Substitution",
          latex: "y = E \\;\\Rightarrow\\; \\text{in the other equation, write } (E) \\text{ wherever } y \\text{ appears}",
          inWords: "If one equation says y equals some expression E, replace y with E (in parentheses) in the other equation. That leaves an equation with only x.",
          symbols: [
            { symbol: "y", meaning: "the variable that is already alone in one equation." },
            { symbol: "E", meaning: "the expression that $y$ equals, such as $2x - 1$. It stands for a whole group of terms, so it goes in parentheses." },
            { symbol: "\\Rightarrow", meaning: "\"which leads to\"." },
          ],
          use: "Use it when one variable is already alone (isolated) or has coefficient 1. After you find $x$, put it back into the isolated equation to find $y$.",
          example: "$y = 2x - 1$ and $3x + 2y = 12$. Replace $y$: $3x + 2(2x - 1) = 12$. So $3x + 4x - 2 = 12$, $7x = 14$, $x = 2$. Then $y = 2(2) - 1 = 3$.",
          formulaId: "u1.substitution",
        },
        {
          type: "equation",
          name: "Elimination",
          latex: "k\\,(A_1 x + B_1 y = C_1)\\ \\text{, then add the equations}",
          inWords: "Multiply an equation by a number k (every term on both sides), then add the two equations so that one variable cancels.",
          symbols: [
            { symbol: "k", meaning: "a nonzero number you multiply by. It must multiply **every** term on both sides." },
            { symbol: "A_1, B_1, C_1", meaning: "the numbers in the first equation in standard form. The subscript 1 means \"equation 1\"." },
            { symbol: "+", meaning: "add the left sides together and the right sides together. This is legal because you add equal amounts to equal amounts." },
          ],
          use: "Use it when both equations are in standard form. Choose $k$ so that one variable has opposite coefficients (like $+4y$ and $-4y$). If everything cancels to a false statement such as $0 = 5$, there is no solution. If it cancels to a true statement such as $0 = 0$, there are infinitely many.",
          example: "$3x + 4y = 10$ and $5x - 2y = 8$. Multiply the second by 2: $10x - 4y = 16$. Add: $(3x + 10x) + (4y - 4y) = 10 + 16$, so $13x = 26$ and $x = 2$.",
          formulaId: "u1.elimination",
        },
      ],
    },
    {
      id: "method-graphing",
      title: "Method 1: solve by graphing",
      blocks: [
        {
          type: "text",
          text: "This is the method in Mr. Gloade's Day 10 notes. Follow these steps.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Rewrite each equation as $y = mx + b$. (This makes both lines easy to draw.)",
            "Graph each line. Start at the $y$-intercept $(0, b)$, then move by the slope: rise over run.",
            "Find the point where the lines cross and write it as an ordered pair $(x, y)$.",
            "**Check** the pair in both original equations. A graph can hide a small error, so the check is not optional.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade's answers are lattice points (both coordinates are whole numbers, so the crossing lands exactly on a grid corner), sometimes far from the origin $(0, 0)$, such as $x = 9$ or $x = 12$. If your crossing looks like it is between grid lines, re-check your slope and intercept.",
        },
        {
          type: "example",
          title: "Both equations in slope-intercept form",
          problem: "Solve by graphing: $y = \\tfrac{1}{2}x + 1$ and $y = -x + 7$.",
          steps: [
            { text: "Both are already $y = mx + b$. Line 1 has $m = \\tfrac{1}{2}$, $b = 1$. Line 2 has $m = -1$, $b = 7$." },
            { text: "Graph line 1: start at $(0, 1)$. Rise 1 and run 2 to reach $(2, 2)$, then $(4, 3)$, then $(6, 4)$." },
            { text: "Graph line 2: start at $(0, 7)$. Go down 1 for each 1 to the right: $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$." },
            { text: "Both lines pass through $(4, 3)$, so that is where they cross. (This is the picture at the top of these notes.)" },
            { text: "Check in equation 1: replace $x$ by 4 and see if $y$ is 3.", math: "\\tfrac{1}{2}(4) + 1 = 2 + 1 = 3" },
            { text: "Check in equation 2.", math: "-4 + 7 = 3" },
          ],
          answer: "$(4, 3)$",
        },
        {
          type: "example",
          title: "Rewrite standard form first",
          problem: "Solve by graphing: $2x + 3y = 12$ and $x - y = 1$.",
          steps: [
            { text: "Solve equation 1 for $y$. Subtract $2x$ from both sides to get the $y$-term alone, then divide every term by 3.", math: "3y = -2x + 12 \\;\\Rightarrow\\; y = -\\tfrac{2}{3}x + 4" },
            { text: "Solve equation 2 for $y$. Subtract $x$ from both sides, then multiply every term by $-1$ to make $y$ positive.", math: "-y = -x + 1 \\;\\Rightarrow\\; y = x - 1" },
            { text: "Graph line 1: start at $(0, 4)$, then go down 2 and right 3 to reach $(3, 2)$." },
            { text: "Graph line 2: start at $(0, -1)$, slope 1 (up 1, right 1): $(1, 0)$, $(2, 1)$, $(3, 2)$." },
            { text: "Both lines reach $(3, 2)$, so that is the crossing point." },
            { text: "Check in the **original** equations, not the rewritten ones. If you made a mistake while rewriting, only the originals will reveal it.", math: "2(3) + 3(2) = 6 + 6 = 12 \\qquad 3 - 2 = 1" },
          ],
          answer: "$(3, 2)$",
        },
        {
          type: "try",
          prompt: "Solve the system $y = x + 2$ and $y = -2x + 8$. (Hint: where the lines cross, both $y$-values are equal.)",
          hint: "Set $x + 2 = -2x + 8$ and solve for $x$. Then find $y$.",
          answer: "Add $2x$ to both sides: $3x + 2 = 8$. Subtract 2: $3x = 6$. Divide by 3: $x = 2$. Then $y = 2 + 2 = 4$. The answer is $(2, 4)$. Check: $-2(2) + 8 = 4$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A graph that is badly scaled can make a crossing at $(4.2, 3)$ look like $(4, 3)$. Always check the pair in both equations. If a check fails, the answer is wrong even if the picture looks right.",
        },
      ],
    },
    {
      id: "method-substitution",
      title: "Method 2: substitution",
      blocks: [
        {
          type: "text",
          text: "Graphing gives an exact answer only when the crossing is a neat grid point. Algebra gives an exact answer every time. (Mr. Gloade's Day 10 teaches graphing only. Substitution and elimination are extra methods here, and NC Math 3 expects you to know them.)",
        },
        {
          type: "term",
          term: "Substitution",
          meaning: "Replacing a variable by an expression that equals it. Equal things can be swapped without changing the truth of an equation.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Pick an equation where one variable is alone (or easy to get alone, like a coefficient of 1).",
            "Replace that variable in the **other** equation with the expression. Put the expression in **parentheses**.",
            "Solve the new equation. It has only one variable.",
            "Put that value into the isolated equation to find the other variable.",
            "Check in both original equations.",
          ],
        },
        {
          type: "example",
          title: "Substitution with one variable already alone",
          problem: "Solve $y = 2x - 1$ and $3x + 2y = 12$.",
          steps: [
            { text: "$y$ is alone in equation 1, so replace $y$ in equation 2 with $2x - 1$. The parentheses matter because the 2 multiplies the whole expression.", math: "3x + 2(2x - 1) = 12" },
            { text: "Distribute the 2: multiply it by each term inside the parentheses.", math: "3x + 4x - 2 = 12" },
            { text: "Combine the like terms $3x + 4x$.", math: "7x - 2 = 12" },
            { text: "Add 2 to both sides to undo the $-2$.", math: "7x = 14" },
            { text: "Divide both sides by 7 to get $x$ alone.", math: "x = 2" },
            { text: "Put $x = 2$ into the isolated equation $y = 2x - 1$.", math: "y = 2(2) - 1 = 4 - 1 = 3" },
            { text: "Check in both original equations.", math: "3(2) + 2(3) = 6 + 6 = 12 \\qquad 3 = 2(2) - 1 = 3" },
          ],
          answer: "$(2, 3)$",
        },
        {
          type: "try",
          prompt: "Solve $y = 2x + 1$ and $y = -x + 7$ by substitution. (Both are alone, so set the right sides equal.)",
          hint: "If $y$ equals both expressions, then $2x + 1 = -x + 7$.",
          answer: "$2x + 1 = -x + 7$. Add $x$: $3x + 1 = 7$. Subtract 1: $3x = 6$, so $x = 2$. Then $y = 2(2) + 1 = 5$. The answer is $(2, 5)$. Check: $-2 + 7 = 5$.",
        },
        {
          type: "example",
          title: "A word problem",
          problem: "A school sells 8 tickets for \\$32 in total. Adult tickets cost \\$5 and child tickets cost \\$3. How many of each were sold?",
          steps: [
            { text: "Name the unknowns: $x$ is the number of adult tickets and $y$ is the number of child tickets." },
            { text: "Fact 1: 8 tickets in all.", math: "x + y = 8" },
            { text: "Fact 2: the money. Each adult ticket adds \\$5 and each child ticket adds \\$3.", math: "5x + 3y = 32" },
            { text: "Get $y$ alone in the first equation by subtracting $x$ from both sides.", math: "y = 8 - x" },
            { text: "Replace $y$ in the second equation, using parentheses.", math: "5x + 3(8 - x) = 32" },
            { text: "Distribute the 3: multiply it by each term in the parentheses. Then combine like terms (terms with the same variable) $5x - 3x$.", math: "5x + 24 - 3x = 32 \\;\\Rightarrow\\; 2x + 24 = 32" },
            { text: "Subtract 24 from both sides, then divide by 2.", math: "2x = 8 \\;\\Rightarrow\\; x = 4" },
            { text: "Back-substitute: $y = 8 - 4 = 4$." },
            { text: "Check the money: 4 adult tickets and 4 child tickets.", math: "5(4) + 3(4) = 20 + 12 = 32" },
          ],
          answer: "4 adult tickets and 4 child tickets, the point $(4, 4)$.",
        },
      ],
    },
    {
      id: "method-elimination",
      title: "Method 3: elimination",
      blocks: [
        {
          type: "text",
          text: "In elimination you add the two equations so that one variable disappears. It is the best choice when both equations are in standard form and nothing is alone.",
        },
        {
          type: "term",
          term: "Elimination",
          meaning: "Adding (or subtracting) two equations so that one variable cancels. It works because adding equal amounts to both sides of an equation keeps it true.",
        },
        {
          type: "term",
          term: "Opposite coefficients",
          meaning: "Two numbers that add to 0, such as $+4$ and $-4$. If two terms have opposite coefficients, adding them cancels the variable.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Write both equations as $Ax + By = C$, with the variables lined up in columns.",
            "Multiply one or both equations (every term, both sides) so one variable has opposite coefficients.",
            "Add the equations. One variable cancels.",
            "Solve for the remaining variable.",
            "Put that value into one original equation to find the other variable.",
            "Check in the other original equation.",
          ],
        },
        {
          type: "example",
          title: "Elimination, scaling one equation",
          problem: "Solve $3x + 4y = 10$ and $5x - 2y = 8$.",
          steps: [
            { text: "The $y$-terms are $+4y$ and $-2y$. Multiplying equation 2 by 2 turns $-2y$ into $-4y$, the opposite of $+4y$. Multiply **every** term, including the right side.", math: "2(5x - 2y) = 2(8) \\;\\Rightarrow\\; 10x - 4y = 16" },
            { text: "Add the new equation to equation 1. Add left sides and add right sides.", math: "(3x + 10x) + (4y - 4y) = 10 + 16" },
            { text: "The $y$-terms cancel. Simplify.", math: "13x = 26" },
            { text: "Divide both sides by 13.", math: "x = 2" },
            { text: "Put $x = 2$ into equation 1.", math: "3(2) + 4y = 10 \\;\\Rightarrow\\; 6 + 4y = 10 \\;\\Rightarrow\\; 4y = 4 \\;\\Rightarrow\\; y = 1" },
            { text: "Check in equation 2, the one you did not use to find $y$.", math: "5(2) - 2(1) = 10 - 2 = 8" },
          ],
          answer: "$(2, 1)$",
        },
        {
          type: "visual",
          visual: {
            kind: "graphing-calculator",
            props: { initial: ["(10-3*x)/4", "(5*x-8)/2"] },
            caption: "The same system, 3x + 4y = 10 and 5x - 2y = 8, with each equation solved for y. The lines cross at (2, 1).",
          },
        },
        {
          type: "try",
          prompt: "Solve $2x + 3y = 7$ and $4x - y = 7$ by elimination.",
          hint: "Multiply the second equation by 3 so the $y$-terms are $+3y$ and $-3y$.",
          answer: "Multiply equation 2 by 3: $12x - 3y = 21$. Add to equation 1: $14x = 28$, so $x = 2$. Then $4(2) - y = 7$, so $8 - y = 7$ and $y = 1$. The answer is $(2, 1)$. Check in equation 1: $2(2) + 3(1) = 7$.",
        },
      ],
      subsections: [
        {
          id: "no-or-infinite",
          title: "When everything cancels",
          blocks: [
            {
              type: "text",
              text: "Sometimes both variables cancel. Look at what is left. A **false** statement means no solution. A **true** statement means infinitely many.",
            },
            {
              type: "example",
              title: "Parallel or the same line?",
              problem: "How many solutions? (a) $y = 3x - 2$ and $6x - 2y = 8$. (b) $y = 3x - 2$ and $6x - 2y = 4$.",
              steps: [
                { text: "For (a), solve the second equation for $y$. Subtract $6x$ from both sides, then divide every term by $-2$.", math: "-2y = -6x + 8 \\;\\Rightarrow\\; y = 3x - 4" },
                { text: "Compare with $y = 3x - 2$. The slopes are both 3. The intercepts are $-2$ and $-4$, which differ. The lines are parallel, so (a) has no solution, written $\\emptyset$." },
                { text: "Algebra agrees. Substitute $y = 3x - 2$ into $6x - 2y = 8$.", math: "6x - 2(3x - 2) = 8 \\;\\Rightarrow\\; 6x - 6x + 4 = 8 \\;\\Rightarrow\\; 4 = 8" },
                { text: "$4 = 8$ is false for every $x$, so there is no solution." },
                { text: "For (b), solve the second equation for $y$ the same way.", math: "-2y = -6x + 4 \\;\\Rightarrow\\; y = 3x - 2" },
                { text: "This is exactly the first equation, so the lines are coincident. Algebra gives a true statement:", math: "6x - 2(3x - 2) = 4 \\;\\Rightarrow\\; 4 = 4" },
                { text: "$4 = 4$ is true for every $x$, so every point on the line works: infinitely many solutions." },
              ],
              answer: "(a) no solution, $\\emptyset$. (b) infinitely many solutions.",
            },
            {
              type: "try",
              prompt: "How many solutions do $y = 2x + 3$ and $y = 2x - 5$ have?",
              hint: "Compare the slopes, then the intercepts.",
              answer: "Both slopes are 2, and the intercepts $3$ and $-5$ are different, so the lines are parallel. No solution, $\\emptyset$. Check by setting the right sides equal: $2x + 3 = 2x - 5$ gives $3 = -5$, which is false.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not write \"no solution\" for two equations that describe the **same** line. Coincident lines share every point, so they have infinitely many solutions.",
            },
          ],
        },
      ],
    },
    {
      id: "line-and-parabola",
      title: "A line and a parabola",
      blocks: [
        {
          type: "text",
          text: "A system does not have to use two lines. A **parabola** is the U-shaped graph of a quadratic equation, one with an $x^2$ term. A line and a parabola can cross twice, touch once, or miss each other. (This is an extra topic beyond Mr. Gloade's Day 10, and it comes back in later units.)",
        },
        {
          type: "term",
          term: "Quadratic equation",
          meaning: "An equation with an $x^2$ term as the highest power, such as $x^2 - 3x - 4 = 0$.",
        },
        {
          type: "term",
          term: "Tangent",
          meaning: "A line that touches a curve at exactly one point without crossing through it.",
        },
        {
          type: "visual",
          visual: {
            kind: "systems-explorer",
            props: { mode: "linear-quadratic" },
            caption: "Slide the line and watch the number of intersections change between 2, 1 (tangent) and 0.",
          },
        },
        {
          type: "text",
          text: "The method: both equations say what $y$ is, so set the two right sides equal, move everything to one side, and solve the quadratic. Factoring (rewriting it as a product of two brackets) is the method used below. Each solution $x$ is one intersection. Find its $y$ with the **linear** equation, because it gives exactly one $y$ for each $x$.",
        },
        {
          type: "equation",
          name: "Discriminant",
          latex: "D = b^2 - 4ac",
          inWords: "D equals b squared minus four times a times c.",
          symbols: [
            { symbol: "D", meaning: "the discriminant. If $D > 0$ there are two real solutions, if $D = 0$ one, if $D < 0$ none." },
            { symbol: "a, b, c", meaning: "the numbers in $ax^2 + bx + c = 0$: $a$ multiplies $x^2$, $b$ multiplies $x$, and $c$ is the constant." },
            { symbol: "b^2", meaning: "$b$ times $b$. It is never negative, even when $b$ is negative." },
            { symbol: "4ac", meaning: "4 times $a$ times $c$." },
          ],
          use: "Use it after setting the line and parabola equal and moving everything to one side. It counts the intersections before you solve. Condition: $a \\neq 0$.",
          example: "$x^2 - 3x - 4 = 0$ has $a = 1$, $b = -3$, $c = -4$. $D = (-3)^2 - 4(1)(-4) = 9 + 16 = 25$. Since $25 > 0$, the line and parabola cross twice.",
          formulaId: "u1.discriminant",
        },
        {
          type: "example",
          title: "A line crossing a parabola twice",
          problem: "Solve $y = x^2 - 2x - 3$ and $y = x + 1$.",
          steps: [
            { text: "Both right sides equal $y$, so they equal each other.", math: "x^2 - 2x - 3 = x + 1" },
            { text: "Subtract $x$ and subtract 1 from both sides so the right side is 0. (A quadratic must equal 0 before you factor.)", math: "x^2 - 3x - 4 = 0" },
            { text: "Factor. Find two numbers that multiply to $-4$ and add to $-3$: they are $-4$ and $1$.", math: "(x - 4)(x + 1) = 0" },
            { text: "A product is 0 only when a factor is 0. Set each factor to 0.", math: "x = 4 \\quad\\text{or}\\quad x = -1" },
            { text: "Find each $y$ with the linear equation $y = x + 1$.", math: "y = 4 + 1 = 5 \\qquad y = -1 + 1 = 0" },
            { text: "Check both points in the parabola.", math: "4^2 - 2(4) - 3 = 16 - 8 - 3 = 5 \\qquad (-1)^2 - 2(-1) - 3 = 1 + 2 - 3 = 0" },
          ],
          answer: "$(4, 5)$ and $(-1, 0)$",
        },
        {
          type: "try",
          prompt: "Solve $y = x^2 - 4$ and $y = 2x - 4$.",
          hint: "Set $x^2 - 4 = 2x - 4$ and move everything to the left.",
          answer: "$x^2 - 2x = 0$, so $x(x - 2) = 0$ and $x = 0$ or $x = 2$. Then $y = 2(0) - 4 = -4$ and $y = 2(2) - 4 = 0$. The solutions are $(0, -4)$ and $(2, 0)$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not stop after the first $x$. A quadratic can have two solutions, and each is a different intersection point. Also find $y$ with the **linear** equation, not the parabola, so you do not need to square anything.",
        },
      ],
    },
    {
      id: "choosing-and-mistakes",
      title: "Choosing a method and avoiding mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Situation", "Best method", "Why"],
          rows: [
            ["Both equations are $y = mx + b$, and the question says graph", "Graphing", "It is what Day 10 asks, and the lines are easy to draw."],
            ["One variable is alone or has coefficient 1", "Substitution", "You can replace it at once."],
            ["Both equations are $Ax + By = C$", "Elimination", "Nothing is alone, so adding avoids fractions."],
            ["A line and a curve", "Substitution (set equal)", "Elimination needs two linear equations."],
          ],
        },
      ],
      subsections: [
        {
          id: "mistakes",
          title: "Common mistakes",
          blocks: [
            {
              type: "table",
              headers: ["Mistake", "Why it is wrong", "Fix"],
              rows: [
                ["Graphing $2x + 3y = 12$ with slope 2 and intercept 3", "In $Ax + By = C$ the numbers are not the slope and intercept.", "Solve for $y$ first, or find both intercepts."],
                ["Skipping the check", "A solution must work in **both** equations.", "Put the pair in both original equations."],
                ["Writing $(y, x)$", "Ordered pairs are $(x, y)$.", "Say \"$x$ first\" every time."],
                ["Multiplying only one term in elimination", "The equation is no longer equivalent.", "Multiply every term, including the constant."],
                ["Forgetting parentheses in substitution", "$3x + 2\\cdot 2x - 1$ is not $3x + 2(2x - 1)$.", "Always put the replaced expression in parentheses."],
                ["Subtracting equations and not changing every sign", "The minus sign applies to the whole equation.", "Add instead, by multiplying one equation by $-1$ first."],
              ],
            },
            {
              type: "callout",
              tone: "remember",
              text: "On a test, Mr. Gloade's systems are graphed with slope-intercept form, standard form that you convert, one parallel pair, and fractional slopes. On the EOC, expect to find or check a solution, tell how many solutions a system has, and solve algebraically. Always write the answer as $(x, y)$.",
            },
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to remember", "Example"],
    rows: [
      ["Solution of a system", "An ordered pair $(x, y)$ that makes every equation true. On a graph, the crossing point.", "$(4, 3)$ for $y = \\tfrac{1}{2}x + 1$ and $y = -x + 7$"],
      ["Number of solutions", "Different slopes: one. Same slope, different intercepts: none. Same slope and intercept: infinitely many.", "$y = 3x - 2$ and $y = 3x - 4$: none"],
      ["Slope-intercept form", "$y = mx + b$, with slope $m$ and $y$-intercept $b$. Solve for $y$ to graph.", "$2x + 3y = 12$ becomes $y = -\\tfrac{2}{3}x + 4$"],
      ["Graphing method", "Graph both lines, read the crossing point, then check in both equations.", "$(3, 2)$ for $2x + 3y = 12$ and $x - y = 1$"],
      ["Substitution", "Replace an isolated variable in the other equation (use parentheses), solve, then back-substitute.", "$y = 2x - 1$, $3x + 2y = 12$ gives $(2, 3)$"],
      ["Elimination", "Scale so a variable has opposite coefficients, add, solve, back-substitute. False result: none. True result: infinitely many.", "$3x + 4y = 10$, $5x - 2y = 8$ gives $(2, 1)$"],
      ["Line and parabola", "Set the $y$ expressions equal, solve the quadratic, find each $y$ from the line. Discriminant $D = b^2 - 4ac$ counts the points.", "$y = x^2 - 2x - 3$, $y = x + 1$ gives $(4, 5)$ and $(-1, 0)$"],
      ["Check", "Put the pair in both original equations.", "$3(2) + 2(3) = 12$ and $3 = 2(2) - 1$"],
    ],
  },
  practice: [
    "u1.systems-graphing.read-graph",
    "u1.systems-graphing.classify",
    "u1.systems-substitution.linear",
    "u1.systems-substitution.linear-quadratic",
    "u1.systems-elimination.linear",
    "u1.systems-elimination.word-problem",
  ],
};
