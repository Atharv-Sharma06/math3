import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-numbers",
  unitId: "f",
  title: "Numbers and the Number Line",
  subtitle: "The kinds of numbers, where each one sits on a line, and how to compare them.",
  bigIdea:
    "Almost every number you will use in Math 3 sits on one straight line called the **number line**. (The one exception, square roots of negatives, comes up later.) Numbers come in families (counting numbers, integers, fractions, irrational numbers) that all fit inside the **real numbers**. Knowing where a number sits, how to compare two numbers, and how far it is from zero (**absolute value**) is the base for inequalities, distance, and solving equations.",
  before: [],
  videos: [
    {
      youtubeId: "YG9lUPSQq3o",
      title: "How To Graph Numbers on a Number Line - Integers, Decimals, Fractions, and Square Roots",
      seconds: 1026,
      why: "A video on placing integers, decimals, fractions and square roots on a number line. It goes with the sections **The number line** and **The kinds of numbers**.",
    },
    {
      youtubeId: "hNk2xr4MUS8",
      title: "Rational and Irrational Numbers",
      seconds: 354,
      why: "A short video on rational and irrational numbers. It goes with the subsection **Rational and irrational numbers**.",
    },
    {
      youtubeId: "Ns4b1KCIDfg",
      title: "How to Compare Positive and Negative Integers",
      seconds: 223,
      why: "A short video on comparing positive and negative integers. It goes with the section **Comparing numbers**. It does not cover absolute value.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this is and why you care",
      blocks: [
        {
          type: "text",
          text: "A temperature of $-5$ degrees, a bank balance that is overdrawn, a diver at $-30$ feet, and a distance of $2.5$ miles are all numbers. They are not all the same kind of number. To work with them you need to know three things: what kind each one is, where it sits, and which of two numbers is larger.",
        },
        {
          type: "list",
          items: [
            "A **number line** is a picture that puts every number in order on one straight line.",
            "Numbers belong to **families**. Each bigger family contains the smaller ones.",
            "**Comparing** numbers uses four symbols: $<$, $>$, $\\le$, $\\ge$.",
            "**Absolute value** measures how far a number is from zero.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will meet **inequalities** (statements that one number is bigger or smaller than another, like $x>3$) and draw their answers as pieces of the number line. You will also solve **equations** (statements that two things are equal, like $|x-2|=5$, where the bars mean absolute value, explained below). Both start here.",
        },
      ],
    },
    {
      id: "number-line",
      title: "The number line",
      blocks: [
        {
          type: "text",
          text: "Draw a straight line. Pick a point on it and label it **0**. This point is called the **origin**. Pick a distance and mark equally spaced points to the right of 0, labeled 1, 2, 3, and so on. Do the same to the left, labeled $-1$, $-2$, $-3$. The little marks are called **tick marks**, and the equal spacing is what makes the line trustworthy.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: { type: "number-line", min: -5, max: 5, step: 1, parts: [{ lo: -5, hi: 5, loClosed: true, hiClosed: true }] },
            caption: "A number line from $-5$ to $5$. Zero is in the middle. Positive numbers are to the right of 0 and negative numbers are to the left. Each tick is one unit apart. The shading just marks the stretch drawn.",
          },
        },
      ],
      subsections: [
        {
          id: "line-words",
          title: "Words for the line",
          blocks: [
            {
              type: "term",
              term: "Positive number",
              meaning: "A number greater than 0. It sits to the right of 0. A plus sign is usually left off.",
              example: "$3$ means $+3$. It is 3 units right of 0.",
            },
            {
              type: "term",
              term: "Negative number",
              meaning: "A number less than 0. It sits to the left of 0 and is written with a minus sign.",
              example: "$-3$ is 3 units left of 0.",
            },
            {
              type: "term",
              term: "Opposite",
              meaning: "Two numbers are opposites when they are the same distance from 0 on opposite sides. Opposites add up to 0.",
              example: "The opposite of $4$ is $-4$. The opposite of $-7$ is $7$. The opposite of $0$ is $0$.",
            },
            {
              type: "callout",
              tone: "remember",
              text: "Zero is neither positive nor negative. It is the dividing point between the two sides.",
            },
          ],
        },
        {
          id: "direction",
          title: "Direction means size",
          blocks: [
            {
              type: "text",
              text: "Moving **right** on the line gives larger numbers. Moving **left** gives smaller numbers. This holds for negative numbers too, which surprises many people: $-1$ is to the right of $-4$, so $-1$ is larger than $-4$. A temperature of $-1$ degree is warmer than $-4$ degrees.",
            },
            {
              type: "equation",
              name: "Opposite of the opposite",
              latex: "-(-a)=a",
              inWords: "The opposite of the opposite of a is a.",
              symbols: [
                { symbol: "a", meaning: "Any number." },
                { symbol: "-a", meaning: "The opposite of $a$: the number the same distance from 0 on the other side." },
                { symbol: "-(-a)", meaning: "The opposite of $-a$. Flipping to the other side twice puts you back where you started." },
              ],
              use: "Use it to remove a double minus sign.",
              example: "For $a=6$: $-a=-6$ and $-(-6)=6$.",
            },
          ],
        },
      ],
    },
    {
      id: "kinds",
      title: "The kinds of numbers",
      blocks: [
        {
          type: "text",
          text: "Three words first. A **fraction** is a number written as one whole number over another, like $\\tfrac12$ (one half). A **decimal** is a number written with a point, like $0.5$. The two are different ways to write the same kind of number: $\\tfrac12=0.5$. A **square root** of a number is a number that, multiplied by itself, gives it. So $\\sqrt{9}=3$ because $3\\cdot3=9$. A **perfect square** is a number like 1, 4, 9, 16 whose square root is a whole number.",
        },
        {
          type: "text",
          text: "Now think of the number families as boxes inside bigger boxes. A number in a small box is also in every bigger box around it. The table lists them from smallest to biggest.",
        },
        {
          type: "table",
          headers: ["Family", "What is in it", "Examples", "Symbol"],
          rows: [
            ["Natural (counting) numbers", "The numbers you count with, starting at 1", "$1,2,3,4,\\dots$", "$\\mathbb{N}$"],
            ["Whole numbers", "The natural numbers and 0", "$0,1,2,3,\\dots$", "$\\mathbb{W}$"],
            ["Integers", "The whole numbers and their opposites", "$\\dots,-2,-1,0,1,2,\\dots$", "$\\mathbb{Z}$"],
            ["Rational numbers", "Any number that can be written as a fraction of two integers (bottom not 0)", "$\\tfrac12,\\ -\\tfrac34,\\ 5,\\ 0.25$", "$\\mathbb{Q}$"],
            ["Irrational numbers", "Numbers that cannot be written as a fraction of integers", "$\\sqrt2,\\ \\pi$", "none"],
            ["Real numbers", "All rational and irrational numbers together: every point on the number line", "$-3,\\ 0,\\ \\tfrac12,\\ \\sqrt2,\\ \\pi$", "$\\mathbb{R}$"],
          ],
          caption: "The dots $\\dots$ mean \"the pattern keeps going\". The letters with double lines are the usual short names for the families.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Boxes inside boxes: natural $\\subset$ whole $\\subset$ integers $\\subset$ rational $\\subset$ real. The symbol $\\subset$ reads \"is inside\". Irrational numbers sit in the real box but outside the rational box.",
        },
      ],
      subsections: [
        {
          id: "rational-irrational",
          title: "Rational and irrational numbers",
          blocks: [
            {
              type: "term",
              term: "Rational number",
              meaning: "A number that can be written as $\\dfrac{a}{b}$, where $a$ and $b$ are integers and $b$ is not 0. In decimal form it either stops or repeats a pattern forever.",
              example: "$0.75=\\dfrac34$ (stops). $0.\\overline{3}=0.333\\ldots=\\dfrac13$ (repeats; the bar marks the repeating digits). The integer $5$ is rational because $5=\\dfrac51$.",
            },
            {
              type: "term",
              term: "Irrational number",
              meaning: "A real number that is not rational. Its decimal never stops and never repeats a pattern. You cannot write it exactly as a decimal or a fraction, so you use a symbol or a radical.",
              example: "$\\sqrt2\\approx1.41421356\\ldots$ and $\\pi\\approx3.14159265\\ldots$. The sign $\\approx$ means \"is approximately equal to\".",
            },
            {
              type: "equation",
              name: "Rational number",
              latex: "\\dfrac{a}{b},\\quad a,b\\text{ integers},\\ b\\neq0",
              inWords: "A rational number is one integer divided by another integer that is not zero.",
              symbols: [
                { symbol: "a", meaning: "The numerator (top): any integer." },
                { symbol: "b", meaning: "The denominator (bottom): any integer except 0." },
                { symbol: "\\neq", meaning: "\"Is not equal to\". Division by 0 has no meaning, so $b$ cannot be 0." },
              ],
              use: "Use it to test whether a number is rational: can you write it this way?",
              example: "$-0.5=\\dfrac{-1}{2}$, so $-0.5$ is rational. $\\sqrt{16}=4=\\dfrac41$, so $\\sqrt{16}$ is rational too.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "A square root is not automatically irrational. $\\sqrt{16}=4$ is rational. $\\sqrt{2}$ is irrational because 2 is not a perfect square. Also, $\\pi$ is not exactly $3.14$ or $\\tfrac{22}{7}$. Those are only close approximations.",
            },
          ],
        },
        {
          id: "sort-example",
          title: "Sorting a number into its families",
          blocks: [
            {
              type: "example",
              title: "Name every family for each number",
              problem: "For each number, list every family from the table that it belongs to: $-4$, $\\dfrac{3}{8}$, $\\sqrt{9}$, $\\sqrt{3}$.",
              steps: [
                { text: "$-4$ is 4 units to the left of 0 with no fraction part, so it is an integer. An integer can be written $\\dfrac{-4}{1}$, so it is rational. Every rational number is real. It is not whole or natural, because those families have no negatives.", math: "-4:\\ \\text{integer, rational, real}" },
                { text: "$\\dfrac38$ is a fraction of two integers with a bottom that is not 0, so it is rational and real. It is not an integer because it falls between 0 and 1. Check the decimal: $3\\div8=0.375$, which stops, as a rational number should.", math: "\\tfrac38=0.375:\\ \\text{rational, real}" },
                { text: "Work out the root first. $3\\cdot3=9$, so $\\sqrt9=3$. The number 3 is natural, whole, an integer, rational and real.", math: "\\sqrt9=3:\\ \\text{natural, whole, integer, rational, real}" },
                { text: "3 is not a perfect square (the perfect squares are 1, 4, 9, 16, ...), so $\\sqrt3\\approx1.7320508\\ldots$ never stops or repeats. It is irrational and real.", math: "\\sqrt3:\\ \\text{irrational, real}" },
              ],
              answer: "$-4$: integer, rational, real. $\\tfrac38$: rational, real. $\\sqrt9$: natural, whole, integer, rational, real. $\\sqrt3$: irrational, real.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why have irrational numbers at all? A square with side 1 has a diagonal whose length multiplied by itself is 2. That length is $\\sqrt2$, and it falls between $1.4$ and $1.5$ on the number line. No fraction of integers equals it exactly. So the line has points that fractions miss, and the real numbers fill in every one.",
            },
          ],
        },
        {
          id: "not-real",
          title: "A number that is not on the line",
          blocks: [
            {
              type: "text",
              text: "Squaring a real number never gives a negative result: $3\\cdot3=9$ and $(-3)(-3)=9$. So $\\sqrt{-9}$ has no place on the number line. It is not a real number. In Math 3 you meet a new number $i$ that handles this case. Until then, a square root of a negative number means \"no real answer\".",
            },
          ],
        },
      ],
    },
    {
      id: "comparing",
      title: "Comparing numbers",
      blocks: [
        {
          type: "text",
          text: "To **compare** two numbers, find which one is farther right on the number line. The one on the right is greater. There are five symbols for the result.",
        },
        {
          type: "table",
          headers: ["Symbol", "Read as", "True example", "False example"],
          rows: [
            ["$=$", "equals", "$4=4$", "$4=5$"],
            ["$<$", "is less than", "$-3<2$", "$2<-3$"],
            ["$>$", "is greater than", "$5>-1$", "$-1>5$"],
            ["$\\le$", "is less than or equal to", "$3\\le3$ and $3\\le7$", "$7\\le3$"],
            ["$\\ge$", "is greater than or equal to", "$-2\\ge-2$ and $0\\ge-2$", "$-5\\ge-2$"],
          ],
          caption: "The pointed end of $<$ or $>$ aims at the smaller number. The open end faces the larger number.",
        },
        {
          type: "equation",
          name: "Number line order rule",
          latex: "a<b\\ \\text{ means }\\ a\\text{ is to the left of }b",
          inWords: "a is less than b means a is to the left of b on the number line.",
          symbols: [
            { symbol: "a", meaning: "The first number." },
            { symbol: "b", meaning: "The second number." },
            { symbol: "<", meaning: "\"Is less than\". It is the same as saying $b>a$." },
          ],
          use: "Use it to compare any two real numbers, including negatives, fractions and decimals.",
          example: "$-4<-1$ because $-4$ is to the left of $-1$. Read the same fact backward: $-1>-4$.",
        },
      ],
      subsections: [
        {
          id: "compare-method",
          title: "Method: compare two numbers",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "If the numbers have different signs, the positive one is larger. (Every positive number is right of 0, and every negative number is left of 0.)",
                "If both are positive, the one farther from 0 is larger.",
                "If both are negative, the one **closer** to 0 is larger. $-2$ is larger than $-9$.",
                "If one is a fraction or decimal, write both in the same form (both decimals) and compare.",
              ],
            },
            {
              type: "example",
              title: "Put in order from least to greatest",
              problem: "Order these numbers from least to greatest: $-2.5,\\ \\dfrac12,\\ -3,\\ 0.4,\\ \\sqrt{2}$.",
              steps: [
                { text: "Write each as a decimal so they can be compared directly. $\\tfrac12=1\\div2=0.5$ and $\\sqrt2\\approx1.414$. The others are already decimals or integers.", math: "-2.5,\\ 0.5,\\ -3,\\ 0.4,\\ 1.414" },
                { text: "Split by sign. The negatives are $-3$ and $-2.5$. The positives are $0.4$, $0.5$ and $1.414$. Any negative is less than any positive.", math: "\\text{negatives}<\\text{positives}" },
                { text: "Among the negatives, the one farther from 0 is smaller. $-3$ is 3 units from 0, and $-2.5$ is 2.5 units from 0, so $-3<-2.5$.", math: "-3<-2.5" },
                { text: "Among the positives, compare the decimals: $0.4<0.5<1.414$.", math: "0.4<0.5<1.414" },
                { text: "Join the two groups in order and write the original forms.", math: "-3<-2.5<0.4<\\tfrac12<\\sqrt2" },
              ],
              answer: "$-3,\\ -2.5,\\ 0.4,\\ \\tfrac12,\\ \\sqrt2$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not compare negatives by how big the digits look. $-9$ has a bigger digit than $-2$, but $-9<-2$. It is farther left, like a debt of 9 dollars compared with a debt of 2 dollars.",
            },
          ],
        },
      ],
    },
    {
      id: "absolute-value",
      title: "Absolute value and distance",
      blocks: [
        {
          type: "text",
          text: "Walking 5 steps right of 0 and walking 5 steps left of 0 are different directions but the same distance. **Absolute value** records only the distance and throws away the direction.",
        },
        {
          type: "term",
          term: "Absolute value",
          meaning: "The distance from a number to 0 on the number line. It is written with two vertical bars. A distance is never negative, so an absolute value is never negative.",
          example: "$|5|=5$ and $|-5|=5$. Both are 5 units from 0.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: { type: "number-line", min: -6, max: 6, step: 1, parts: [{ lo: -5, hi: 5, loClosed: true, hiClosed: true }] },
            caption: "The shaded stretch from $-5$ to $5$ shows that $-5$ and $5$ are both 5 units from 0. Both have absolute value 5.",
          },
        },
        {
          type: "equation",
          name: "Absolute value",
          latex: "|a|=\\begin{cases} a & \\text{if } a\\ge0\\\\ -a & \\text{if } a<0\\end{cases}",
          inWords: "The absolute value of a is a itself when a is zero or positive, and it is the opposite of a when a is negative.",
          symbols: [
            { symbol: "|a|", meaning: "The absolute value of $a$. The two bars are not parentheses. They mean \"distance from 0\"." },
            { symbol: "a", meaning: "Any real number." },
            { symbol: "\\ge", meaning: "\"Is greater than or equal to\"." },
            { symbol: "-a", meaning: "The opposite of $a$. When $a$ is negative, $-a$ is positive." },
            { symbol: "\\begin{cases}\\end{cases}", meaning: "A brace with two lines means \"use the top line in the first case, the bottom line in the second\"." },
          ],
          use: "Use it to remove the bars once you know whether the number inside is negative.",
          example: "$|7|=7$. $|-7|$: since $-7<0$, use $-a=-(-7)=7$. $|0|=0$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Absolute value does not just \"drop the minus sign\" everywhere. It makes the **number inside** non-negative. $|-3+1|$ is $|-2|=2$, not $-3+1=-2$ and not $3+1=4$. Do the arithmetic inside the bars first.",
        },
      ],
      subsections: [
        {
          id: "distance-between",
          title: "Distance between two numbers",
          blocks: [
            {
              type: "text",
              text: "To find how far apart two numbers are, subtract and then take the absolute value. The absolute value makes sure the answer is positive whichever number you wrote first.",
            },
            {
              type: "equation",
              name: "Distance between two numbers",
              latex: "d=|a-b|",
              inWords: "The distance between a and b is the absolute value of a minus b.",
              symbols: [
                { symbol: "d", meaning: "The distance between the two points on the number line. It is never negative." },
                { symbol: "a", meaning: "The position of the first number." },
                { symbol: "b", meaning: "The position of the second number." },
                { symbol: "a-b", meaning: "The difference. It may come out negative, which is why the bars are needed." },
              ],
              use: "Use it for the gap between any two numbers, and as the meaning of $|x-c|$: the distance from $x$ to $c$.",
              example: "Distance between $-6$ and $2$: $|2-(-6)|=|2+6|=|8|=8$. In the other order: $|-6-2|=|-8|=8$.",
            },
            {
              type: "example",
              title: "Temperature change",
              problem: "On Monday the low was $-4$ degrees. On Tuesday the low was $9$ degrees. How many degrees apart are the two temperatures?",
              steps: [
                { text: "Distance between two numbers is $|a-b|$. Let $a=9$ and $b=-4$.", math: "d=|9-(-4)|" },
                { text: "Subtracting a negative number is the same as adding its opposite, so $9-(-4)=9+4$.", math: "d=|9+4|=|13|" },
                { text: "13 is positive, so its absolute value is 13.", math: "d=13" },
                { text: "Check on the line: from $-4$ to $0$ is 4 units, and from $0$ to $9$ is 9 units. $4+9=13$.", math: "4+9=13" },
              ],
              answer: "The temperatures are 13 degrees apart.",
            },
          ],
        },
        {
          id: "abs-equations",
          title: "What |x| = c and |x| < c mean",
          blocks: [
            {
              type: "text",
              text: "Because $|x|$ is the distance from 0, equations and inequalities with it can be read as sentences about distance. Here $c$ is a positive number. These are the pictures behind Unit 1 of Math 3.",
            },
            {
              type: "table",
              headers: ["Statement", "In words", "Result", "On the line"],
              rows: [
                ["$|x|=c$", "$x$ is exactly $c$ units from 0", "$x=c$ or $x=-c$", "Two points"],
                ["$|x|<c$", "$x$ is less than $c$ units from 0", "$-c<x<c$", "The stretch between"],
                ["$|x|>c$", "$x$ is more than $c$ units from 0", "$x<-c$ or $x>c$", "Two rays going out"],
              ],
              caption: "Here $c$ stands for any positive number. A **ray** is a part of the line that starts at a point and goes on forever in one direction. \"Two rays going out\" means one ray going left from $-c$ and one going right from $c$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: { type: "number-line", min: -6, max: 6, step: 1, parts: [{ lo: -3, hi: 3, loClosed: false, hiClosed: false }] },
                caption: "$|x|<3$: every number less than 3 units from 0. The open circles at $-3$ and $3$ mean those two are not included.",
              },
            },
            {
              type: "example",
              title: "Read |x| ≥ 2 as a picture",
              problem: "Describe all numbers $x$ with $|x|\\ge2$ and say whether $-2$, $0$ and $5$ are in the set.",
              steps: [
                { text: "$|x|\\ge2$ means the distance from $x$ to 0 is 2 or more. Numbers 2 or more units to the right of 0 are $x\\ge2$.", math: "x\\ge2" },
                { text: "Numbers 2 or more units to the left of 0 are $x\\le-2$. The \"or more\" includes exactly 2 units, so the endpoints count.", math: "x\\le-2" },
                { text: "Join them with \"or\", since $x$ can be in either group.", math: "x\\le-2\\ \\text{ or }\\ x\\ge2" },
                { text: "Test $-2$: $|-2|=2$ and $2\\ge2$, so yes. Test $0$: $|0|=0$ and $0\\ge2$ is false, so no. Test $5$: $|5|=5\\ge2$, so yes.", math: "-2\\ \\text{yes},\\ 0\\ \\text{no},\\ 5\\ \\text{yes}" },
              ],
              answer: "$x\\le-2$ or $x\\ge2$. The numbers $-2$ and $5$ are in the set. $0$ is not.",
            },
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
          title: "Easy: evaluate absolute values and opposites",
          problem: "Evaluate $|-8|$, $-|8|$, $|-8|+|3|$, and $-(-8)$.",
          steps: [
            { text: "$|-8|$ is the distance from $-8$ to 0, which is 8.", math: "|-8|=8" },
            { text: "In $-|8|$, first find $|8|=8$. Then take the opposite of that result.", math: "-|8|=-8" },
            { text: "Find each absolute value, then add: $8+3$.", math: "|-8|+|3|=8+3=11" },
            { text: "The opposite of the opposite of 8 is 8.", math: "-(-8)=8" },
          ],
          answer: "$8,\\ -8,\\ 11,\\ 8$.",
        },
        {
          type: "example",
          title: "Medium: compare with symbols",
          problem: "Put the correct symbol ($<$, $>$ or $=$) between $-\\dfrac{3}{4}$ and $-0.7$.",
          steps: [
            { text: "Write both in decimal form. $\\tfrac34=3\\div4=0.75$, so $-\\tfrac34=-0.75$.", math: "-\\tfrac34=-0.75" },
            { text: "Both are negative, so the one closer to 0 is larger. $0.7$ is smaller than $0.75$, so $-0.7$ is closer to 0.", math: "0.7<0.75" },
            { text: "So $-0.7$ is to the right of $-0.75$ on the line. That means $-0.75<-0.7$.", math: "-\\tfrac34<-0.7" },
          ],
          answer: "$-\\dfrac34<-0.7$.",
        },
        {
          type: "example",
          title: "Hard: points a given distance away",
          problem: "Find every number $x$ that is exactly 4 units from $3$ on the number line. Then say which ones are integers.",
          steps: [
            { text: "\"Distance from $x$ to 3 is 4\" is written $|x-3|=4$, from the distance formula.", math: "|x-3|=4" },
            { text: "A number whose absolute value is 4 is either 4 or $-4$. So the inside, $x-3$, equals 4 or $-4$.", math: "x-3=4\\ \\text{ or }\\ x-3=-4" },
            { text: "Solve the first by adding 3 to both sides, which undoes the subtraction.", math: "x=4+3=7" },
            { text: "Solve the second the same way.", math: "x=-4+3=-1" },
            { text: "Check by distance. $|7-3|=4$ and $|-1-3|=|-4|=4$. Both work. Both $7$ and $-1$ are integers.", math: "|7-3|=4,\\ |-1-3|=4" },
          ],
          answer: "$x=7$ or $x=-1$. Both are integers.",
        },
        {
          type: "try",
          prompt: "Which of these are irrational: $\\sqrt{25},\\ \\sqrt{7},\\ 0.125,\\ \\pi,\\ -\\dfrac{2}{3}$?",
          hint: "A number is rational if it is a fraction of two integers. Work out each square root first.",
          answer: "$\\sqrt{7}$ and $\\pi$. Also $\\sqrt{25}=5$ (rational), $0.125=\\dfrac18$ (rational), and $-\\dfrac23$ is a fraction (rational).",
        },
        {
          type: "try",
          prompt: "Write the symbols $<$ or $>$ to make each true: $-6\\ \\square\\ -2$, $\\ 0\\ \\square\\ -10$, $\\ |-4|\\ \\square\\ 3$.",
          hint: "Find the position on the number line. Evaluate $|-4|$ first.",
          answer: "$-6<-2$ ($-6$ is farther left). $0>-10$. $|-4|=4$, so $4>3$.",
        },
        {
          type: "try",
          prompt: "Find the distance between $-7$ and $5$.",
          hint: "Use $|a-b|$ and be careful with subtracting a negative.",
          answer: "$|5-(-7)|=|5+7|=|12|=12$.",
        },
        {
          type: "try",
          prompt: "Solve $|x|=9$, then describe the solutions of $|x|<9$ in words.",
          hint: "Use the table: two points for $=$, a stretch between for $<$.",
          answer: "$|x|=9$ gives $x=9$ or $x=-9$. $|x|<9$ means $x$ is less than 9 units from 0, so $-9<x<9$.",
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
            ["$-9>-2$", "A negative with a bigger digit is farther left, so it is smaller.", "$-9<-2$"],
            ["$|-6|=-6$", "Distance cannot be negative.", "$|-6|=6$"],
            ["$-|6|=6$", "The opposite of 6 is $-6$.", "$-|6|=-6$"],
            ["$|3-8|=5$ only because \"3 minus 8 is 5\"", "$3-8=-5$. The bars turn it into $5$.", "$|3-8|=|-5|=5$"],
            ["$\\sqrt{16}$ is irrational", "$\\sqrt{16}=4=\\tfrac41$.", "$\\sqrt{16}$ is rational"],
            ["$\\pi=3.14$ exactly", "$\\pi$ never ends or repeats. $3.14$ is a rounded value.", "$\\pi\\approx3.14$"],
            ["$|x|=5$ gives only $x=5$", "Both 5 and $-5$ are 5 units from 0.", "$x=5$ or $x=-5$"],
            ["Treating 0 as positive", "0 is neither positive nor negative.", "$0$ is whole, but not positive"],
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
            "**Inequalities and intervals (Unit 1):** answers are drawn as shaded stretches of the number line, and the $<$, $>$, $\\le$, $\\ge$ symbols decide open or closed endpoints.",
            "**Absolute value equations and inequalities (Unit 1):** $|x-c|=d$ means \"$x$ is $d$ units from $c$\", which you read as two cases.",
            "**Square roots and the real numbers:** the quadratic formula and radical equations ask whether an answer is a real number, and whether it is rational.",
            "**Complex numbers:** $\\sqrt{-9}$ is not on the real number line. The number $i$ extends the system to include it.",
            "**Distance:** the distance formula $d=|a-b|$ on a line grows into distance in the coordinate plane.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Number line", "Equally spaced points. Right is larger, left is smaller. 0 is the origin.", "$-4<-1<2$"],
      ["Natural, whole, integers", "$1,2,3\\dots$; add 0; add negatives", "$5$, $0$, $-3$"],
      ["Rational numbers", "Fractions of integers with bottom not 0. Decimals stop or repeat.", "$\\tfrac38=0.375$"],
      ["Irrational numbers", "Real numbers that are not fractions. Decimals never end or repeat.", "$\\sqrt2,\\ \\pi$"],
      ["Real numbers", "Rational and irrational together: every point on the line. $\\sqrt{-9}$ is not real.", "$-3,\\ \\tfrac12,\\ \\sqrt2$"],
      ["Comparing", "$a<b$ means $a$ is left of $b$. Between negatives, the one nearer 0 is larger.", "$-9<-2$"],
      ["Opposite", "Same distance from 0, other side. $-(-a)=a$.", "$-(-8)=8$"],
      ["Absolute value", "Distance from 0, never negative. $|a|=a$ if $a\\ge0$, $-a$ if $a<0$.", "$|-7|=7$"],
      ["Distance between numbers", "$d=|a-b|$, in either order", "$|2-(-6)|=8$"],
      ["$|x|=c$, $<$, $>$", "Two points; the stretch between; two rays out (for $c>0$)", "$|x|<3\\Rightarrow-3<x<3$"],
    ],
    caption: "Every real number is on the number line exactly once, and the order of the line is the order of the numbers.",
  },
  practice: [],
};
