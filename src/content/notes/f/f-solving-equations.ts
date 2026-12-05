import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-solving-equations",
  unitId: "f",
  title: "Solving Equations",
  subtitle: "Find the number that makes both sides equal by undoing, one step at a time.",
  bigIdea:
    "An **equation** says two things are equal, and **solving** it means finding the value of the unknown letter that keeps that true. You do it by doing the same thing to both sides, undoing operations in reverse order, until the letter stands alone. Nearly every topic in Math 3 ends with solving an equation, so this is the skill that all the others lean on.",
  before: ["f-signed-arithmetic", "f-fractions", "f-variables-expressions"],
  videos: [
    {
      youtubeId: "7DPWeBszNSM",
      title: "How To Solve Linear Equations In Algebra",
      seconds: 1177,
      why: "A full video on solving linear equations in algebra. It goes with the sections **The step-by-step method** and **Worked examples, easy to hard**.",
    },
    {
      youtubeId: "GYNK6NDNEFk",
      title: "How To Solve Linear Equations With Fractions",
      seconds: 336,
      why: "A short video on solving linear equations that contain fractions. It goes with the section **Equations with fractions**.",
    },
    {
      youtubeId: "RpcS-OdSut8",
      title: "GED Math - Solving Linear Equations with Variables on Both Sides",
      seconds: 71,
      why: "A very short video on equations with the unknown letter on both sides. It goes with the section **Letters on both sides**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What solving an equation means and why you care",
      blocks: [
        {
          type: "text",
          text: "Say a taxi costs \\$3 to get in, plus \\$2 for every mile. Your ride cost \\$11. How many miles did you go? You can write that question as $3+2m=11$, where the letter $m$ stands for the unknown number of miles. Finding $m$ is what **solving an equation** means.",
        },
        {
          type: "list",
          items: [
            "An **equation** is a statement that two things are equal. It always has an equals sign.",
            "A **solution** is a number that makes the equation true when you put it in place of the letter.",
            "To **solve** is to find the solution. You do this by undoing what was done to the letter.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will solve $2^x=8$, $x^2-5x+6=0$, and $\\dfrac{3}{x}=\\dfrac{x}{12}$. They look different, but each one is solved with the same habit you learn here: do the same thing to both sides until the letter is alone.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number you do not know yet.",
          example: "In $x+4=10$ the variable is $x$.",
        },
        {
          type: "term",
          term: "Equation",
          meaning: "Two expressions with an equals sign between them. The left side and the right side have the same value when the equation is true.",
          example: "$x+4=10$ has $x+4$ on the left and $10$ on the right.",
        },
        {
          type: "term",
          term: "Solution",
          meaning: "A number that makes the equation true when it replaces the variable.",
          example: "$x=6$ is the solution of $x+4=10$, because $6+4=10$.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by a variable. It is written right in front of the letter.",
          example: "In $3x$ the coefficient is $3$. In $-x$ it is $-1$.",
        },
        {
          type: "term",
          term: "Constant",
          meaning: "A plain number with no letter attached.",
          example: "In $3x+5$ the constant is $5$.",
        },
        {
          type: "term",
          term: "Inverse operation",
          meaning: "The operation that undoes another one. Adding and subtracting undo each other. Multiplying and dividing undo each other.",
          example: "If $x+4$ was done to the number, subtracting $4$ undoes it: $(x+4)-4=x$.",
        },
        {
          type: "term",
          term: "Like terms",
          meaning: "Parts of an expression that have the same letter part, so they can be added together. Plain numbers are like terms of each other.",
          example: "$5x$ and $2x$ are like terms: $5x+2x=7x$. $5x$ and $2$ are not.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The sign $=$ is not a button that means \"find the answer\". It says both sides have the **same value**. Writing $x+4=10=6$ is wrong, because $x+4$ is not equal to $6$ in the middle of that line. Write each new line as its own equation.",
        },
      ],
    },
    {
      id: "balance",
      title: "The picture: an equation is a balance",
      blocks: [
        {
          type: "text",
          text: "Picture a see-saw that is level. The left side holds $x+3$ and the right side holds $7$. Because it is level, the two sides weigh the same. If you take $3$ off the left, the see-saw tips. To keep it level you must take $3$ off the right too. That is the whole idea of solving.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Step", "Left side", "Right side", "Still level?"],
              rows: [
                ["Start", "$x+3$", "$7$", "yes"],
                ["Take $3$ off the left only", "$x$", "$7$", "no, it tips"],
                ["Take $3$ off both sides", "$x$", "$7-3=4$", "yes"],
              ],
            },
            caption: "Whatever you do to one side, do to the other. Then both sides stay equal, and $x=4$.",
          },
        },
        {
          type: "list",
          items: [
            "A solution makes the **left side equal the right side**.",
            "A move that treats both sides the same keeps the equation true. Such a move never changes the solution.",
            "The goal is to get the variable **alone** on one side, so the other side shows its value.",
          ],
        },
      ],
      subsections: [
        {
          id: "checking",
          title: "Checking a solution",
          blocks: [
            {
              type: "text",
              text: "You can always test your answer. Put it back into the **original** equation, work out each side, and see whether they match. If they do, the answer is right. If they do not, you made an error somewhere.",
            },
            {
              type: "example",
              title: "Is $x=5$ a solution of $3x-4=11$?",
              problem: "Decide whether $x=5$ makes $3x-4=11$ true.",
              steps: [
                { text: "Replace $x$ with $5$ on the left side. $3x$ means $3$ times $x$.", math: "3(5)-4" },
                { text: "Multiply first, because multiplication comes before subtraction.", math: "15-4" },
                { text: "Subtract.", math: "11" },
                { text: "Compare with the right side. Left is $11$ and right is $11$, so they match.", math: "11=11" },
              ],
              answer: "Yes. $x=5$ is a solution, because both sides equal $11$.",
            },
          ],
        },
      ],
    },
    {
      id: "one-step",
      title: "One-step equations: undo one operation",
      blocks: [
        {
          type: "text",
          text: "In a one-step equation, only one thing was done to the letter. Do the **inverse operation** on both sides. There are two properties to know.",
        },
        {
          type: "equation",
          name: "Addition and subtraction property of equality",
          latex: "\\text{If } a=b \\text{, then } a+c=b+c \\text{ and } a-c=b-c.",
          inWords: "If two things are equal, they stay equal when you add the same number to both or subtract the same number from both.",
          symbols: [
            { symbol: "a", meaning: "The expression on the left side of the equation." },
            { symbol: "b", meaning: "The expression on the right side of the equation." },
            { symbol: "c", meaning: "Any number. You choose it so that something cancels." },
            { symbol: "=", meaning: "\"Is equal to\": both sides have the same value." },
          ],
          use: "Use it to get rid of a constant that is added to or subtracted from the letter. Add to cancel a subtraction. Subtract to cancel an addition.",
          example: "$x+6=10$. Subtract $6$ from both sides: $x+6-6=10-6$, so $x=4$. Check: $4+6=10$.",
        },
        {
          type: "equation",
          name: "Multiplication and division property of equality",
          latex: "\\text{If } a=b \\text{, then } ac=bc \\text{ and } \\dfrac{a}{c}=\\dfrac{b}{c}\\ (c\\neq 0).",
          inWords: "If two things are equal, they stay equal when you multiply both by the same number, or divide both by the same non-zero number.",
          symbols: [
            { symbol: "a", meaning: "The expression on the left side." },
            { symbol: "b", meaning: "The expression on the right side." },
            { symbol: "c", meaning: "Any number for multiplying. For dividing it cannot be $0$, because you cannot divide by $0$." },
            { symbol: "\\neq", meaning: "\"Is not equal to\"." },
            { symbol: "ac", meaning: "Side by side with no sign means $a$ times $c$." },
          ],
          use: "Use it to remove a coefficient. Divide by the coefficient to undo multiplication. Multiply by the number in the bottom of a fraction to undo division.",
          example: "$5x=35$. Divide both sides by $5$: $\\dfrac{5x}{5}=\\dfrac{35}{5}$, so $x=7$. Check: $5\\cdot7=35$.",
        },
        {
          type: "table",
          headers: ["What was done to $x$", "Undo it with", "Example", "Solution"],
          rows: [
            ["added a number: $x+a$", "subtract $a$", "$x+9=15$", "$x=15-9=6$"],
            ["subtracted: $x-a$", "add $a$", "$x-4=7$", "$x=7+4=11$"],
            ["multiplied: $ax$", "divide by $a$", "$4x=28$", "$x=28\\div4=7$"],
            ["divided: $\\dfrac{x}{a}$", "multiply by $a$", "$\\dfrac{x}{5}=3$", "$x=3\\cdot5=15$"],
          ],
          caption: "Each row shows the inverse operation. Do it to both sides.",
        },
        {
          type: "try",
          prompt: "Solve $x-8=-3$ and then $\\dfrac{x}{4}=-6$.",
          hint: "The first has a subtraction, so add. The second has a division, so multiply. Watch the signs.",
          answer: "$x-8+8=-3+8$, so $x=5$. For the second, $x=-6\\cdot4=-24$. Checks: $5-8=-3$ and $\\dfrac{-24}{4}=-6$.",
        },
      ],
    },
    {
      id: "two-step",
      title: "Two-step equations and the step-by-step method",
      blocks: [
        {
          type: "text",
          text: "In $3x+5=20$, two things were done to $x$: it was multiplied by $3$, then $5$ was added. To undo them, work **backward**: undo the last thing done first. Think of putting on socks and then shoes. To undo it, take off the shoes first.",
        },
        {
          type: "equation",
          name: "Solution of a two-step linear equation",
          latex: "ax+b=c \\quad\\Longrightarrow\\quad x=\\dfrac{c-b}{a}\\quad (a\\neq 0)",
          inWords: "To solve a x plus b equals c, subtract b from both sides, then divide by a.",
          symbols: [
            { symbol: "x", meaning: "The unknown number you are solving for." },
            { symbol: "a", meaning: "The coefficient of $x$. It cannot be $0$, or the letter would disappear." },
            { symbol: "b", meaning: "A constant added to $ax$ (it can be negative)." },
            { symbol: "c", meaning: "The number on the right side." },
            { symbol: "\\Longrightarrow", meaning: "An arrow meaning \"which leads to\"." },
            { symbol: "\\dfrac{c-b}{a}", meaning: "A fraction: the top is $c$ minus $b$ and the bottom is $a$. This is the result of the two undo steps." },
          ],
          use: "Use it to check your steps or to solve fast. For $ax+b=c$ the first undo step is subtracting $b$, the second is dividing by $a$.",
          example: "$3x+5=20$ has $a=3$, $b=5$, $c=20$. So $x=\\dfrac{20-5}{3}=\\dfrac{15}{3}=5$. Check: $3\\cdot5+5=20$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why undo in reverse order? The letter was built up in layers, and you can only reach the inner layer by removing the outer one. In $3x+5=20$, the $5$ is on the outside. If you divided by $3$ first, you would have to divide the $5$ too, which makes more work and more chances to slip.",
        },
      ],
      subsections: [
        {
          id: "method",
          title: "The method, in order",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "**Clean up each side.** If there are parentheses, multiply the number outside by every term inside (the **distributive property**, taught in the next section). Then add the like terms on each side.",
                "**Clear fractions** if there are any: multiply every term by a number that all the bottoms divide into (the **common denominator**, taught in the fractions section).",
                "**Gather the letters** on one side by adding or subtracting a letter term on both sides. Gather the constants on the other side.",
                "**Undo the addition or subtraction** with the inverse operation on both sides.",
                "**Undo the multiplication or division** by dividing both sides by the coefficient.",
                "**Check** by putting the answer into the original equation.",
              ],
            },
            {
              type: "example",
              title: "Two steps: $3x-5=16$",
              problem: "Solve $3x-5=16$.",
              steps: [
                { text: "The last thing done to $x$ was subtracting $5$. Undo it by adding $5$ to both sides. $16+5=21$.", math: "3x-5+5=16+5\\ \\Rightarrow\\ 3x=21" },
                { text: "Now $x$ is multiplied by $3$. Undo that by dividing both sides by $3$. $21\\div3=7$.", math: "\\dfrac{3x}{3}=\\dfrac{21}{3}\\ \\Rightarrow\\ x=7" },
                { text: "Check in the original equation. $3\\cdot7=21$ and $21-5=16$.", math: "3(7)-5=16" },
              ],
              answer: "$x=7$.",
            },
            {
              type: "example",
              title: "Two steps with a negative: $-4x+9=-11$",
              problem: "Solve $-4x+9=-11$.",
              steps: [
                { text: "Undo the $+9$ by subtracting $9$ from both sides. On the right, $-11-9=-20$.", math: "-4x+9-9=-11-9\\ \\Rightarrow\\ -4x=-20" },
                { text: "The coefficient is $-4$. Divide both sides by $-4$. A negative divided by a negative is positive, so $-20\\div(-4)=5$.", math: "\\dfrac{-4x}{-4}=\\dfrac{-20}{-4}\\ \\Rightarrow\\ x=5" },
                { text: "Check. $-4\\cdot5=-20$ and $-20+9=-11$.", math: "-4(5)+9=-11" },
              ],
              answer: "$x=5$.",
            },
          ],
        },
      ],
    },
    {
      id: "distribute-combine",
      title: "Clean up first: distributing and combining",
      blocks: [
        {
          type: "text",
          text: "Sometimes an equation has parentheses or several like terms. Tidy each side first so that it looks like a one-step or two-step equation.",
        },
        {
          type: "equation",
          name: "Distributive property",
          latex: "a(b+c)=ab+ac",
          inWords: "A number outside parentheses multiplies every term inside.",
          symbols: [
            { symbol: "a", meaning: "The number outside the parentheses. It multiplies each term inside." },
            { symbol: "b", meaning: "The first term inside the parentheses." },
            { symbol: "c", meaning: "The second term inside the parentheses." },
            { symbol: "ab", meaning: "$a$ times $b$." },
          ],
          use: "Use it to remove parentheses. It also works with subtraction: $a(b-c)=ab-ac$. If $a$ is negative, watch the signs.",
          example: "$4(x+3)=4\\cdot x+4\\cdot3=4x+12$.",
        },
        {
          type: "example",
          title: "Distribute, combine, then solve",
          problem: "Solve $3(2x-1)+4=5x+2$.",
          steps: [
            { text: "Distribute the $3$ to both terms in the parentheses. $3\\cdot2x=6x$ and $3\\cdot(-1)=-3$.", math: "6x-3+4=5x+2" },
            { text: "Combine the like terms (plain numbers) on the left. $-3+4=1$.", math: "6x+1=5x+2" },
            { text: "Gather the letters on the left by subtracting $5x$ from both sides. $6x-5x=x$.", math: "6x+1-5x=5x+2-5x\\ \\Rightarrow\\ x+1=2" },
            { text: "Subtract $1$ from both sides to isolate $x$.", math: "x=1" },
            { text: "Check in the original. Left: $3(2\\cdot1-1)+4=3(1)+4=7$. Right: $5\\cdot1+2=7$.", math: "7=7" },
          ],
          answer: "$x=1$.",
        },
      ],
    },
    {
      id: "both-sides",
      title: "Letters on both sides",
      blocks: [
        {
          type: "text",
          text: "When the letter appears on both sides, first move all the letter terms to **one** side. Add or subtract a letter term on both sides, just like a number. It is easiest to move the smaller letter term, so the coefficient stays positive.",
        },
        {
          type: "example",
          title: "Letters on both sides: $2(x+3)=5x-9$",
          problem: "Solve $2(x+3)=5x-9$.",
          steps: [
            { text: "Distribute the $2$ on the left. $2\\cdot x=2x$ and $2\\cdot3=6$.", math: "2x+6=5x-9" },
            { text: "The smaller letter term is $2x$. Subtract $2x$ from both sides so the letter is only on the right. $5x-2x=3x$.", math: "6=3x-9" },
            { text: "Add $9$ to both sides to move the constant away from $3x$. $6+9=15$.", math: "15=3x" },
            { text: "Divide both sides by $3$. $15\\div3=5$.", math: "5=x" },
            { text: "Check in the original. Left: $2(5+3)=16$. Right: $5\\cdot5-9=16$.", math: "16=16" },
          ],
          answer: "$x=5$. The answer can sit on either side: $5=x$ means the same as $x=5$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 6],
              y: [-1, 11],
              curves: [
                { kind: "fn", expr: "2*x+1", domain: [-1, 5], tone: "accent", label: "y=2x+1" },
                { kind: "fn", expr: "x+4", domain: [-1, 6], tone: "success", label: "y=x+4" },
              ],
              points: [{ x: 3, y: 7, label: "(3, 7)", tone: "warning" }],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "To solve $2x+1=x+4$, ask where the two lines have the same height. They cross at $x=3$, where both equal $7$. So the solution is $3$.",
          },
        },
        {
          type: "try",
          prompt: "Solve $7x-4=2x+11$.",
          hint: "Subtract $2x$ from both sides first, then add $4$.",
          answer: "$5x-4=11$, then $5x=15$, so $x=3$. Check: left $7\\cdot3-4=17$, right $2\\cdot3+11=17$.",
        },
      ],
    },
    {
      id: "fractions",
      title: "Equations with fractions",
      blocks: [
        {
          type: "text",
          text: "Fractions make arithmetic slower, so remove them first. The **common denominator** is a number that every denominator divides into evenly. (The **denominator** is the bottom of a fraction.) Multiply **every term** on both sides by it, and every fraction turns into a whole number.",
        },
        {
          type: "equation",
          name: "Clearing fractions",
          latex: "\\dfrac{a}{d}+\\dfrac{b}{e}=c\\ \\Longrightarrow\\ L\\cdot\\dfrac{a}{d}+L\\cdot\\dfrac{b}{e}=L\\cdot c",
          inWords: "Multiply every term by L, a number that both bottoms divide into evenly. Then no fractions remain.",
          symbols: [
            { symbol: "a,\\ b", meaning: "The numerators (tops) of the fractions. They may contain the letter." },
            { symbol: "d,\\ e", meaning: "The denominators (bottoms). Neither can be $0$." },
            { symbol: "c", meaning: "The number on the right side." },
            { symbol: "L", meaning: "The common denominator, a multiple of both $d$ and $e$. The smallest one is the least common multiple." },
          ],
          use: "Use it whenever an equation has fractions. Multiply **every** term, including terms with no fraction.",
          example: "$\\dfrac{x}{2}+\\dfrac{x}{3}=5$ has $d=2$, $e=3$, so $L=6$. Then $6\\cdot\\dfrac{x}{2}=3x$ and $6\\cdot\\dfrac{x}{3}=2x$ and $6\\cdot5=30$, giving $3x+2x=30$.",
        },
        {
          type: "example",
          title: "A fraction on each side of the letter",
          problem: "Solve $\\dfrac{x+1}{2}-\\dfrac{x}{3}=2$.",
          steps: [
            { text: "The bottoms are $2$ and $3$. The smallest number both divide into is $6$. Multiply every term by $6$.", math: "6\\cdot\\dfrac{x+1}{2}-6\\cdot\\dfrac{x}{3}=6\\cdot2" },
            { text: "Simplify each product. $6\\div2=3$, so the first is $3(x+1)$. $6\\div3=2$, so the second is $2x$. The right side is $12$.", math: "3(x+1)-2x=12" },
            { text: "Distribute the $3$.", math: "3x+3-2x=12" },
            { text: "Combine like terms: $3x-2x=x$.", math: "x+3=12" },
            { text: "Subtract $3$ from both sides.", math: "x=9" },
            { text: "Check in the original. $\\dfrac{9+1}{2}=5$ and $\\dfrac{9}{3}=3$, and $5-3=2$.", math: "5-3=2" },
          ],
          answer: "$x=9$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "When you multiply by the common denominator, multiply **every** term, including the one with no fraction. In $\\dfrac{x}{2}+3=5$, multiplying by $2$ gives $x+6=10$, not $x+3=10$. A top with two terms, like $x+1$, goes in parentheses: $3(x+1)$.",
        },
        {
          type: "try",
          prompt: "Solve $\\dfrac{x}{3}+\\dfrac{1}{2}=\\dfrac{5}{6}$.",
          hint: "The bottoms are $3$, $2$ and $6$. Multiply every term by $6$.",
          answer: "$6\\cdot\\dfrac{x}{3}+6\\cdot\\dfrac12=6\\cdot\\dfrac56$ gives $2x+3=5$, so $2x=2$ and $x=1$. Check: $\\dfrac13+\\dfrac12=\\dfrac26+\\dfrac36=\\dfrac56$.",
        },
      ],
    },
    {
      id: "special-cases",
      title: "No solution and infinitely many solutions",
      blocks: [
        {
          type: "text",
          text: "Most equations in this unit have exactly one solution. Sometimes the letters cancel completely and you are left with a plain statement of numbers. Look at whether that statement is true or false.",
        },
        {
          type: "table",
          headers: ["You end with", "What it means", "Example", "Number of solutions"],
          rows: [
            ["$x=\\text{a number}$", "One value works", "$2x+1=9$ gives $x=4$", "exactly one"],
            ["a **false** statement, like $3=7$", "No value of $x$ can make both sides equal", "$2x+3=2x+7$ gives $3=7$", "none"],
            ["a **true** statement, like $3=3$", "Every value of $x$ works", "$3(x+1)=3x+3$ gives $3=3$", "infinitely many (all numbers)"],
          ],
        },
        {
          type: "example",
          title: "An equation with no solution",
          problem: "Solve $2x+3=2x+7$.",
          steps: [
            { text: "Subtract $2x$ from both sides to gather the letters.", math: "2x+3-2x=2x+7-2x\\ \\Rightarrow\\ 3=7" },
            { text: "The letter has vanished and what is left is false, because $3$ is not $7$. No number can fix that.", math: "3\\neq7" },
          ],
          answer: "No solution. Check with $x=0$: the left is $3$ and the right is $7$. They never match, whatever $x$ is.",
        },
        {
          type: "example",
          title: "An equation with infinitely many solutions",
          problem: "Solve $3(x+1)=3x+3$.",
          steps: [
            { text: "Distribute the $3$ on the left.", math: "3x+3=3x+3" },
            { text: "Subtract $3x$ from both sides. The letter vanishes and what is left is true.", math: "3=3" },
          ],
          answer: "Infinitely many solutions: every number works. Check with $x=10$: left $3\\cdot11=33$, right $30+3=33$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 6],
              y: [0, 14],
              curves: [
                { kind: "fn", expr: "2*x+3", domain: [-1, 5], tone: "accent", label: "y=2x+3" },
                { kind: "fn", expr: "2*x+7", domain: [-1, 3.5], tone: "danger", label: "y=2x+7" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "The two sides of $2x+3=2x+7$, drawn as lines. They are parallel, so they never meet. That is why there is no solution.",
          },
        },
      ],
    },
    {
      id: "literal",
      title: "Literal equations: solving a formula for one letter",
      blocks: [
        {
          type: "text",
          text: "A **literal equation** is an equation with several letters, such as a formula. To \"solve for\" one letter means to get that letter alone, treating the other letters as if they were numbers. The steps are the same as before. The answer is an expression, not a number.",
        },
        {
          type: "list",
          items: [
            "Pick the letter you want alone. Everything else is moved away from it.",
            "Undo operations in **reverse order**, on both sides.",
            "Do not combine unlike letters. $2l+2w$ cannot be shortened.",
          ],
        },
        {
          type: "equation",
          name: "Perimeter of a rectangle, solved for width",
          latex: "P=2l+2w \\quad\\Longrightarrow\\quad w=\\dfrac{P-2l}{2}",
          inWords: "The distance around a rectangle is two lengths plus two widths. Solved for the width: subtract two lengths from the perimeter, then divide by two.",
          symbols: [
            { symbol: "P", meaning: "The perimeter: the total distance around the outside of the rectangle." },
            { symbol: "l", meaning: "The length of the rectangle (letter l, not the number 1)." },
            { symbol: "w", meaning: "The width of the rectangle." },
            { symbol: "2l", meaning: "Two times the length. A rectangle has two lengths." },
            { symbol: "\\dfrac{P-2l}{2}", meaning: "The top is $P$ minus $2l$. The whole top is divided by $2$." },
          ],
          use: "Use it when you know the perimeter and the length and want the width.",
          example: "A rectangle has $P=30$ and $l=9$. Then $w=\\dfrac{30-2\\cdot9}{2}=\\dfrac{30-18}{2}=\\dfrac{12}{2}=6$. Check: $2\\cdot9+2\\cdot6=30$.",
        },
        {
          type: "equation",
          name: "Slope-intercept form, solved for x",
          latex: "y=mx+b \\quad\\Longrightarrow\\quad x=\\dfrac{y-b}{m}\\quad (m\\neq0)",
          inWords: "To get x alone from y equals m x plus b, subtract b from both sides, then divide by m.",
          symbols: [
            { symbol: "y", meaning: "The output: the height of the line at a given $x$." },
            { symbol: "m", meaning: "The slope: how much $y$ changes when $x$ goes up by $1$. It cannot be $0$ here, because you divide by it." },
            { symbol: "x", meaning: "The input, the letter now being solved for." },
            { symbol: "b", meaning: "The $y$-intercept: the value of $y$ when $x=0$." },
          ],
          use: "Use it when you know a height $y$ on a line and want to know the matching $x$. You will use the line form $y=mx+b$ when you study lines.",
          example: "For $y=3x+2$ with $y=14$: $x=\\dfrac{14-2}{3}=\\dfrac{12}{3}=4$. Check: $3\\cdot4+2=14$.",
        },
        {
          type: "example",
          title: "Solve a formula for one letter",
          problem: "The area of a triangle is $A=\\dfrac{1}{2}bh$. Solve for $h$, then find $h$ when $A=24$ and $b=8$.",
          steps: [
            { text: "Here $A$ is the area, $b$ is the base and $h$ is the height. The letter $h$ is multiplied by $\\tfrac12$ and by $b$. Clear the fraction by multiplying both sides by $2$.", math: "2A=bh" },
            { text: "Now $h$ is multiplied by $b$. Undo that by dividing both sides by $b$. This needs $b\\neq0$.", math: "h=\\dfrac{2A}{b}" },
            { text: "Put in the numbers. $2\\cdot24=48$ and $48\\div8=6$.", math: "h=\\dfrac{2\\cdot24}{8}=\\dfrac{48}{8}=6" },
            { text: "Check in the original formula. $\\tfrac12\\cdot8\\cdot6=24$.", math: "A=24" },
          ],
          answer: "$h=\\dfrac{2A}{b}$, and with the given numbers $h=6$.",
        },
        {
          type: "try",
          prompt: "Solve $A=\\dfrac{1}{2}bh$ for $b$. Then find $b$ when $A=30$ and $h=5$.",
          hint: "Multiply both sides by $2$, then divide by $h$.",
          answer: "$b=\\dfrac{2A}{h}$. With $A=30$ and $h=5$: $b=\\dfrac{60}{5}=12$. Check: $\\tfrac12\\cdot12\\cdot5=30$.",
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
            ["Changing only one side", "The equation is no longer balanced.", "Do the same operation to both sides."],
            ["$2(x+3)=2x+3$", "The $2$ must multiply every term inside.", "$2(x+3)=2x+6$"],
            ["$3x+5=20\\ \\Rightarrow\\ x+5=\\dfrac{20}{3}$", "Dividing by $3$ must hit every term, including $5$.", "Subtract $5$ first: $3x=15$, then $x=5$."],
            ["$-2x=8\\ \\Rightarrow\\ x=4$", "Divide by the coefficient $-2$ including its sign. A positive divided by a negative is negative, so $8\\div(-2)=-4$.", "$x=-4$. Check: $-2\\cdot(-4)=8$."],
            ["$\\dfrac{x}{2}+3=5\\ \\Rightarrow\\ x+3=10$", "Multiplying by $2$ must also hit the $3$.", "$x+6=10$, so $x=4$."],
            ["$2x+3x=5x^2$", "Adding like terms adds coefficients only.", "$2x+3x=5x$"],
            ["Stopping at $0=0$ and saying $x=0$", "A true statement without the letter means every number works.", "Infinitely many solutions."],
            ["Skipping the check", "A small slip goes unnoticed.", "Put the answer into the original equation."],
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "More worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: one step",
          problem: "Solve $x+12=5$.",
          steps: [
            { text: "$12$ is added to $x$. Undo it by subtracting $12$ from both sides. $5-12=-7$.", math: "x+12-12=5-12" },
            { text: "Write the result.", math: "x=-7" },
            { text: "Check. $-7+12=5$.", math: "-7+12=5" },
          ],
          answer: "$x=-7$.",
        },
        {
          type: "example",
          title: "Medium: letters on both sides",
          problem: "Solve $4(x-1)=2x+6$.",
          steps: [
            { text: "Distribute the $4$. $4\\cdot x=4x$ and $4\\cdot(-1)=-4$.", math: "4x-4=2x+6" },
            { text: "Subtract $2x$ from both sides to gather the letters. $4x-2x=2x$.", math: "2x-4=6" },
            { text: "Add $4$ to both sides. $6+4=10$.", math: "2x=10" },
            { text: "Divide both sides by $2$.", math: "x=5" },
            { text: "Check. Left: $4(5-1)=16$. Right: $2\\cdot5+6=16$.", math: "16=16" },
          ],
          answer: "$x=5$.",
        },
        {
          type: "example",
          title: "Hard: a word problem",
          problem: "A gym charges a \\$20 sign-up fee plus \\$15 per month. Another gym charges no fee and \\$25 per month. After how many months do the two gyms cost the same?",
          steps: [
            { text: "Let $m$ be the number of months. The first gym costs the fee plus $15$ for each month.", math: "20+15m" },
            { text: "The second gym costs $25$ for each month.", math: "25m" },
            { text: "The costs are the same when the two expressions are equal. Write that as an equation.", math: "20+15m=25m" },
            { text: "Subtract $15m$ from both sides to gather the letters. $25m-15m=10m$.", math: "20=10m" },
            { text: "Divide both sides by $10$.", math: "m=2" },
            { text: "Check. First gym: $20+15\\cdot2=50$. Second gym: $25\\cdot2=50$.", math: "50=50" },
          ],
          answer: "After $2$ months, both gyms have cost \\$50 in total.",
        },
        {
          type: "try",
          prompt: "Solve $2(3x-1)=4x+6$.",
          hint: "Distribute first, then gather the letters on the left.",
          answer: "$6x-2=4x+6$, so $2x-2=6$, then $2x=8$ and $x=4$. Check: left $2(12-1)=22$, right $16+6=22$.",
        },
        {
          type: "try",
          prompt: "Solve $5x-7=5(x+2)$. How many solutions does it have?",
          hint: "Distribute the $5$, then subtract $5x$ from both sides and see whether the result is true or false.",
          answer: "$5x-7=5x+10$. Subtracting $5x$ gives $-7=10$, which is false. There is **no solution**.",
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
            "**Linear review and systems (Unit 1):** finding where two lines meet means setting two expressions equal, as in the picture above.",
            "**Inverse functions (Unit 1):** to find an inverse you swap $x$ and $y$ and then solve for $y$. That is solving a literal equation.",
            "**Absolute value equations (Unit 1):** $|x-3|=5$ splits into two ordinary linear equations, $x-3=5$ and $x-3=-5$.",
            "**Exponential and log equations (Unit 3):** after you rewrite $2^{x+1}=2^5$ as $x+1=5$, you finish by solving a linear equation.",
            "**Rational equations (Unit 6):** you clear fractions by multiplying every term by a common denominator, exactly as above, then solve.",
            "**Geometry formulas (Units 4 and 5):** you often solve a volume or area formula for a radius or height.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Equation and solution", "A solution makes both sides equal. Check by substituting into the original.", "$x=5$ in $3x-4=11$: $11=11$"],
      ["Inverse operations", "Add and subtract undo each other. Multiply and divide undo each other. Do it to both sides.", "$x+6=10\\Rightarrow x=4$"],
      ["Two-step equation", "Undo in reverse order: add or subtract first, then divide.", "$3x-5=16\\Rightarrow x=7$"],
      ["Distribute and combine", "$a(b+c)=ab+ac$. Combine like terms on each side first.", "$2(x+3)=2x+6$"],
      ["Letters on both sides", "Move the letter terms to one side, then solve.", "$2x+6=5x-9\\Rightarrow x=5$"],
      ["Fractions", "Multiply every term by the common denominator.", "$\\dfrac{x}{2}+\\dfrac{x}{3}=5\\Rightarrow x=6$"],
      ["No or infinite solutions", "False statement left: none. True statement left: all numbers.", "$3=7$ none, $3=3$ all"],
      ["Literal equations", "Treat other letters as numbers and undo in reverse order.", "$A=\\tfrac12bh\\Rightarrow h=\\dfrac{2A}{b}$"],
    ],
    caption: "Always check your answer in the original equation. Whenever you divide, the number you divide by cannot be $0$.",
  },
  practice: ["f.solve-linear.multi-step", "f.solve-linear.literal-equations", "f.solve-linear.word-equations"],
};
