import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-signed-arithmetic",
  unitId: "f",
  title: "Arithmetic with Negative Numbers",
  subtitle: "How to add, subtract, multiply and divide numbers that can be below zero.",
  bigIdea:
    "A **negative number** is a number below zero, and every number has a sign (plus or minus) that you must track. Four ideas cover all the arithmetic: adding moves you along the number line, subtracting means adding the opposite, multiplying and dividing follow sign rules that are easy to learn, and zero behaves in its own special way. Almost every Math 3 topic (functions, quadratics, logarithms) makes you do this arithmetic without making a sign error.",
  before: [],
  videos: [
    {
      youtubeId: "jVvvUiExjes",
      title: "Adding and Subtracting Integers Using a Simple Method",
      seconds: 774,
      why: "A video on adding and subtracting positive and negative whole numbers. It goes with the sections **Adding with the number line** and **Subtracting means adding the opposite**.",
    },
    {
      youtubeId: "c0eFZR2deYQ",
      title: "Multiplying Positive and Negative Numbers - Integer Multiplication!",
      seconds: 672,
      why: "A video on multiplying positive and negative whole numbers. It goes with the section **Multiplying and dividing: the sign rules**.",
    },
    {
      youtubeId: "qVgvuLyc7YI",
      title: "How To Subtract Negative Numbers",
      seconds: 258,
      why: "A short video on subtracting negative numbers. It goes with the subsection **Subtracting a negative** and is a good second look at the hardest sign rule.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What negative numbers are and why you care",
      blocks: [
        {
          type: "text",
          text: "Counting numbers start at 1. But some real situations go below nothing. A temperature can be 5 degrees below zero. A bank account can owe money. A diver can be 20 feet below the surface. A **negative number** describes these: it is written with a minus sign in front, like $-5$.",
        },
        {
          type: "list",
          items: [
            "A **positive number** is greater than zero, such as $3$ or $12$.",
            "A **negative number** is less than zero, such as $-3$ or $-12$.",
            "**Zero** is neither positive nor negative.",
            "Each number has a **sign**: plus or minus. The sign tells you the direction, and the number tells you the **size** (how far it is from zero). The size is also called the absolute value, which is defined in the next section.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will plug negative numbers into functions, find where graphs cross the axes, and solve equations whose answers are negative. One lost minus sign gives a wrong answer even when everything else is right. This page gives you the rules so that does not happen.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Integer",
          meaning: "A whole number (like 1, 2, 3), the opposite of a whole number (like $-1$, $-2$, $-3$), or zero. Integers have no fraction or decimal part, which means nothing like a half or 2.5.",
          example: "$\\dots,-3,-2,-1,0,1,2,3,\\dots$ are integers. $2.5$ and $\\tfrac12$ are not.",
        },
        {
          type: "term",
          term: "Number line",
          meaning: "A straight line with numbers placed in order. Zero is in the middle, positive numbers go to the right, and negative numbers go to the left.",
          example: "On a number line, $-2$ is two steps to the left of $0$.",
        },
        {
          type: "term",
          term: "Opposite",
          meaning: "The opposite of a number is the number the same distance from zero on the other side. Adding a number and its opposite always gives zero.",
          example: "The opposite of $7$ is $-7$. The opposite of $-4$ is $4$.",
        },
        {
          type: "term",
          term: "Absolute value",
          meaning: "How far a number is from zero, ignoring direction. It is written with two vertical bars and is never negative.",
          example: "$|-6|=6$ and $|6|=6$. Both are 6 steps from zero.",
        },
        {
          type: "term",
          term: "Sum, difference, product, quotient",
          meaning: "The answers to the four operations. A **sum** is the answer to adding, a **difference** to subtracting, a **product** to multiplying, and a **quotient** to dividing.",
          example: "The product of $3$ and $-2$ is $3\\cdot(-2)=-6$.",
        },
        {
          type: "equation",
          name: "Absolute value",
          latex: "|a|=\\begin{cases} a & \\text{if } a\\ge 0\\\\ -a & \\text{if } a<0\\end{cases}",
          inWords: "The absolute value of a is a itself when a is zero or positive, and the opposite of a when a is negative.",
          symbols: [
            { symbol: "a", meaning: "Any number. A letter that stands for a number is called a **variable**." },
            { symbol: "|a|", meaning: "The two vertical bars mean \"absolute value of\". They are not parentheses." },
            { symbol: "\\ge", meaning: "\"Is greater than or equal to\"." },
            { symbol: "<", meaning: "\"Is less than\"." },
            { symbol: "-a", meaning: "The opposite of $a$. If $a$ is negative, then $-a$ is positive." },
            { symbol: "\\{", meaning: "The big brace lists two cases. Use the line whose condition is true." },
          ],
          use: "Use it to find the distance from zero. The answer is never negative.",
          example: "For $a=-6$: $a<0$, so $|-6|=-(-6)=6$. For $a=6$: $|6|=6$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "The minus sign has two jobs. In $-5$ it is part of the number and means \"negative\". In $8-5$ it is an operation and means \"subtract\". Which job it has depends on where it sits. If it comes right after a number or a closing parenthesis, it is subtracting.",
        },
      ],
    },
    {
      id: "number-line",
      title: "Adding with the number line",
      blocks: [
        {
          type: "text",
          text: "Think of adding as walking. Start at the first number. Adding a **positive** number means walk right. Adding a **negative** number means walk left. The place where you stop is the answer.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "number-line",
              min: -6,
              max: 6,
              parts: [{ lo: -3, hi: 4, loClosed: true, hiClosed: true }],
              caption: "The shaded stretch runs from $-3$ to $4$. It is $3$ steps to the left of zero and $4$ steps to the right, so the whole stretch is $3+4=7$ steps long. Positive numbers are to the right of zero, negative numbers to the left.",
            },
          },
        },
      ],
      subsections: [
        {
          id: "picture-walks",
          title: "Picture: walking on the line",
          blocks: [
            {
              type: "table",
              headers: ["Problem", "Start", "Walk", "Stop"],
              rows: [
                ["$2+3$", "at $2$", "3 steps right", "$5$"],
                ["$2+(-5)$", "at $2$", "5 steps left", "$-3$"],
                ["$-2+5$", "at $-2$", "5 steps right", "$3$"],
                ["$-2+(-3)$", "at $-2$", "3 steps left", "$-5$"],
              ],
              caption: "Parentheses around $(-5)$ keep the plus sign and the minus sign from touching.",
            },
          ],
        },
        {
          id: "same-different",
          title: "Same signs and different signs",
          blocks: [
            {
              type: "text",
              text: "Walking one step at a time works but is slow. These two rules give the same answers faster. The **size** of a number is how far it is from zero, so the size of $-6$ is 6.",
            },
            {
              type: "table",
              headers: ["Signs", "What to do", "Example"],
              rows: [
                ["Same signs", "Add the absolute values. Keep the sign they share.", "$-6+(-4)$: $6+4=10$, both negative, so $-10$"],
                ["Different signs", "Subtract the smaller absolute value from the larger. Keep the sign of the number with the larger absolute value.", "$7+(-10)$: $10-7=3$, and 10 is the larger and negative, so $-3$"],
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "With different signs the two walks partly cancel. Walking 10 left and 7 right leaves you $10-7=3$ steps from where you began, on the side of the longer walk. With the same signs both walks go the same way, so the distances add.",
            },
            {
              type: "equation",
              name: "Adding a number and its opposite",
              latex: "a+(-a)=0",
              inWords: "A number plus its opposite equals zero.",
              symbols: [
                { symbol: "a", meaning: "Any number." },
                { symbol: "-a", meaning: "The opposite of $a$: the same distance from zero, on the other side." },
                { symbol: "0", meaning: "Zero: you walk out and walk back to where you started." },
              ],
              use: "Use it to cancel. If two numbers are opposites, their sum is 0.",
              example: "$5+(-5)=0$ and $-9+9=0$.",
            },
          ],
        },
      ],
    },
    {
      id: "subtracting",
      title: "Subtracting means adding the opposite",
      blocks: [
        {
          type: "text",
          text: "Subtracting is harder to picture than adding. The fix is to turn every subtraction into an addition. Then you only need the adding rules from the last section.",
        },
        {
          type: "equation",
          name: "Subtracting as adding the opposite",
          latex: "a-b=a+(-b)",
          inWords: "Subtracting b is the same as adding the opposite of b.",
          symbols: [
            { symbol: "a", meaning: "The number you start with." },
            { symbol: "b", meaning: "The number you take away." },
            { symbol: "-", meaning: "The minus sign between $a$ and $b$ is the subtraction operation." },
            { symbol: "-b", meaning: "The opposite of $b$. If $b$ is already negative, $-b$ is positive." },
          ],
          use: "Use it on every subtraction that involves a negative number or gives a negative answer. First change the subtraction to adding, then change the second number to its opposite.",
          example: "$5-9=5+(-9)$. Different signs: $9-5=4$, and 9 is larger and negative, so the answer is $-4$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does this work? Think of money. Taking away a debt of \\$3 makes you \\$3 richer, so $10-(-3)=13$. Taking away \\$3 of cash makes you \\$3 poorer, so $10-3=7$. Subtracting a number always moves you the opposite way that adding it would.",
        },
      ],
      subsections: [
        {
          id: "subtract-negative",
          title: "Subtracting a negative",
          blocks: [
            {
              type: "text",
              text: "Subtracting a negative number is the same as adding a positive number. The two minus signs turn into one plus sign.",
            },
            {
              type: "table",
              headers: ["Problem", "Rewrite as adding", "Answer"],
              rows: [
                ["$8-3$", "$8+(-3)$", "$5$"],
                ["$3-8$", "$3+(-8)$", "$-5$"],
                ["$8-(-3)$", "$8+3$", "$11$"],
                ["$-8-3$", "$-8+(-3)$", "$-11$"],
                ["$-8-(-3)$", "$-8+3$", "$-5$"],
              ],
              caption: "Check the last row on the number line: start at $-8$ and walk 3 steps right. You stop at $-5$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$-8-3$ is $-11$, not $-5$. Both signs point left, so the distances add: $8+3=11$. Only when you subtract a **negative** do you get the shorter answer.",
            },
          ],
        },
      ],
    },
    {
      id: "multiply-divide",
      title: "Multiplying and dividing: the sign rules",
      blocks: [
        {
          type: "text",
          text: "Multiplying is repeated adding: $3\\cdot(-2)$ means three copies of $-2$, which is $-2+(-2)+(-2)=-6$. So a positive times a negative is negative. The sign rules for the other cases come from keeping patterns going.",
        },
        {
          type: "table",
          headers: ["Row", "Pattern", "Product"],
          rows: [
            ["1", "$3\\cdot(-2)$", "$-6$"],
            ["2", "$2\\cdot(-2)$", "$-4$"],
            ["3", "$1\\cdot(-2)$", "$-2$"],
            ["4", "$0\\cdot(-2)$", "$0$"],
            ["5", "$(-1)\\cdot(-2)$", "$2$"],
            ["6", "$(-2)\\cdot(-2)$", "$4$"],
          ],
          caption: "Going down, the first number drops by 1 and the product goes up by 2 every row. To keep that pattern, a negative times a negative must be positive.",
        },
      ],
      subsections: [
        {
          id: "multiply-rules",
          title: "Multiplying",
          blocks: [
            {
              type: "equation",
              name: "Sign rules for multiplying",
              latex: "(-a)\\cdot b=a\\cdot(-b)=-(ab),\\qquad (-a)\\cdot(-b)=ab",
              inWords: "A negative times a positive is negative. A negative times a negative is positive.",
              symbols: [
                { symbol: "a", meaning: "A positive number." },
                { symbol: "b", meaning: "A positive number." },
                { symbol: "-a", meaning: "The negative number with size $a$." },
                { symbol: "ab", meaning: "Two letters side by side mean multiply: $a$ times $b$." },
                { symbol: "-(ab)", meaning: "The opposite of the product $ab$, which is negative." },
                { symbol: "\\cdot", meaning: "A dot between numbers means multiply." },
              ],
              use: "Multiply the sizes (absolute values) first, then decide the sign. Same signs give a positive product. Different signs give a negative product.",
              example: "$(-4)\\cdot6$: sizes $4\\cdot6=24$, different signs, so $-24$. $(-5)\\cdot(-7)$: sizes $5\\cdot7=35$, same signs, so $35$.",
            },
          ],
        },
        {
          id: "divide-rules",
          title: "Dividing",
          blocks: [
            {
              type: "text",
              text: "Division undoes multiplication, so it has the same sign rules. Divide the sizes first, then decide the sign.",
            },
            {
              type: "equation",
              name: "Sign rules for dividing",
              latex: "\\dfrac{-a}{b}=\\dfrac{a}{-b}=-\\dfrac{a}{b},\\qquad \\dfrac{-a}{-b}=\\dfrac{a}{b}\\qquad (b\\neq 0)",
              inWords: "A negative divided by a positive is negative. A negative divided by a negative is positive.",
              symbols: [
                { symbol: "a", meaning: "A positive number." },
                { symbol: "b", meaning: "A positive number. It cannot be 0, because you cannot divide by 0." },
                { symbol: "\\dfrac{a}{b}", meaning: "A fraction bar means divide: $a$ divided by $b$." },
                { symbol: "\\neq", meaning: "\"Is not equal to\"." },
              ],
              use: "Use it for any division with negatives. The sign of the answer follows the same rule as multiplying: same signs positive, different signs negative.",
              example: "$\\dfrac{-48}{-6}$: sizes $48\\div6=8$, same signs, so $8$. $\\dfrac{20}{-4}$: $20\\div4=5$, different signs, so $-5$.",
            },
            {
              type: "table",
              headers: ["First sign", "Second sign", "Answer sign", "Example"],
              rows: [
                ["$+$", "$+$", "$+$", "$6\\cdot3=18$"],
                ["$-$", "$-$", "$+$", "$(-6)\\cdot(-3)=18$"],
                ["$+$", "$-$", "$-$", "$6\\cdot(-3)=-18$"],
                ["$-$", "$+$", "$-$", "$(-6)\\cdot3=-18$"],
              ],
              caption: "The same table works for division: $18\\div(-3)=-6$ and $-18\\div(-3)=6$.",
            },
            {
              type: "text",
              text: "With more than two numbers, count the negative signs. An **even** count of negatives gives a positive answer. An **odd** count gives a negative answer. For example $(-1)(-2)(-3)$ has three negatives, so the answer is negative: $1\\cdot2\\cdot3=6$, so $-6$.",
            },
          ],
        },
        {
          id: "powers",
          title: "Powers of negative numbers",
          blocks: [
            {
              type: "text",
              text: "An **exponent** is a small raised number that tells how many copies of a base to multiply together. In $(-2)^3$ the **base** is $-2$ and the exponent is 3. Parentheses decide what the exponent touches.",
            },
            {
              type: "equation",
              name: "Powers of a negative number",
              latex: "(-a)^n=\\begin{cases} a^n & n\\text{ even}\\\\ -a^n & n\\text{ odd}\\end{cases}",
              inWords: "A negative number to an even power is positive. A negative number to an odd power is negative.",
              symbols: [
                { symbol: "a", meaning: "A positive number." },
                { symbol: "n", meaning: "The exponent: a counting number that says how many copies to multiply." },
                { symbol: "(-a)^n", meaning: "The negative number $-a$ multiplied by itself $n$ times." },
                { symbol: "-a^n", meaning: "Compute $a^n$ first, then take the opposite." },
              ],
              use: "Use it to find the sign of the answer by counting the negative factors. The parentheses must be there. Without them the exponent only touches the number, as in $-2^2$.",
              example: "$(-2)^3=(-2)(-2)(-2)$. First $(-2)(-2)=4$. Then $4\\cdot(-2)=-8$.",
            },
            {
              type: "table",
              headers: ["Written", "Meaning", "Value"],
              rows: [
                ["$(-2)^2$", "$(-2)(-2)$", "$4$"],
                ["$-2^2$", "the opposite of $2\\cdot2$", "$-4$"],
                ["$(-2)^3$", "$(-2)(-2)(-2)$", "$-8$"],
                ["$-2^3$", "the opposite of $2\\cdot2\\cdot2$", "$-8$"],
                ["$(-2)^4$", "$(-2)(-2)(-2)(-2)$", "$16$"],
              ],
              caption: "The pairs $(-2)^2$ and $-2^2$ look alike but differ. This one matters a lot when you use the quadratic formula in Math 3.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "$-2^2$ is $-4$, not $4$. The exponent 2 touches only the 2, and then the minus sign makes the result negative. When you plug a negative number into a formula, put it in parentheses: replacing $x$ in $x^2$ with $-3$ gives $(-3)^2=9$.",
            },
          ],
        },
      ],
    },
    {
      id: "zero",
      title: "Zero is special",
      blocks: [
        {
          type: "text",
          text: "Zero does not follow the sign rules. It has no sign. Three facts cover it.",
        },
        {
          type: "equation",
          name: "Multiplying by zero",
          latex: "a\\cdot 0=0",
          inWords: "Any number times zero is zero.",
          symbols: [
            { symbol: "a", meaning: "Any number, positive, negative or zero. Numbers being multiplied are called **factors**." },
            { symbol: "0", meaning: "Zero copies of $a$ add up to nothing." },
          ],
          use: "Use it to finish a product at once when a factor is 0.",
          example: "$(-9)\\cdot0=0$ and $0\\cdot14=0$.",
        },
        {
          type: "equation",
          name: "Zero divided by a number",
          latex: "\\dfrac{0}{a}=0\\qquad (a\\neq 0)",
          inWords: "Zero divided by any number except zero is zero.",
          symbols: [
            { symbol: "a", meaning: "Any number except 0. It is the divisor." },
            { symbol: "\\neq", meaning: "\"Is not equal to\"." },
            { symbol: "0", meaning: "Zero shared into $a$ equal groups leaves 0 in each group." },
          ],
          use: "Use it when the top of a fraction is 0 and the bottom is not.",
          example: "$\\dfrac{0}{-5}=0$ because $0\\cdot(-5)=0$.",
        },
        {
          type: "equation",
          name: "Division by zero",
          latex: "\\dfrac{a}{0}\\ \\text{ is not defined}",
          inWords: "You cannot divide by zero. The answer has no value.",
          symbols: [
            { symbol: "a", meaning: "Any number." },
            { symbol: "\\dfrac{a}{0}", meaning: "The fraction with 0 on the bottom." },
            { symbol: "\\text{not defined}", meaning: "Math gives no answer, because no number times 0 gives $a$ when $a$ is not 0." },
          ],
          use: "Check the bottom of any fraction. If it could be 0, that value is not allowed. This leads to \"excluded values\" in Math 3.",
          example: "$\\dfrac{5}{0}$ is not defined: no number $q$ makes $q\\cdot0=5$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Division asks \"what number times the bottom gives the top?\". For $\\dfrac{5}{0}$ you need $q\\cdot0=5$, but anything times 0 is 0, so nothing works. For $\\dfrac{0}{0}$ every number works, so the answer is not one number either. Math leaves both without a value.",
        },
      ],
    },
    {
      id: "method",
      title: "Method: a calculation with several steps",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Rewrite every subtraction as adding the opposite.",
            "Do powers first, keeping parentheses around negative bases.",
            "Do each multiplication and division next. Find the sign by counting negatives, and multiply or divide the sizes.",
            "Add the results, two at a time, using the same-sign and different-sign rules.",
            "Check: estimate the sign and size of the answer on the number line.",
          ],
        },
        {
          type: "text",
          text: "Step 2 and step 3 come before step 4 because of the **order of operations**, a standard agreement about which part of a calculation to do first. The next note covers it in full.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: adding with different signs",
          problem: "Find $7+(-10)$.",
          steps: [
            { text: "The signs are different (7 is positive and $-10$ is negative), so you subtract the sizes. Find the sizes: $|7|=7$ and $|-10|=10$.", math: "10-7=3" },
            { text: "The larger size is 10, and 10 belongs to the negative number. So the answer takes the negative sign.", math: "-3" },
            { text: "Check on the number line: start at 7 and walk 10 steps left. After 7 steps you reach 0, and 3 more steps put you at $-3$.", math: "7+(-10)=-3" },
          ],
          answer: "$-3$.",
        },
        {
          type: "example",
          title: "Easy: subtracting a negative",
          problem: "Find $-3-(-8)$.",
          steps: [
            { text: "Rewrite the subtraction as adding the opposite. The opposite of $-8$ is $8$.", math: "-3-(-8)=-3+8" },
            { text: "The signs are different, so subtract the sizes: $8-3=5$.", math: "8-3=5" },
            { text: "The larger size is 8, and it belongs to the positive number, so the answer is positive.", math: "-3+8=5" },
          ],
          answer: "$5$.",
        },
        {
          type: "example",
          title: "Medium: multiplying three numbers",
          problem: "Find $(-2)\\cdot(-3)\\cdot(-4)$.",
          steps: [
            { text: "Multiply the first two numbers. The signs are the same, so the product is positive. Sizes: $2\\cdot3=6$.", math: "(-2)\\cdot(-3)=6" },
            { text: "Multiply that result by the last number. The signs are different (6 is positive, $-4$ is negative), so the product is negative. Sizes: $6\\cdot4=24$.", math: "6\\cdot(-4)=-24" },
            { text: "Check by counting negatives: there are three, an odd number, so the answer must be negative.", math: "-24" },
          ],
          answer: "$-24$.",
        },
        {
          type: "example",
          title: "Medium: powers and a minus sign",
          problem: "Find $(-5)^2$, then $-5^2$, then $(-3)^3$.",
          steps: [
            { text: "In $(-5)^2$ the parentheses put $-5$ in the base. Multiply $-5$ by itself. The signs are the same, so the result is positive.", math: "(-5)(-5)=25" },
            { text: "In $-5^2$ the exponent touches only the 5. Square 5 first, then take the opposite.", math: "-(5\\cdot5)=-25" },
            { text: "In $(-3)^3$ there are three factors of $-3$. Do two at a time: $(-3)(-3)=9$, then $9\\cdot(-3)=-27$.", math: "(-3)^3=-27" },
          ],
          answer: "$25$, $-25$ and $-27$.",
        },
        {
          type: "example",
          title: "Hard: several operations together",
          problem: "Find $(-3)(4)-(-5)(2)$, then $\\dfrac{-12}{3}-(-7)$.",
          steps: [
            { text: "In the first problem, do the two multiplications before the subtraction. $(-3)(4)$ has different signs, so it is negative: $3\\cdot4=12$.", math: "(-3)(4)=-12" },
            { text: "$(-5)(2)$ also has different signs: $5\\cdot2=10$.", math: "(-5)(2)=-10" },
            { text: "Now subtract. Rewrite as adding the opposite of $-10$, which is $10$. Then add with different signs: $12-10=2$, and the larger size 12 is negative.", math: "-12-(-10)=-12+10=-2" },
            { text: "In the second problem, divide first. $12\\div3=4$ and the signs are different, so the quotient is negative.", math: "\\dfrac{-12}{3}=-4" },
            { text: "Subtract $-7$ by adding its opposite, $7$. The signs are different: $7-4=3$, and the larger size 7 is positive.", math: "-4-(-7)=-4+7=3" },
          ],
          answer: "$-2$ and $3$. Check the second with a number line: start at $-4$ and walk 7 steps right to reach $3$.",
        },
        {
          type: "try",
          prompt: "Find $-6+(-9)$ and $-6-9$.",
          hint: "Both have the same signs once the second is rewritten as adding the opposite. Add the sizes.",
          answer: "$-6+(-9)=-15$. $-6-9=-6+(-9)=-15$. Both give $-15$.",
        },
        {
          type: "try",
          prompt: "Find $4-(-9)$ and $-4-(-9)$.",
          hint: "Rewrite each as adding the opposite of $-9$, which is $9$.",
          answer: "$4-(-9)=4+9=13$. $-4-(-9)=-4+9=5$.",
        },
        {
          type: "try",
          prompt: "Find $\\dfrac{-56}{-7}$ and $(-8)\\cdot 5$ and $0\\div(-3)$.",
          hint: "Find the sign by comparing the two signs, then work with the sizes. Zero on top gives 0.",
          answer: "$\\dfrac{-56}{-7}=8$ (same signs, $56\\div7=8$). $(-8)\\cdot5=-40$ (different signs). $0\\div(-3)=0$.",
        },
        {
          type: "try",
          prompt: "Find $(-4)^2$, $-4^2$ and $(-1)^5$.",
          hint: "Look for parentheses around the base. Count the negative factors.",
          answer: "$(-4)^2=16$. $-4^2=-16$. $(-1)^5=-1$ (five negatives, an odd number).",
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
            ["$-8-3=-5$", "Both signs point left, so the sizes add.", "$-8-3=-11$"],
            ["$5-(-2)=3$", "Subtracting a negative is adding a positive.", "$5-(-2)=5+2=7$"],
            ["$(-3)(-4)=-12$", "Same signs give a positive product.", "$(-3)(-4)=12$"],
            ["$-3^2=9$", "The exponent touches only the 3.", "$-3^2=-9$ and $(-3)^2=9$"],
            ["$-7+3=-10$ or $4$", "With different signs, subtract the sizes and keep the sign of the larger.", "$-7+3=-4$"],
            ["$\\dfrac{6}{0}=0$", "You cannot divide by zero. It has no value.", "$\\dfrac{6}{0}$ is not defined; $\\dfrac{0}{6}=0$"],
            ["Dropping a minus when copying a step", "One lost sign changes the answer.", "Write each line out and put parentheses around negatives."],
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
            "**Evaluating functions:** for $f(x)=x^2-3x$, finding $f(-2)$ means $(-2)^2-3(-2)=4+6=10$. This uses powers of negatives and subtracting a negative.",
            "**Solving equations:** moving a term across the equals sign adds or subtracts its opposite, so the rules for opposites come up in every solve.",
            "**The quadratic formula:** it includes $-b$ and $b^2-4ac$. When $b$ is negative, $-b$ is positive, and $b^2$ is always non-negative.",
            "**Graphs and coordinates:** points like $(-3,5)$ use negatives on both axes, and slope $\\dfrac{y_2-y_1}{x_2-x_1}$ subtracts negatives.",
            "**Excluded values:** a fraction has no value when its bottom is 0. This comes up in rational functions and in logarithms.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Number line and absolute value", "Right is positive, left is negative. $|a|$ is the distance from 0 and is never negative.", "$|-6|=6$"],
      ["Adding, same signs", "Add the sizes, keep the shared sign.", "$-6+(-4)=-10$"],
      ["Adding, different signs", "Subtract the sizes, keep the sign of the larger size.", "$7+(-10)=-3$"],
      ["Subtracting", "$a-b=a+(-b)$. Subtracting a negative adds a positive.", "$-3-(-8)=-3+8=5$"],
      ["Multiplying and dividing", "Same signs give positive. Different signs give negative.", "$(-5)(-7)=35$, $\\dfrac{20}{-4}=-5$"],
      ["Powers of negatives", "Parentheses matter. Even power positive, odd power negative.", "$(-2)^2=4$, $-2^2=-4$, $(-2)^3=-8$"],
      ["Zero", "$a\\cdot0=0$ and $\\dfrac{0}{a}=0$ for $a\\neq0$. Dividing by 0 is not defined.", "$(-9)\\cdot0=0$, $\\dfrac{5}{0}$ not defined"],
    ],
    caption: "Always do powers, multiplication and division before the final additions, and keep negative numbers in parentheses when you substitute them.",
  },
  practice: ["f.integer-signs.arithmetic", "f.integer-signs.exponent-signs"],
};
