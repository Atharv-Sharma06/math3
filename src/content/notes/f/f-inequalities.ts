import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-inequalities",
  unitId: "f",
  title: "Inequalities",
  subtitle: "Statements that compare two values, and how to solve and graph them.",
  bigIdea:
    "An **inequality** says one value is bigger or smaller than another, so its answer is a whole range of numbers instead of one number. You solve it almost like an equation, with one new rule: flip the sign when you multiply or divide by a negative. Math 3 uses this all the time: whenever a problem asks which inputs are allowed, or asks for an answer in interval notation (a short way to write a range of numbers), you are using inequalities.",
  before: ["f-signed-arithmetic", "f-variables-expressions", "f-solving-equations"],
  videos: [
    {
      youtubeId: "DrZJKdXlZ3I",
      title: "How To Solve Linear Inequalities, Basic Introduction, Algebra",
      seconds: 384,
      why: "A short introduction to solving linear inequalities. It goes with the section **Solving an inequality, step by step**.",
    },
    {
      youtubeId: "KkiYqww4eg0",
      title: "How To Plot Inequalities on a Number Line",
      seconds: 364,
      why: "A video on plotting inequalities on a number line. It goes with the section **Picture first: the number line**.",
    },
    {
      youtubeId: "msiceXvwriE",
      title: "How To Solve Compound Inequalities",
      seconds: 623,
      why: "A video on solving compound inequalities. It goes with the section **Compound inequalities: and, or**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What an inequality is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a roller coaster sign that says \"You must be at least 48 inches tall.\" It does not name one height. Every height from 48 inches up is allowed. Math has a short way to write rules like this, and it is called an inequality.",
        },
        {
          type: "list",
          items: [
            "An **equation** says two things are **equal**. It usually has one answer, or a few.",
            "An **inequality** says two things are **not necessarily equal**: one is bigger or smaller. It usually has **infinitely many** answers.",
            "Real limits are inequalities: a speed limit, a minimum score to pass, a budget you cannot go over.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will write answers as inequalities and in interval notation. This page starts from nothing and teaches the tools one at a time: the symbols, the number line picture, the solving rules, the words \"and\" and \"or\", and interval notation.",
        },
      ],
    },
    {
      id: "words",
      title: "The words and symbols you need",
      blocks: [
        {
          type: "term",
          term: "Inequality",
          meaning: "A statement that compares two values using one of the symbols $<$, $>$, $\\le$ or $\\ge$.",
          example: "$x>3$ says $x$ is any number bigger than 3.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number we do not know yet.",
          example: "In $x+2<9$, the letter $x$ is the variable.",
        },
        {
          type: "term",
          term: "Solution",
          meaning: "A number that makes the inequality true when you put it in place of the variable.",
          example: "For $x>3$, the number 5 is a solution because $5>3$ is true. The number 2 is not, because $2>3$ is false.",
        },
        {
          type: "term",
          term: "Solution set",
          meaning: "All of the solutions together. For an inequality this is a whole range of numbers, not a single number.",
          example: "The solution set of $x>3$ includes 3.1, 4, 100 and every other number bigger than 3.",
        },
        {
          type: "table",
          headers: ["Symbol", "Read aloud", "Meaning", "Is 5 a solution of ... ?"],
          rows: [
            ["$x<5$", "x is less than 5", "x is smaller than 5, and 5 itself is not included", "No, $5<5$ is false"],
            ["$x\\le5$", "x is less than or equal to 5", "x is smaller than 5 or exactly 5", "Yes, $5\\le5$ is true"],
            ["$x>5$", "x is greater than 5", "x is bigger than 5, and 5 itself is not included", "No, $5>5$ is false"],
            ["$x\\ge5$", "x is greater than or equal to 5", "x is bigger than 5 or exactly 5", "Yes, $5\\ge5$ is true"],
          ],
          caption: "The small end of the symbol points at the smaller number. A line under the symbol means \"or equal to\".",
        },
        {
          type: "callout",
          tone: "tip",
          text: "The symbol is like an open mouth that wants to eat the bigger number. In $3<8$ the wide opening faces 8, and the point faces 3. You can always read an inequality in either direction: $3<8$ and $8>3$ say the same thing.",
        },
      ],
    },
    {
      id: "picture",
      title: "Picture first: the number line",
      blocks: [
        {
          type: "text",
          text: "A **number line** is a straight line with numbers placed in order, smaller on the left and bigger on the right. Because a solution set has so many numbers, you show it by **shading** a part of the line.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -2,
              max: 10,
              parts: [{ lo: 3, hi: Infinity, loClosed: false, hiClosed: false }],
            },
            caption: "The graph of $x>3$. The open circle at 3 means 3 is not a solution. The shading to the right covers every number bigger than 3.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -2,
              max: 10,
              parts: [{ lo: -Infinity, hi: 5, loClosed: false, hiClosed: true }],
            },
            caption: "The graph of $x\\le5$. The closed (filled) circle at 5 means 5 is a solution. The shading to the left covers every number smaller than 5.",
          },
        },
      ],
      subsections: [
        {
          id: "open-closed",
          title: "Open circle or closed circle",
          blocks: [
            {
              type: "table",
              headers: ["Symbol", "Circle at the end value", "Why", "Shade toward"],
              rows: [
                ["$<$", "Open (empty)", "The end value itself is not a solution", "Smaller numbers (left)"],
                ["$\\le$", "Closed (filled)", "The end value is a solution", "Smaller numbers (left)"],
                ["$>$", "Open (empty)", "The end value itself is not a solution", "Bigger numbers (right)"],
                ["$\\ge$", "Closed (filled)", "The end value is a solution", "Bigger numbers (right)"],
              ],
              caption: "Some books use a round bracket or a square bracket on the number line instead of circles. They mean the same thing.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "To pick the shading direction, test one number. For $x>3$, try 10. The statement $10>3$ is true, so shade the side that holds 10, which is the right side.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      title: "The rules for solving, one at a time",
      blocks: [
        {
          type: "text",
          text: "To **solve** an inequality means to get the variable alone on one side, so the solution set is easy to read. You use the same idea as in equations: do the same thing to both sides. The next three rules say which operations keep the inequality true.",
        },
      ],
      subsections: [
        {
          id: "add-subtract",
          title: "Adding or subtracting the same number",
          blocks: [
            {
              type: "text",
              text: "Start from a true statement, $2<5$. Add 10 to both sides: $12<15$ is still true. Subtract 4 from both sides: $-2<1$ is still true. Moving both numbers the same distance along the number line keeps their order.",
            },
            {
              type: "equation",
              name: "Addition and subtraction property of inequality",
              latex: "a<b \\;\\Rightarrow\\; a+c<b+c \\quad\\text{and}\\quad a-c<b-c",
              inWords: "If a is less than b, then adding the same number c to both sides, or subtracting it from both sides, keeps the sign the same.",
              symbols: [
                { symbol: "a", meaning: "The number on the left side." },
                { symbol: "b", meaning: "The number on the right side." },
                { symbol: "c", meaning: "Any number you choose to add or subtract. It can be positive or negative." },
                { symbol: "<", meaning: "\"Is less than\". The same rule works for $>$, $\\le$ and $\\ge$." },
                { symbol: "\\Rightarrow", meaning: "\"Implies\", or \"so it follows that\"." },
              ],
              use: "Use it to move a number from one side to the other, as you do in equations. The sign does not change.",
              example: "$x+4<9$. Subtract 4 from both sides: $x+4-4<9-4$, so $x<5$.",
            },
          ],
        },
        {
          id: "multiply-positive",
          title: "Multiplying or dividing by a positive number",
          blocks: [
            {
              type: "text",
              text: "Start from $2<5$. Multiply both sides by 3: $6<15$ is true. Divide both sides by 2: $1<2.5$ is true. Multiplying by a positive number stretches or shrinks the number line but does not turn it around.",
            },
            {
              type: "equation",
              name: "Multiplying or dividing by a positive number",
              latex: "a<b \\text{ and } c>0 \\;\\Rightarrow\\; ac<bc \\quad\\text{and}\\quad \\dfrac{a}{c}<\\dfrac{b}{c}",
              inWords: "If a is less than b and c is a positive number, then multiplying or dividing both sides by c keeps the sign the same.",
              symbols: [
                { symbol: "a", meaning: "The number on the left side." },
                { symbol: "b", meaning: "The number on the right side." },
                { symbol: "c>0", meaning: "The number you multiply or divide by. The condition $c>0$ means it is positive." },
                { symbol: "ac", meaning: "$a$ times $c$. Letters written side by side mean multiply." },
                { symbol: "\\dfrac{a}{c}", meaning: "$a$ divided by $c$." },
              ],
              use: "Use it when the number in front of the variable is positive, as in $4x\\ge12$.",
              example: "$4x\\ge12$. Divide both sides by 4: $\\dfrac{4x}{4}\\ge\\dfrac{12}{4}$, so $x\\ge3$.",
            },
          ],
        },
        {
          id: "multiply-negative",
          title: "Multiplying or dividing by a negative number: flip the sign",
          blocks: [
            {
              type: "text",
              text: "This is the one new rule. Start from the true statement $2<5$ and multiply both sides by $-1$. You get $-2$ and $-5$. On the number line, $-5$ is to the left of $-2$, so $-2>-5$. The order reversed. If you had kept the $<$ you would have written $-2<-5$, which is false.",
            },
            {
              type: "table",
              headers: ["Start", "Multiply both sides by", "Result with the same sign", "Is it true?", "Correct result"],
              rows: [
                ["$2<5$", "$3$", "$6<15$", "Yes", "$6<15$ (no flip)"],
                ["$2<5$", "$-1$", "$-2<-5$", "No", "$-2>-5$ (flip)"],
                ["$2<5$", "$-3$", "$-6<-15$", "No", "$-6>-15$ (flip)"],
              ],
              caption: "Multiplying by a negative number moves every number to the other side of 0, which reverses their order.",
            },
            {
              type: "equation",
              name: "Multiplying or dividing by a negative number",
              latex: "a<b \\text{ and } c<0 \\;\\Rightarrow\\; ac>bc \\quad\\text{and}\\quad \\dfrac{a}{c}>\\dfrac{b}{c}",
              inWords: "If a is less than b and c is a negative number, then multiplying or dividing both sides by c flips the sign: less than becomes greater than.",
              symbols: [
                { symbol: "a", meaning: "The number on the left side." },
                { symbol: "b", meaning: "The number on the right side." },
                { symbol: "c<0", meaning: "The number you multiply or divide by. The condition $c<0$ means it is negative." },
                { symbol: ">", meaning: "\"Is greater than\". The sign has flipped from $<$ to $>$. Likewise $>$ becomes $<$, $\\le$ becomes $\\ge$, and $\\ge$ becomes $\\le$." },
              ],
              use: "Use it whenever you divide or multiply by a negative number, such as when the variable has a negative number in front of it: $-2x>8$.",
              example: "$-2x>8$. Divide both sides by $-2$ and flip: $\\dfrac{-2x}{-2}<\\dfrac{8}{-2}$, so $x<-4$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Bigger numbers are further right on the number line. Multiplying by a negative number reflects the line across 0, so numbers that were on the right end up on the left. The one that was bigger becomes smaller. That is why the sign has to turn around. Adding or subtracting only slides the line, so nothing flips.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Flip the sign only when you **multiply or divide** by a negative number. Do not flip when you **add or subtract** a negative number, and do not flip because a number in the problem is negative. In $x-3<-8$, add 3 to both sides to get $x<-5$. There is no flip.",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Solving an inequality, step by step",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Clear parentheses** with the distributive property (multiply the number outside the parentheses by each term inside them), and combine like terms on each side.",
            "**Collect the variable terms** on one side by adding or subtracting. Collect the plain numbers on the other side.",
            "**Divide by the number in front of the variable.** If that number is negative, flip the sign.",
            "**Check** one number from your solution set, and one number outside it, in the original inequality.",
            "**Graph** or write the answer in the form that was asked for.",
          ],
        },
        {
          type: "example",
          title: "Easy: one flip-free inequality",
          problem: "Solve $3x+5\\le20$ and graph the answer.",
          steps: [
            { text: "The variable term is $3x$, and 5 is being added to it. Subtract 5 from both sides to undo that. The sign stays the same.", math: "3x+5-5\\le20-5\\;\\Rightarrow\\;3x\\le15" },
            { text: "The variable is multiplied by 3. Divide both sides by 3 to get $x$ alone. 3 is positive, so there is no flip.", math: "\\dfrac{3x}{3}\\le\\dfrac{15}{3}\\;\\Rightarrow\\;x\\le5" },
            { text: "Check inside the set with $x=0$: $3(0)+5=5$, and $5\\le20$ is true. Check the end value $x=5$: $3(5)+5=20$, and $20\\le20$ is true. Check outside with $x=6$: $3(6)+5=23$, and $23\\le20$ is false.", math: "x=5:\\;20\\le20\\;\\checkmark\\qquad x=6:\\;23\\le20\\;\\times" },
            { text: "The sign is $\\le$, so 5 is included: draw a closed circle at 5 and shade to the left.", math: "x\\le5" },
          ],
          answer: "$x\\le5$. The graph is a closed circle at 5 with shading to the left.",
        },
        {
          type: "example",
          title: "Medium: dividing by a negative",
          problem: "Solve $-2x+7>15$.",
          steps: [
            { text: "Subtract 7 from both sides to move the plain number away from the variable term.", math: "-2x+7-7>15-7\\;\\Rightarrow\\;-2x>8" },
            { text: "The variable is multiplied by $-2$. Divide both sides by $-2$. This is a negative number, so flip $>$ into $<$.", math: "\\dfrac{-2x}{-2}<\\dfrac{8}{-2}" },
            { text: "Compute $8\\div(-2)=-4$.", math: "x<-4" },
            { text: "Check with $x=-5$ (inside): $-2(-5)+7=10+7=17$, and $17>15$ is true. Check $x=-4$ (end value): $-2(-4)+7=8+7=15$, and $15>15$ is false, which is why the circle is open. Check $x=0$ (outside): $-2(0)+7=7$, and $7>15$ is false.", math: "x=-5:\\;17>15\\;\\checkmark" },
          ],
          answer: "$x<-4$. The graph is an open circle at $-4$ with shading to the left.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -8,
              max: 4,
              parts: [{ lo: -Infinity, hi: -4, loClosed: false, hiClosed: false }],
            },
            caption: "The graph of $x<-4$ from the example above. Notice the answer points left even though the original sign was $>$, because of the flip.",
          },
        },
        {
          type: "example",
          title: "Hard: variables on both sides and parentheses",
          problem: "Solve $5-3(x-1)\\ge2x-7$.",
          steps: [
            { text: "Clear the parentheses. Multiply $-3$ by each term inside: $-3\\cdot x=-3x$ and $-3\\cdot(-1)=+3$.", math: "5-3x+3\\ge2x-7" },
            { text: "Combine the plain numbers on the left: $5+3=8$.", math: "8-3x\\ge2x-7" },
            { text: "Collect the $x$ terms on the right so the number in front of $x$ is positive. Add $3x$ to both sides.", math: "8\\ge5x-7" },
            { text: "Add 7 to both sides to move the plain number away from $5x$.", math: "15\\ge5x" },
            { text: "Divide both sides by 5. It is positive, so there is no flip.", math: "3\\ge x" },
            { text: "Read it from the $x$ side: $3\\ge x$ means the same as $x\\le3$. Check $x=0$: left side $5-3(-1)=8$, right side $-7$, and $8\\ge-7$ is true. Check $x=4$: left side $5-3(3)=-4$, right side $1$, and $-4\\ge1$ is false.", math: "x\\le3" },
          ],
          answer: "$x\\le3$. The graph is a closed circle at 3 with shading to the left.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "If you collect the $x$ terms on the side where the number in front of $x$ ends up positive, you avoid a flip altogether. In the last example, moving $-3x$ to the right gave $5x$ instead of $-5x$.",
        },
        {
          type: "try",
          prompt: "Solve $2x-9>5$.",
          hint: "Add 9 to both sides first, then divide by 2. Is 2 positive?",
          answer: "$2x>14$, so $x>7$. No flip, because you divided by a positive number. Check $x=8$: $2(8)-9=7$ and $7>5$ is true.",
        },
        {
          type: "try",
          prompt: "Solve $4-5x\\le19$.",
          hint: "Subtract 4 first. Then divide by $-5$ and flip the sign.",
          answer: "$-5x\\le15$. Divide by $-5$ and flip: $x\\ge-3$. Check $x=0$: $4-0=4$ and $4\\le19$ is true. Check $x=-4$: $4+20=24$ and $24\\le19$ is false.",
        },
      ],
    },
    {
      id: "compound",
      title: "Compound inequalities: \"and\" and \"or\"",
      blocks: [
        {
          type: "term",
          term: "Compound inequality",
          meaning: "Two inequalities joined by the word **and** or the word **or**.",
          example: "$x>-2$ and $x\\le4$ is an \"and\" inequality. $x<-2$ or $x\\ge3$ is an \"or\" inequality.",
        },
        {
          type: "table",
          headers: ["Joined by", "A number is a solution if ...", "Picture", "Shape of the answer"],
          rows: [
            ["**and**", "it makes **both** inequalities true", "The shading **overlaps**", "One piece, a stretch between two values"],
            ["**or**", "it makes **at least one** inequality true", "The shadings are **combined**", "Often two pieces that point away from each other"],
          ],
          caption: "\"And\" is the strict one: you must pass both tests. \"Or\" is the generous one: passing either test is enough.",
        },
      ],
      subsections: [
        {
          id: "and",
          title: "\"And\": the numbers between",
          blocks: [
            {
              type: "text",
              text: "An \"and\" inequality is often written as one chain, such as $-2<x\\le4$. Read it as \"$x$ is bigger than $-2$ **and** $x$ is at most 4\". The variable sits in the middle, so the solutions are between the two end values.",
            },
            {
              type: "equation",
              name: "Compound inequality \"and\" (chain form)",
              latex: "a<x\\le b",
              inWords: "x is greater than a and also less than or equal to b.",
              symbols: [
                { symbol: "x", meaning: "The unknown number." },
                { symbol: "a", meaning: "The lower end value. Because the sign next to it is $<$, $a$ is not included." },
                { symbol: "b", meaning: "The upper end value. Because the sign next to it is $\\le$, $b$ is included." },
                { symbol: "a<b", meaning: "The lower end must be smaller than the upper end, otherwise no number fits." },
              ],
              use: "Use it when $x$ must stay between two values. Any operation (add, subtract, multiply, divide) is done on **all three parts** at once, and the signs flip if you multiply or divide by a negative.",
              example: "$-2<x\\le4$ has solutions such as $0$, $-1.5$ and $4$. The number $-2$ is not a solution, and neither is 5.",
            },
            {
              type: "example",
              title: "Solve a chain inequality",
              problem: "Solve $-3<2x+1\\le9$ and graph the answer.",
              steps: [
                { text: "The variable is in the middle. To get $2x$ alone, subtract 1 from **all three parts**.", math: "-3-1<2x+1-1\\le9-1\\;\\Rightarrow\\;-4<2x\\le8" },
                { text: "Divide all three parts by 2. It is positive, so the signs stay.", math: "-2<x\\le4" },
                { text: "Check inside with $x=0$: $2(0)+1=1$, and $-3<1\\le9$ is true. Check the ends: $x=4$ gives $9$, and $9\\le9$ is true. $x=-2$ gives $-3$, and $-3<-3$ is false, so $-2$ is left out. Check outside with $x=5$: $11\\le9$ is false.", math: "x=0:\\;-3<1\\le9\\;\\checkmark" },
                { text: "Open circle at $-2$ (left out), closed circle at 4 (included), and shade between.", math: "-2<x\\le4" },
              ],
              answer: "$-2<x\\le4$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "number-line",
                  min: -4,
                  max: 6,
                  parts: [{ lo: -2, hi: 4, loClosed: false, hiClosed: true }],
                },
                caption: "The graph of $-2<x\\le4$: open at $-2$, closed at 4, shaded between.",
              },
            },
            {
              type: "example",
              title: "A chain with a negative divisor",
              problem: "Solve $-4\\le1-3x<10$.",
              steps: [
                { text: "Subtract 1 from all three parts to move the plain number away from the variable term.", math: "-5\\le-3x<9" },
                { text: "Divide all three parts by $-3$. It is negative, so flip **both** signs: $\\le$ becomes $\\ge$ and $<$ becomes $>$. Compute $-5\\div(-3)=\\tfrac53$, and $9\\div(-3)=-3$.", math: "\\dfrac53\\ge x>-3" },
                { text: "Rewrite with the smaller number on the left so it reads in the usual order. The sign keeps pointing the same way at each number: $x$ is bigger than $-3$, and $x$ is at most $\\tfrac53$.", math: "-3<x\\le\\dfrac53" },
                { text: "Check $x=0$: $1-0=1$, and $-4\\le1<10$ is true. Check $x=\\tfrac53$: $1-5=-4$, and $-4\\le-4$ is true. Check $x=-3$: $1+9=10$, and $10<10$ is false, so $-3$ is left out.", math: "x=0:\\;-4\\le1<10\\;\\checkmark" },
              ],
              answer: "$-3<x\\le\\dfrac53$.",
            },
          ],
        },
        {
          id: "or",
          title: "\"Or\": the numbers outside",
          blocks: [
            {
              type: "text",
              text: "An \"or\" inequality cannot be written as one chain. You solve each piece separately, then combine the answers. The typical answer is two pieces pointing in opposite directions.",
            },
            {
              type: "equation",
              name: "Compound inequality \"or\"",
              latex: "x<a \\quad\\text{or}\\quad x\\ge b",
              inWords: "x is less than a, or x is greater than or equal to b.",
              symbols: [
                { symbol: "x", meaning: "The unknown number." },
                { symbol: "a", meaning: "The end value of the left piece. Here it is not included." },
                { symbol: "b", meaning: "The end value of the right piece. Here it is included. Usually $a<b$ so the pieces do not overlap." },
                { symbol: "\\text{or}", meaning: "A number is a solution if it satisfies the left piece, the right piece, or both." },
              ],
              use: "Use it to describe values outside a middle gap. It appears often when you want values far away from a middle number, such as \"x is at most $-3$ or at least 7\".",
              example: "$x<-2$ or $x\\ge3$ has solutions $-5$ and $3$ and $10$. The number 0 is not a solution: it is neither less than $-2$ nor at least 3.",
            },
            {
              type: "example",
              title: "Solve an \"or\" inequality",
              problem: "Solve $2x-1<-5$ or $3x+2\\ge11$.",
              steps: [
                { text: "Solve the first piece. Add 1 to both sides, then divide by 2 (positive, no flip).", math: "2x<-4\\;\\Rightarrow\\;x<-2" },
                { text: "Solve the second piece. Subtract 2 from both sides, then divide by 3 (positive, no flip).", math: "3x\\ge9\\;\\Rightarrow\\;x\\ge3" },
                { text: "Because the word is \"or\", keep both pieces.", math: "x<-2\\quad\\text{or}\\quad x\\ge3" },
                { text: "Check three numbers. $x=-3$: $2(-3)-1=-7<-5$ is true. $x=0$: $-1<-5$ false, and $2\\ge11$ false, so 0 is not a solution. $x=3$: $3(3)+2=11\\ge11$ is true.", math: "x=0:\\;\\text{neither is true}" },
              ],
              answer: "$x<-2$ or $x\\ge3$. The graph has an open circle at $-2$ with shading left, and a closed circle at 3 with shading right.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "number-line",
                  min: -6,
                  max: 7,
                  parts: [
                    { lo: -Infinity, hi: -2, loClosed: false, hiClosed: false },
                    { lo: 3, hi: Infinity, loClosed: true, hiClosed: false },
                  ],
                },
                caption: "The graph of $x<-2$ or $x\\ge3$: two pieces pointing away from each other, with a gap in the middle.",
              },
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not write an \"or\" answer as a chain. $3\\le x<-2$ would mean $x$ is at least 3 and also less than $-2$, which no number can be. If the two pieces point away from each other, keep the word \"or\".",
            },
          ],
        },
      ],
    },
    {
      id: "interval-notation",
      title: "A first look at interval notation",
      blocks: [
        {
          type: "text",
          text: "**Interval notation** is a shorter way to write a solution set, using the two end values and brackets. It is the form you will see most in Math 3. It is a picture of the number line written in symbols.",
        },
        {
          type: "table",
          headers: ["Inequality", "Number line", "Interval notation"],
          rows: [
            ["$x>3$", "open circle at 3, shade right", "$(3,\\infty)$"],
            ["$x\\ge3$", "closed circle at 3, shade right", "$[3,\\infty)$"],
            ["$x<5$", "open circle at 5, shade left", "$(-\\infty,5)$"],
            ["$x\\le5$", "closed circle at 5, shade left", "$(-\\infty,5]$"],
            ["$-2<x\\le4$", "open at $-2$, closed at 4, shade between", "$(-2,4]$"],
            ["$x<-2$ or $x\\ge3$", "two pieces", "$(-\\infty,-2)\\cup[3,\\infty)$"],
            ["all real numbers", "whole line shaded", "$(-\\infty,\\infty)$"],
          ],
          caption: "Always write the smaller number first, because you read the number line from left to right. The symbol $\\infty$ (infinity) means \"going on forever\", and \"all real numbers\" means every number on the number line, including fractions and decimals.",
        },
      ],
      subsections: [
        {
          id: "brackets",
          title: "The brackets and symbols",
          blocks: [
            {
              type: "equation",
              name: "Interval notation",
              latex: "(a,b]\\quad\\text{means}\\quad a<x\\le b",
              inWords: "An interval from a to b, where a is left out and b is included, is the set of all x with a less than x and x at most b.",
              symbols: [
                { symbol: "(", meaning: "A round bracket means the end value is **not** included. It matches an open circle and the signs $<$ and $>$." },
                { symbol: "]", meaning: "A square bracket means the end value **is** included. It matches a closed circle and the signs $\\le$ and $\\ge$." },
                { symbol: "a,\\ b", meaning: "The two end values, with the smaller one first. They are separated by a comma." },
                { symbol: "\\infty", meaning: "Infinity: the idea of going on forever. It is not a number you can reach." },
                { symbol: "-\\infty", meaning: "Negative infinity: going on forever to the left." },
                { symbol: "\\cup", meaning: "\"Union\": put two sets together. It is how you write \"or\" in interval notation." },
              ],
              use: "Use it to write an answer when the problem asks for interval notation. Infinity always gets a round bracket, because you can never reach it.",
              example: "$x\\le5$ is $(-\\infty,5]$: round at $-\\infty$ because it is never reached, square at 5 because 5 is included.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Never put a square bracket next to $\\infty$ or $-\\infty$. Write $[3,\\infty)$, not $[3,\\infty]$. Also check the order: $(5,-2)$ is wrong, and the correct form is $(-2,5)$.",
            },
          ],
        },
        {
          id: "and-vs-or-intervals",
          title: "Check: one interval or a union?",
          blocks: [
            {
              type: "table",
              headers: ["Type", "Example", "Interval notation"],
              rows: [
                ["\"And\" (between)", "$-3<x\\le5$", "$(-3,5]$"],
                ["\"Or\" (outside)", "$x\\le-3$ or $x>5$", "$(-\\infty,-3]\\cup(5,\\infty)$"],
              ],
              caption: "A chain gives one interval. \"Or\" gives two intervals joined with a union sign.",
            },
            {
              type: "try",
              prompt: "Write $x\\ge-1$ and $x<6$ in interval notation, and write $x\\le0$ or $x>4$ in interval notation.",
              hint: "The first is a chain from $-1$ to 6. The second has two separate pieces, so it needs a union sign.",
              answer: "The first is $-1\\le x<6$, so $[-1,6)$. The second is $(-\\infty,0]\\cup(4,\\infty)$.",
            },
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "More worked examples",
      blocks: [
        {
          type: "example",
          title: "Word problem: a budget",
          problem: "You have \\$50 to spend. A pizza costs \\$12 and each drink costs \\$3. Write and solve an inequality for how many drinks $d$ you can buy with one pizza.",
          steps: [
            { text: "Total cost is the pizza plus 3 dollars for each drink. It must be at most 50 dollars, so use $\\le$.", math: "12+3d\\le50" },
            { text: "Subtract 12 from both sides to move the plain number away from the variable term.", math: "3d\\le38" },
            { text: "Divide both sides by 3. It is positive, so there is no flip. $38\\div3\\approx12.67$.", math: "d\\le\\dfrac{38}{3}\\approx12.67" },
            { text: "You cannot buy part of a drink, so $d$ must be a whole number. The largest whole number that is at most 12.67 is 12. Check: $12+3(12)=48\\le50$ is true, and $12+3(13)=51\\le50$ is false.", math: "d\\le12" },
          ],
          answer: "At most 12 drinks. The math answer is $d\\le\\tfrac{38}{3}$, and the situation needs a whole number, so 12.",
        },
        {
          type: "example",
          title: "Fractions in an inequality",
          problem: "Solve $\\dfrac{x}{4}-3>-5$.",
          steps: [
            { text: "Add 3 to both sides to move the plain number away from the fraction.", math: "\\dfrac{x}{4}>-2" },
            { text: "Multiply both sides by 4 to remove the denominator (the bottom number of the fraction). 4 is positive, so there is no flip.", math: "x>-8" },
            { text: "Check $x=0$: $\\dfrac04-3=-3$, and $-3>-5$ is true. Check $x=-8$: $-2-3=-5$, and $-5>-5$ is false. Check $x=-12$: $-3-3=-6$, and $-6>-5$ is false.", math: "x>-8" },
          ],
          answer: "$x>-8$, or $(-8,\\infty)$ in interval notation.",
        },
        {
          type: "try",
          prompt: "Solve $-\\dfrac{x}{3}\\le4$ and write the answer in interval notation.",
          hint: "Multiply both sides by $-3$ and flip the sign.",
          answer: "Multiply by $-3$ and flip: $x\\ge-12$. Interval notation: $[-12,\\infty)$. Check $x=0$: $0\\le4$ is true. Check $x=-15$: $-\\tfrac{-15}{3}=5$, and $5\\le4$ is false.",
        },
        {
          type: "try",
          prompt: "Solve $3<2x-1<11$ and write the answer in interval notation.",
          hint: "Add 1 to all three parts, then divide all three by 2.",
          answer: "Add 1: $4<2x<12$. Divide by 2: $2<x<6$. Interval notation: $(2,6)$.",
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
            ["$-2x>8\\;\\Rightarrow\\;x>-4$", "Dividing by a negative number reverses the order, so the sign must flip.", "$x<-4$"],
            ["$x-3<-8\\;\\Rightarrow\\;x>-5$ (flipping on subtraction)", "Only multiplying or dividing by a negative flips the sign. Adding 3 does not.", "$x<-5$"],
            ["Closed circle for $x<5$", "$<$ does not include 5, so the circle is open.", "Open circle at 5"],
            ["$[3,\\infty]$", "Infinity can never be reached, so it takes a round bracket.", "$[3,\\infty)$"],
            ["$3\\le x<-2$ for \"$x<-2$ or $x\\ge3$\"", "A chain means \"and\". No number is at least 3 and also less than $-2$.", "$x<-2$ or $x\\ge3$"],
            ["Only changing the middle of $-3<2x+1\\le9$", "Whatever you do to one part, you must do to all three.", "Subtract 1 from all three parts, then divide all three by 2"],
            ["$(5,-2)$", "The smaller end value comes first.", "$(-2,5)$"],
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
            "**Absolute value inequalities (Unit 1):** absolute value, written $|x|$, is a number's distance from 0. The inequality $|x-2|\\ge5$ (\"$x$ is at least 5 away from 2\") turns into the \"or\" inequality $x\\le-3$ or $x\\ge7$, and $|x-2|<5$ turns into the \"and\" chain $-3<x<7$.",
            "**Domain and range, and interval notation (Unit 1):** the domain is the set of inputs a function allows, and the range is the set of outputs. Both are written as intervals, such as $[0,\\infty)$ for the domain of $\\sqrt{x}$ (a square root only accepts 0 or bigger).",
            "**Quadratic and other inequalities (Unit 1 and later):** you solve the matching equation first, then use the number line to decide which stretches of it are solutions.",
            "**Word problems:** limits, budgets, minimum scores and maximum capacities are all inequalities.",
            "**Flipping the sign:** the same \"negative flips the order\" idea returns whenever you solve for a variable that has a negative number in front.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Symbols", "$<$ less than, $>$ greater than, $\\le$ at most, $\\ge$ at least. A line under the sign means \"or equal to\".", "$5\\ge5$ is true, $5>5$ is false"],
      ["Solution set", "All numbers that make the statement true. Usually infinitely many.", "$x>3$ includes 3.1 and 100"],
      ["Add or subtract", "Do it to both sides. The sign does not change.", "$x+4<9\\;\\Rightarrow\\;x<5$"],
      ["Multiply or divide by a positive", "Do it to both sides. The sign does not change.", "$4x\\ge12\\;\\Rightarrow\\;x\\ge3$"],
      ["Multiply or divide by a negative", "Do it to both sides and **flip** the sign.", "$-2x>8\\;\\Rightarrow\\;x<-4$"],
      ["Number line", "Open circle for $<$ and $>$. Closed circle for $\\le$ and $\\ge$. Shade toward the solutions.", "$x\\le5$: closed at 5, shade left"],
      ["Compound \"and\"", "Both must be true. One chain, a stretch between two values. Do each step to all three parts.", "$-3<2x+1\\le9\\;\\Rightarrow\\;-2<x\\le4$"],
      ["Compound \"or\"", "At least one must be true. Two pieces, often pointing away from each other.", "$x<-2$ or $x\\ge3$"],
      ["Interval notation", "Round bracket excludes the end, square bracket includes it, infinity is always round, $\\cup$ joins pieces.", "$(-2,4]$ and $(-\\infty,-2)\\cup[3,\\infty)$"],
    ],
    caption: "Always check one number inside your solution set and one outside it in the original inequality.",
  },
  practice: ["f.solve-linear.inequality"],
};
