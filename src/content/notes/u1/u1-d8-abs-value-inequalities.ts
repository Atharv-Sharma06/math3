import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u1-d8-abs-value-inequalities",
  unitId: "u1",
  title: "Absolute Value Inequalities",
  subtitle: "How to find every number that is closer to a point than a set distance, or farther from it.",
  bigIdea:
    "An **absolute value inequality** is a statement about **distance**: it asks for every number that is less than, or more than, a given distance from a center point. A \"less than\" statement gives one connected stretch of the number line, and a \"greater than\" statement gives two stretches pointing away from each other. You isolate the absolute value, split it into plain inequalities, solve them and graph the result.",
  before: ["f-signed-arithmetic", "f-solving-equations", "f-inequalities", "u1-d3-functions-interval-notation", "u1-d7-abs-value-equations-graphs"],
  videos: [
    {
      youtubeId: "ZJvOGkykJ44",
      title: "Absolute Value Inequalities - How To Solve It",
      seconds: 760,
      why: "A full video on solving absolute value inequalities. It goes with **The method, step by step** and **Worked examples**.",
    },
    {
      youtubeId: "30PrH3OIiqk",
      title: "How To Solve Absolute Value Inequalities, Basic Introduction, Algebra",
      seconds: 236,
      why: "A short basic introduction to absolute value inequalities. Watch it first if you want a quick overview before **The two rules, one at a time**.",
    },
    {
      youtubeId: "3LN0IDooaIE",
      title: "Solving Absolute Value Equations and Inequalities - Number Line & Interval Notation - Algebra",
      seconds: 793,
      why: "Absolute value equations and inequalities, with number lines and interval notation. It goes with **Picture first: distance on the number line** and **Writing the answer**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What an absolute value inequality is and why you care",
      blocks: [
        {
          type: "text",
          text: "A sign in a factory says a part must be 10 centimeters long, give or take 0.5 centimeters. Any part from 9.5 to 10.5 centimeters passes. That is a statement about **how far** the length is from 10, and it does not care whether the part is too long or too short. Absolute value inequalities are the math for statements like this: tolerances, errors, and \"within\" or \"at least this far from\" questions.",
        },
        {
          type: "text",
          text: "In these notes you will learn to:\n\n- **Read** an absolute value inequality as a sentence about distance.\n- **Solve** it by splitting it into ordinary inequalities.\n- **Graph** the answer on a number line and **write** it in interval notation.\n- **Spot** the cases where there is no solution, or every number is a solution.",
        },
      ],
    },
    {
      id: "words",
      title: "The words and symbols you need",
      blocks: [
        {
          type: "term",
          term: "Number line",
          meaning: "A straight line on which every number has a place. Numbers to the right are larger. Zero is in the middle, positive numbers are to its right and negative numbers to its left.",
        },
        {
          type: "term",
          term: "Absolute value ($|x|$)",
          meaning: "The distance from a number to 0 on the number line. The two bars $|\\ |$ are the notation for it. Distance is never negative, so an absolute value is never negative.",
          example: "$|5|=5$ because 5 is 5 steps from 0. $|-5|=5$ because $-5$ is also 5 steps from 0. $|0|=0$.",
        },
        {
          type: "term",
          term: "Inequality",
          meaning: "A statement that compares two values with $<$ (less than), $>$ (greater than), $\\le$ (less than or equal to) or $\\ge$ (greater than or equal to). Its answer is usually a whole range of numbers.",
          example: "$x<4$ is true for $3$, $0$, $-10$ and every other number below 4.",
        },
        {
          type: "term",
          term: "Variable ($x$)",
          meaning: "A letter that stands for a number we do not know yet. Solving means finding which numbers the letter can be.",
        },
        {
          type: "term",
          term: "Real numbers",
          meaning: "Every number that has a place on the number line: whole numbers, negatives, fractions and decimals.",
        },
        {
          type: "term",
          term: "Strict inequality",
          meaning: "An inequality that uses $<$ or $>$ with no equals line, so the end number itself does **not** work. With $\\le$ or $\\ge$ the end number **does** work.",
          example: "$x<4$ does not include 4. $x\\le4$ does include 4.",
        },
        {
          type: "term",
          term: "Ray",
          meaning: "A stretch of the number line that starts at one number and keeps going forever in one direction.",
          example: "Everything to the right of 7 is a ray.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by something. In $-2|x+1|$, the coefficient of the absolute value is $-2$.",
        },
        {
          type: "term",
          term: "Absolute value inequality",
          meaning: "An inequality in which the variable is inside absolute value bars.",
          example: "$|x-3|<2$ and $|2x+1|\\ge 7$.",
        },
        {
          type: "term",
          term: "Isolate",
          meaning: "To get something alone on one side of the inequality by undoing the adding and multiplying around it. For these problems you isolate the **absolute value bars**, not $x$ itself.",
        },
        {
          type: "term",
          term: "AND (intersection)",
          meaning: "Both statements must be true at the same time. You keep only the numbers where the two graphs **overlap**.",
        },
        {
          type: "term",
          term: "OR (union)",
          meaning: "At least one statement must be true. You keep every number from **either** graph. The symbol for joining two pieces of an answer is $\\cup$.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A short way to write a stretch of the number line. A **parenthesis** ( or ) leaves the end number out. A **bracket** [ or ] includes it. $\\infty$ means \"keeps going forever\" and always gets a parenthesis.",
          example: "$(-2,5]$ means every number above $-2$ up to and including 5.",
        },
        {
          type: "term",
          term: "Empty set ($\\emptyset$) and all real numbers",
          meaning: "The **empty set** $\\emptyset$ means no number works, so there is no solution. **All real numbers**, written $(-\\infty,\\infty)$ or $\\mathbb{R}$, means every number on the number line works.",
        },
      ],
    },
    {
      id: "picture",
      title: "Picture first: distance on the number line",
      blocks: [
        {
          type: "text",
          text: "The expression $|x-3|$ is the distance between $x$ and 3. Subtracting finds the gap between two numbers, and the bars remove the sign. For example, $x=5$ gives $|5-3|=2$ and $x=1$ gives $|1-3|=|-2|=2$. Both are 2 steps from 3, one on each side.",
        },
        {
          type: "text",
          text: "So the inequality $|x-3|<2$ asks: which numbers are **closer than 2 steps** to 3? Below, the shaded part is exactly those numbers.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -2,
              max: 8,
              parts: [{ lo: 1, hi: 5, loClosed: false, hiClosed: false }],
              caption: "$|x-3|<2$: every number within 2 steps of 3. One connected stretch from 1 to 5, ends left out.",
            },
            caption: "$|x-3|<2$: every number within 2 steps of 3. One connected stretch from 1 to 5, ends left out.",
          },
        },
        {
          type: "text",
          text: "Now flip it. $|x-3|>2$ asks: which numbers are **farther than 2 steps** from 3? Those are the numbers on the far left and the far right, with a gap around 3.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -2,
              max: 8,
              parts: [
                { lo: -Infinity, hi: 1, loClosed: false, hiClosed: false },
                { lo: 5, hi: Infinity, loClosed: false, hiClosed: false },
              ],
              caption: "$|x-3|>2$: every number farther than 2 steps from 3. Two rays pointing away from 3.",
            },
            caption: "$|x-3|>2$: every number farther than 2 steps from 3. Two rays pointing away from 3.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "abs-value-explorer",
            props: { mode: "inequality" },
            caption: "Change the center and the distance and watch the shaded region change.",
          },
        },
        {
          type: "table",
          headers: ["Sentence", "Inequality", "Picture", "Number of pieces"],
          rows: [
            ["Within 2 of 3", "$|x-3|<2$", "Between 1 and 5", "One stretch"],
            ["At most 2 from 3", "$|x-3|\\le2$", "From 1 to 5, ends included", "One stretch"],
            ["Farther than 2 from 3", "$|x-3|>2$", "Left of 1 and right of 5", "Two rays"],
            ["At least 2 from 3", "$|x-3|\\ge2$", "At or left of 1, and at or right of 5", "Two rays"],
          ],
          caption: "Read the inequality as a sentence about distance before you do any algebra.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does \"less than\" give one stretch and \"greater than\" give two? Staying **close** to 3 means being on either side of 3 but not far, and those numbers touch each other around 3. Being **far** from 3 means going far to the left **or** far to the right, and those two groups are separated by the gap in the middle.",
        },
      ],
    },
    {
      id: "rules",
      title: "The two rules, one at a time",
      blocks: [
        {
          type: "text",
          text: "Both rules need the absolute value **alone** on the left side. Call the expression inside the bars $A$ (it can be $x$, $x-3$, $2x+1$ or anything else) and the number on the right $b$.",
        },
      ],
      subsections: [
        {
          id: "less-than-rule",
          title: "Less than: AND, one stretch",
          blocks: [
            {
              type: "text",
              text: "\"The distance from $A$ to 0 is less than $b$\" means $A$ is between $-b$ and $b$. That is **both** $A>-b$ **and** $A<b$, which we write as one chain.",
            },
            {
              type: "equation",
              name: "Absolute value less-than rule (AND)",
              latex: "|A|<b \\iff -b<A<b \\qquad (b>0)",
              inWords: "The absolute value of A is less than b exactly when A is between negative b and b. This needs b to be greater than zero.",
              symbols: [
                { symbol: "A", meaning: "the expression inside the absolute value bars, such as $x+5$ or $3x-1$." },
                { symbol: "|A|", meaning: "the absolute value of $A$: its distance from 0." },
                { symbol: "b", meaning: "the number on the other side, after you have isolated $|A|$. It must be positive for this rule." },
                { symbol: "-b<A<b", meaning: "a chain that says $A$ is greater than $-b$ and less than $b$ at the same time." },
                { symbol: "\\iff", meaning: "\"if and only if\": the two sides say exactly the same thing." },
              ],
              use: "Use for $<$ and for $\\le$ (with $\\le$, use $\\le$ in the chain too). The answer is one interval. If $b<0$ there is no solution, which is covered later.",
              example: "$|x+5|<6$ becomes $-6<x+5<6$. Subtract 5 from all three parts: $-11<x<1$, so the answer is $(-11,1)$.",
              formulaId: "u1.abs-less-than",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Mr. Gloade's memory aid: **LESS THAN-D**. The \"D\" at the end of the word stands for AND, and the answer is the overlap between the two values.",
            },
          ],
        },
        {
          id: "greater-than-rule",
          title: "Greater than: OR, two rays",
          blocks: [
            {
              type: "text",
              text: "\"The distance from $A$ to 0 is greater than $b$\" means $A$ is far to the right of 0 (above $b$) **or** far to the left of 0 (below $-b$). You cannot write that as one chain, so you write two separate inequalities joined by the word **or**.",
            },
            {
              type: "equation",
              name: "Absolute value greater-than rule (OR)",
              latex: "|A|>b \\iff A<-b \\ \\text{ or } \\ A>b \\qquad (b\\ge0)",
              inWords: "The absolute value of A is greater than b exactly when A is less than negative b, or A is greater than b. This works when b is zero or positive.",
              symbols: [
                { symbol: "A", meaning: "the expression inside the absolute value bars." },
                { symbol: "b", meaning: "the isolated number on the right. For this rule it is zero or positive." },
                { symbol: "A<-b", meaning: "the left ray: $A$ is far below 0." },
                { symbol: "A>b", meaning: "the right ray: $A$ is far above 0." },
                { symbol: "\\text{ or }", meaning: "at least one of the two statements is true. Each number only has to be in one of the rays." },
                { symbol: "\\iff", meaning: "\"if and only if\": both sides mean the same thing." },
              ],
              use: "Use for $>$ and for $\\ge$ (with $\\ge$, use $\\le$ and $\\ge$ in the two pieces). The answer is two rays. If $b<0$ the answer is all real numbers.",
              example: "$|x-2|\\ge5$ becomes $x-2\\ge5$ or $x-2\\le-5$. Add 2 to each: $x\\ge7$ or $x\\le-3$. The answer is $(-\\infty,-3]\\cup[7,\\infty)$.",
              formulaId: "u1.abs-greater-than",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Mr. Gloade's memory aid: **GREATOR**. \"Greater\" ends in \"OR\", and the two graphs go in opposite directions.",
            },
          ],
        },
        {
          id: "side-by-side",
          title: "The two rules side by side",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "Less than ($<$ or $\\le$)", "Greater than ($>$ or $\\ge$)"],
              rows: [
                ["Memory aid", "LESS THAN-D", "GREATOR"],
                ["Joined by", "AND (overlap)", "OR (union)"],
                ["Written as", "$-b<A<b$", "$A<-b$ or $A>b$"],
                ["Graph", "One stretch between $-b$ and $b$", "Two rays pointing away from each other"],
                ["Interval notation", "One interval, such as $(-11,1)$", "Two intervals joined by $\\cup$, such as $(-\\infty,-3]\\cup[7,\\infty)$"],
                ["Endpoints for $<$, $>$", "Open (parentheses)", "Open (parentheses)"],
                ["Endpoints for $\\le$, $\\ge$", "Closed (brackets)", "Closed (brackets)"],
              ],
            },
            {
              type: "table",
              headers: ["Feature", "Equation $|A|=b$", "Inequality $|A|<b$ or $|A|>b$"],
              rows: [
                ["Answer", "Usually one or two single numbers", "A whole range of numbers"],
                ["Split into", "$A=b$ or $A=-b$", "Chain (AND) or two pieces (OR)"],
                ["Graph", "Dots", "Shaded stretch or rays"],
              ],
              caption: "Equation versus inequality: the splitting idea is the same, but the answer is a range instead of dots.",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "The method, step by step",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Isolate** the absolute value. Undo adding or subtracting first, then undo multiplying or dividing. If you multiply or divide both sides by a **negative** number, flip the inequality sign.",
            "**Ask: can it happen?** Compare with the number on the right. If the absolute value is less than a negative number, no solution. If it is greater than a negative number, every number works. (See the special cases below.)",
            "**Split.** For less than, write the chain $-b<A<b$. For greater than, write $A<-b$ **or** $A>b$.",
            "**Solve** each part. Do the same step to every part of a chain.",
            "**Graph** on a number line and **write** the answer in interval notation.",
            "**Check** one number inside the answer and one number outside it in the original inequality.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Isolate **before** you split. The rules above need $|A|$ alone. In $2|x+5|-3<9$ the 2 and the 3 would be wrongly carried into the split if you split first.",
        },
        {
          type: "text",
          text: "A **negative multiplier** needs care. Dividing both sides of an inequality by a negative number reverses the order of the numbers, so $<$ becomes $>$. For example, $-2|A|>-6$ becomes $|A|<3$. This is the same sign-flip rule from linear inequalities. Adding or subtracting never flips the sign.",
        },
      ],
      subsections: [
        {
          id: "special",
          title: "When it cannot happen, and when it always happens",
          blocks: [
            {
              type: "text",
              text: "An absolute value is a distance, so it is always $0$ or larger. After you isolate, look at the number on the right and ask whether the statement can be true.",
            },
            {
              type: "table",
              headers: ["After isolating", "What it means", "Answer"],
              rows: [
                ["$|A|<$ a negative number, or $|A|\\le$ a negative number", "A distance is never below a negative number", "No solution, $\\emptyset$"],
                ["$|A|>$ a negative number, or $|A|\\ge$ a negative number", "A distance is always above a negative number", "All real numbers, $(-\\infty,\\infty)$"],
                ["$|A|<0$", "A distance cannot be below 0", "No solution, $\\emptyset$"],
                ["$|A|\\le0$", "Only a distance of exactly 0 works", "The single point where $A=0$"],
                ["$|A|\\ge0$", "Every distance is at least 0", "All real numbers"],
                ["$|A|>0$", "Every distance except 0 works", "All numbers except the one where $A=0$"],
              ],
              caption: "Check these cases right after isolating.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$|x|>-4$ is **not** \"no solution\". A distance is always at least 0, which is greater than $-4$, so the statement is true for every $x$. Only the less-than version, $|x|<-4$, has no solution.",
            },
          ],
        },
        {
          id: "compound",
          title: "Compound absolute value inequalities",
          blocks: [
            {
              type: "text",
              text: "A **compound** inequality such as $2<|x-3|\\le5$ puts two limits on the same absolute value. Split it into two separate absolute value inequalities, $|x-3|>2$ and $|x-3|\\le5$. Solve each one, graph both on the same number line, and keep only the **overlap**, because the original statement needs both to be true.",
            },
          ],
        },
        {
          id: "write-answer",
          title: "Writing the answer",
          blocks: [
            {
              type: "list",
              items: [
                "**Open circle and parenthesis** for $<$ and $>$. The end number is not included.",
                "**Closed circle and bracket** for $\\le$ and $\\ge$. The end number is included.",
                "Two separate rays are joined with $\\cup$: $(-\\infty,-3]\\cup[7,\\infty)$.",
                "Label the whole number line, with the endpoints marked, when you graph.",
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Never write the two rays of an OR answer as one interval. For $x<-11$ or $x>5$, the interval $(-11,5)$ is the stretch between the two ends, the numbers that do **not** work.",
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, from easy to hard",
      blocks: [
        {
          type: "example",
          title: "Greater than: OR",
          problem: "Solve $|x-2|\\ge5$ and write the answer in interval notation.",
          steps: [
            { text: "The absolute value is already alone. The sign is $\\ge$, which is a greater-than type, so we use OR: the inside is at least 5 or at most $-5$.", math: "x-2\\ge5 \\quad\\text{or}\\quad x-2\\le-5" },
            { text: "Solve the first piece. Add 2 to both sides to undo the subtraction.", math: "x\\ge7" },
            { text: "Solve the second piece. Add 2 to both sides here too.", math: "x\\le-3" },
            { text: "Graph with closed circles at $-3$ and $7$ because of $\\ge$ and $\\le$. Shade away from the center 2. Write two intervals joined by $\\cup$.", math: "(-\\infty,-3]\\cup[7,\\infty)" },
            { text: "Check. $x=10$: $|10-2|=8\\ge5$ is true. $x=2$: $|2-2|=0\\ge5$ is false, as it should be, since 2 is in the gap.", math: "|10-2|=8\\ge5\\ \\checkmark,\\quad |2-2|=0\\ge5\\ \\text{false}" },
          ],
          answer: "$(-\\infty,-3]\\cup[7,\\infty)$",
        },
        {
          type: "example",
          title: "Less than with an outside number: AND",
          problem: "Solve $2|x+5|-3<9$.",
          steps: [
            { text: "Isolate the absolute value. Add 3 to both sides to undo the $-3$.", math: "2|x+5|<12" },
            { text: "Divide both sides by 2 to undo the multiplication. 2 is positive, so the sign does not flip.", math: "|x+5|<6" },
            { text: "Less than means AND: $x+5$ is between $-6$ and $6$.", math: "-6<x+5<6" },
            { text: "Subtract 5 from all three parts to get $x$ alone in the middle. Subtracting never flips the sign.", math: "-11<x<1" },
            { text: "The inequality is strict, so both ends are open. Check $x=0$: $2|5|-3=7<9$ is true. Check $x=2$: $2|7|-3=11<9$ is false.", math: "(-11,1)" },
          ],
          answer: "$(-11,1)$",
        },
        {
          type: "example",
          title: "A negative coefficient flips the sign",
          problem: "Solve $-2|3x+1|+9>3$.",
          steps: [
            { text: "Isolate the absolute value. Subtract 9 from both sides.", math: "-2|3x+1|>-6" },
            { text: "Divide both sides by $-2$. A negative divisor **flips** the inequality, so $>$ becomes $<$ and $-6\\div(-2)=3$.", math: "|3x+1|<3" },
            { text: "Now it is a less-than, so we use AND.", math: "-3<3x+1<3" },
            { text: "Subtract 1 from all three parts.", math: "-4<3x<2" },
            { text: "Divide all three parts by 3. It is positive, so no flip.", math: "-\\frac{4}{3}<x<\\frac{2}{3}" },
            { text: "Check $x=0$: $-2|1|+9=7>3$ is true. Check the endpoint $x=\\tfrac23$: $|3\\cdot\\tfrac23+1|=3$, so $-2(3)+9=3>3$ is false, which is why the end is open.", math: "\\left(-\\frac{4}{3},\\frac{2}{3}\\right)" },
          ],
          answer: "$\\left(-\\dfrac{4}{3},\\dfrac{2}{3}\\right)$",
        },
        {
          type: "example",
          title: "Greater than with a bigger inside",
          problem: "Solve $4|2x-1|-5\\ge7$.",
          steps: [
            { text: "Add 5 to both sides to start isolating the absolute value.", math: "4|2x-1|\\ge12" },
            { text: "Divide both sides by 4. It is positive, so the sign stays.", math: "|2x-1|\\ge3" },
            { text: "Greater-than type means OR.", math: "2x-1\\ge3\\quad\\text{or}\\quad 2x-1\\le-3" },
            { text: "Add 1 to both sides of each piece.", math: "2x\\ge4\\quad\\text{or}\\quad 2x\\le-2" },
            { text: "Divide each piece by 2.", math: "x\\ge2\\quad\\text{or}\\quad x\\le-1" },
            { text: "Check the endpoint $x=2$: $4|3|-5=7\\ge7$ is true, so the bracket is right. Check $x=0$ (in the gap): $4|-1|-5=-1\\ge7$ is false.", math: "(-\\infty,-1]\\cup[2,\\infty)" },
          ],
          answer: "$(-\\infty,-1]\\cup[2,\\infty)$",
        },
        {
          type: "example",
          title: "Special cases",
          problem: "Solve (a) $|x+4|+6\\le2$, (b) $3|x|+5>-1$, (c) $|x-1|\\le0$.",
          steps: [
            { text: "(a) Isolate: subtract 6 from both sides. A distance cannot be at most $-4$, so nothing works.", math: "|x+4|\\le-4\\ \\Rightarrow\\ \\text{no solution},\\ \\emptyset" },
            { text: "(b) Isolate: subtract 5, then divide by 3. A distance is always at least 0, which is greater than $-2$, so everything works.", math: "3|x|>-6\\ \\Rightarrow\\ |x|>-2\\ \\Rightarrow\\ (-\\infty,\\infty)" },
            { text: "(c) Only a distance of exactly 0 satisfies \"at most 0\". Set the inside equal to 0 and solve.", math: "x-1=0\\ \\Rightarrow\\ x=1" },
          ],
          answer: "(a) no solution, $\\emptyset$. (b) all real numbers, $(-\\infty,\\infty)$. (c) $x=1$ only.",
        },
        {
          type: "example",
          title: "A compound inequality",
          problem: "Solve $2<|x-3|\\le5$.",
          steps: [
            { text: "Split into two absolute value inequalities. Both must be true.", math: "|x-3|>2\\quad\\text{and}\\quad|x-3|\\le5" },
            { text: "The first is greater-than, so OR. Add 3 to each piece: $x-3>2$ gives $x>5$, and $x-3<-2$ gives $x<1$.", math: "x<1\\quad\\text{or}\\quad x>5" },
            { text: "The second is less-than-or-equal, so AND. Add 3 to all three parts of $-5\\le x-3\\le5$.", math: "-2\\le x\\le8" },
            { text: "Graph both on one number line and keep the overlap. The part of $[-2,8]$ that is also in a ray: $-2$ up to but not including 1, and 5 (not included) up to 8.", math: "[-2,1)\\cup(5,8]" },
            { text: "Check $x=0$: $|0-3|=3$, and $2<3\\le5$ is true. Check $x=1$: $|1-3|=2$, and $2<2$ is false, so the parenthesis at 1 is right. Check $x=8$: $|8-3|=5$, and $5\\le5$ is true.", math: "0\\in[-2,1)\\ \\checkmark,\\quad 1\\notin\\ \\checkmark,\\quad 8\\in\\ \\checkmark" },
          ],
          answer: "$[-2,1)\\cup(5,8]$",
        },
        {
          type: "try",
          prompt: "Solve $|x+1|<4$ and write the answer in interval notation.",
          hint: "Less than means AND. Write $-4<x+1<4$ and subtract 1 from every part.",
          answer: "$-4<x+1<4$ gives $-5<x<3$, so the answer is $(-5,3)$.",
        },
        {
          type: "try",
          prompt: "Solve $|2x-3|\\ge7$ and write the answer in interval notation.",
          hint: "Greater-than type means OR: $2x-3\\ge7$ or $2x-3\\le-7$.",
          answer: "$2x\\ge10$ gives $x\\ge5$, and $2x\\le-4$ gives $x\\le-2$. The answer is $(-\\infty,-2]\\cup[5,\\infty)$.",
        },
        {
          type: "try",
          prompt: "Solve $-3|x-1|+2\\ge-4$.",
          hint: "Subtract 2, then divide by $-3$ and flip the sign.",
          answer: "$-3|x-1|\\ge-6$, so dividing by $-3$ gives $|x-1|\\le2$. Then $-2\\le x-1\\le2$, so $-1\\le x\\le3$. The answer is $[-1,3]$.",
        },
        {
          type: "try",
          prompt: "What is the solution of $|x-7|\\ge-3$? And of $|x-5|+3<1$?",
          hint: "Isolate first, then ask whether the right side is negative.",
          answer: "$|x-7|\\ge-3$ is true for every $x$ (a distance is at least 0), so the answer is all real numbers, $(-\\infty,\\infty)$. For the second, $|x-5|<-2$ is impossible, so there is no solution, $\\emptyset$.",
        },
        {
          type: "try",
          prompt: "Solve $1<|x+2|<4$.",
          hint: "Split into $|x+2|>1$ and $|x+2|<4$, solve each, keep the overlap.",
          answer: "$|x+2|>1$ gives $x<-3$ or $x>-1$. $|x+2|<4$ gives $-6<x<2$. The overlap is $(-6,-3)\\cup(-1,2)$.",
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
            ["Using AND for a greater-than, such as $x>7$ and $x<-3$", "No number is both above 7 and below $-3$, so you get an empty overlap.", "GREATOR: greater-than is OR. Less-than is AND."],
            ["Not flipping the sign when dividing by a negative", "Dividing by a negative reverses the order.", "Write $-2|A|>-6$ as $|A|<3$."],
            ["Splitting before isolating", "The rule needs $|A|$ alone.", "Undo adding and multiplying around the bars first."],
            ["Answering \"no solution\" for $|A|>$ a negative number", "A distance is always bigger than a negative number.", "Greater than a negative: all reals. Less than a negative: no solution."],
            ["Writing the two rays as one interval, such as $(-11,5)$", "That interval is the stretch between the two ends, the numbers that do not work.", "Use $\\cup$ to join two rays. Test a number from the gap."],
            ["Wrong end marks", "$<$ and $>$ leave the end out. $\\le$ and $\\ge$ include it.", "Parenthesis for strict, bracket for with-equals."],
            ["Forgetting to change the second piece of an OR when you subtract", "Both pieces get the same step.", "Do each move on every part."],
          ],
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
            "**Solve and graph:** isolate, decide AND or OR, split, solve, graph on a labeled number line and write the interval.",
            "**Negative coefficient:** problems such as $-3|2x+3|+10>1$ test whether you flip the sign when dividing by a negative.",
            "**Impossible or always true:** a constant added outside the bars or a negative on the right gives the empty set or all real numbers. Mr. Gloade's homework asks you to classify these.",
            "**Compound:** forms like $5<|3x-1|\\le8$ are split into two absolute value inequalities and combined on one number line.",
            "**Word problems:** \"within\", \"at most\" and \"error\" translate to $\\le$ (AND); \"at least\" and \"more than ... away\" translate to $\\ge$ or $>$ (OR).",
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Always check one number in the answer and one number out of it. It takes ten seconds and catches a wrong AND/OR choice.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      ["Meaning", "$|x-c|$ is the distance from $x$ to $c$", "Read the inequality as a sentence about distance before solving."],
      ["Less than", "$|A|<b\\iff -b<A<b$ (AND, \"LESS THAN-D\")", "One interval between $-b$ and $b$. Strict means open ends."],
      ["Greater than", "$|A|>b\\iff A<-b$ or $A>b$ (OR, \"GREATOR\")", "Two rays pointing away from each other, joined with $\\cup$."],
      ["Isolate first", "Undo adding, then multiplying. Flip the sign if you divide by a negative.", "Do this before splitting."],
      ["Impossible", "$|A|<$ or $\\le$ a negative number", "No solution, $\\emptyset$."],
      ["Always true", "$|A|>$ or $\\ge$ a negative number", "All real numbers, $(-\\infty,\\infty)$."],
      ["Zero on the right", "$|A|\\le0$, $|A|<0$, $|A|>0$", "$A=0$ only; no solution; every number except where $A=0$."],
      ["Compound", "$m<|A|\\le n$", "Split into two, solve each, keep the overlap."],
      ["Answer notation", "( ) for $<,>$; [ ] for $\\le,\\ge$", "Check one number inside and one outside."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "f.solve-linear.inequality",
    "u1.abs-inequalities.solve-and-write",
    "u1.abs-inequalities.special-and-compound",
    "u1.abs-equations.isolate-and-split",
    "u1.interval-notation.convert",
    "u1.interval-notation.number-line",
    "f.solve-linear.multi-step",
  ],
};
