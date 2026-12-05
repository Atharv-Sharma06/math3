import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-variables-expressions",
  unitId: "f",
  title: "Variables and Expressions",
  subtitle: "Using letters for numbers, then evaluating and simplifying what you write.",
  bigIdea:
    "A **variable** is a letter that stands for a number, and an **expression** is a math phrase built from numbers, variables and operations. You can **evaluate** an expression by putting in a number for each letter, and **simplify** it by combining like terms and distributing. Almost every Math 3 problem, from functions to quadratics to interest formulas, starts with reading, evaluating or simplifying an expression.",
  before: ["f-signed-arithmetic", "f-order-of-operations"],
  videos: [
    {
      youtubeId: "BSCSNAF_aQg",
      title: "Combining Like Terms Using The Distributive Property - Algebra",
      seconds: 691,
      why: "A video on combining like terms and using the distributive property. It goes with the sections **Like terms and combining them** and **The distributive property**.",
    },
    {
      youtubeId: "-aqNhI269-s",
      title: "Writing Algebraic Expressions by Translating Math Sentences",
      seconds: 136,
      why: "A short video on translating words into algebraic expressions. It goes with the section **Writing expressions from words**.",
    },
    {
      youtubeId: "-VCUcRtQjx8",
      title: "How To Evaluate Algebraic Expressions",
      seconds: 835,
      why: "A video on evaluating algebraic expressions. It goes with the section **Evaluating: substitute and compute**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What variables are and why you care",
      blocks: [
        {
          type: "text",
          text: "A taxi charges 3 dollars to start and 2 dollars for each mile. For a 5 mile ride you compute $3+2\\cdot5=13$. For a 9 mile ride you compute $3+2\\cdot9=21$. The pattern is the same each time, only the number of miles changes. Instead of rewriting the pattern for every ride, you write it once with a letter for the miles: $3+2m$.",
        },
        {
          type: "list",
          items: [
            "A letter that stands for a number lets you write **one rule that works for every number**.",
            "You can then put in any number you like and get the answer for that case.",
            "Every formula you meet later (area, interest, the quadratic formula) is written with letters this way.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will write functions such as $f(x)=3x^2-2x+4$ and plug in numbers, and you will simplify long expressions before solving. This page gives you the tools.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: "Three small words come first. An **operation** is something you do to numbers: add, subtract, multiply or divide. An **exponent** (or **power**) is the small raised number that says how many times to multiply a number by itself, so $x^2=x\\cdot x$. **Parentheses** $(\\ )$ are curved brackets that group things so they are treated as one piece.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter that stands for a number that can change or is not known yet.",
          example: "In $3+2m$, the letter $m$ is a variable. It stands for the number of miles.",
        },
        {
          type: "term",
          term: "Constant",
          meaning: "A number on its own, with no letter. Its value never changes.",
          example: "In $3+2m$, the number $3$ is a constant.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by a variable. It is written right next to the letter. If you see no number, the coefficient is $1$. A minus sign in front means the coefficient is negative.",
          example: "In $2m$ the coefficient is $2$. In $x$ it is $1$. In $-5y$ it is $-5$.",
        },
        {
          type: "term",
          term: "Term",
          meaning: "One piece of an expression, separated from the next piece by a plus or minus sign. The sign in front belongs to the term.",
          example: "$4x^2-7x+9$ has three terms: $4x^2$, $-7x$ and $9$.",
        },
        {
          type: "term",
          term: "Expression",
          meaning: "A math phrase made of numbers, variables and operations (add, subtract, multiply, divide, powers). It has **no equals sign** and it is not true or false. It stands for a number once you know the variables.",
          example: "$5x+2$ is an expression.",
        },
        {
          type: "term",
          term: "Equation",
          meaning: "Two expressions with an **equals sign** between them. It is a statement that can be true or false.",
          example: "$5x+2=17$ is an equation. It is true when $x=3$, because $5\\cdot3+2=17$.",
        },
        {
          type: "text",
          text: "When a number and a letter are written side by side, or a number sits next to parentheses, it means **multiply**. So $2m$ means $2\\cdot m$, and $3(x+1)$ means $3\\cdot(x+1)$. This way of writing multiplication is used so the times sign $\\times$ is not confused with the letter $x$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Piece of $4x^2-7x+9$", "Kind", "Coefficient", "Variable part"],
              rows: [
                ["$4x^2$", "term", "$4$", "$x^2$"],
                ["$-7x$", "term", "$-7$", "$x$"],
                ["$9$", "constant term", "none", "none"],
              ],
            },
            caption: "Split an expression at each plus or minus sign. Each piece is a term, and the sign in front goes with the piece.",
          },
        },
        {
          type: "table",
          headers: ["Feature", "Expression", "Equation"],
          rows: [
            ["Example", "$3x+4$", "$3x+4=19$"],
            ["Has an equals sign?", "No", "Yes"],
            ["What you do with it", "Evaluate it or simplify it", "Solve it (next notes)"],
            ["True or false?", "Neither. It stands for a number, and a number is not true or false.", "Can be true or false"],
          ],
          caption: "You simplify an expression but you solve an equation. Mixing these up is a common source of confusion.",
        },
      ],
    },
    {
      id: "from-words",
      title: "Writing expressions from words",
      blocks: [
        {
          type: "text",
          text: "To write an expression, first choose a letter for the unknown number. Then turn each phrase into an operation. The table lists the usual phrases.",
        },
        {
          type: "table",
          headers: ["Words", "Operation", "Expression (number is $n$)"],
          rows: [
            ["a number plus 5, 5 more than a number, a number increased by 5", "add", "$n+5$"],
            ["a number minus 5, 5 less than a number, a number decreased by 5", "subtract", "$n-5$"],
            ["5 minus a number", "subtract, in this order", "$5-n$"],
            ["twice a number, 2 times a number, the product of 2 and a number", "multiply", "$2n$"],
            ["a number divided by 4, the quotient of a number and 4", "divide", "$\\dfrac{n}{4}$"],
            ["the square of a number", "power", "$n^2$"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "\"5 **less than** a number\" is $n-5$, not $5-n$. The phrase \"less than\" tells you what to take away **from**: the number after \"than\" is the one you start with. Test it with $n=8$: 5 less than 8 is $3$, and $8-5=3$, but $5-8=-3$.",
        },
        {
          type: "example",
          title: "Translate \"5 more than twice a number\"",
          problem: "Write an expression for \"5 more than twice a number\", and then for \"3 less than the square of a number\".",
          steps: [
            { text: "Choose a letter for the unknown number. Call it $n$.", math: "n" },
            { text: "\"Twice a number\" means multiply the number by 2.", math: "2n" },
            { text: "\"5 more than\" that means add 5 to it.", math: "2n+5" },
            { text: "For the second phrase, \"the square of a number\" is $n^2$. \"3 less than\" that means subtract 3 from it, so the square comes first.", math: "n^2-3" },
          ],
          answer: "$2n+5$ and $n^2-3$. Check with $n=4$: twice 4 is $8$, and 5 more is $13$; $2\\cdot4+5=13$. The square of 4 is $16$, and 3 less is $13$; $4^2-3=13$.",
        },
      ],
    },
    {
      id: "evaluating",
      title: "Evaluating: substitute and compute",
      blocks: [
        {
          type: "text",
          text: "To **evaluate** an expression means to find its value when each variable is given a number. The step of replacing a letter with its number is called **substitution**.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Rewrite the expression and replace **every** copy of the variable with its value, **inside parentheses**.",
            "Follow the order of operations: parentheses, then exponents, then multiply and divide left to right, then add and subtract left to right.",
            "Write each arithmetic step on its own line.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "Parentheses around the substituted number keep the number together as one piece. $x^2$ means \"square the whole value of $x$\". If $x=-3$, then $x^2=(-3)^2=9$. Without the parentheses, $-3^2$ means $-(3\\cdot3)=-9$, which is a different number. Parentheses also keep the sign attached to the number when a minus sign comes before the letter.",
        },
        {
          type: "example",
          title: "Evaluate with a negative value",
          problem: "Evaluate $3x^2-2x+4$ when $x=-2$.",
          steps: [
            { text: "Replace every $x$ with $-2$ in parentheses.", math: "3(-2)^2-2(-2)+4" },
            { text: "Do the exponent first. $(-2)^2=(-2)(-2)=4$, since a negative times a negative is positive.", math: "3(4)-2(-2)+4" },
            { text: "Multiply. $3\\cdot4=12$. Then $-2\\cdot(-2)=+4$, since a negative times a negative is positive.", math: "12+4+4" },
            { text: "Add from left to right: $12+4=16$, then $16+4=20$.", math: "20" },
          ],
          answer: "$20$.",
        },
        {
          type: "example",
          title: "Evaluate with two variables",
          problem: "Evaluate $2a-3b$ when $a=4$ and $b=-5$.",
          steps: [
            { text: "Replace $a$ with $4$ and $b$ with $-5$, using parentheses.", math: "2(4)-3(-5)" },
            { text: "Multiply each pair. $2\\cdot4=8$. $3\\cdot(-5)=-15$.", math: "8-(-15)" },
            { text: "Subtracting a negative is the same as adding its opposite, so $8-(-15)=8+15$.", math: "8+15=23" },
          ],
          answer: "$23$.",
        },
        {
          type: "try",
          prompt: "Evaluate $x^2-4x+1$ when $x=-3$.",
          hint: "Write $(-3)^2$ with parentheses, and watch the sign of $-4\\cdot(-3)$.",
          answer: "$(-3)^2-4(-3)+1=9+12+1=22$.",
        },
      ],
    },
    {
      id: "like-terms",
      title: "Like terms and combining them",
      blocks: [
        {
          type: "text",
          text: "Think of the letter as an object. $3x$ is three of the object, and $5x$ is five of it. Together you have eight, so $3x+5x=8x$. But 3 apples and 5 oranges are not 8 of one thing. You can only combine pieces that are the same kind.",
        },
        {
          type: "term",
          term: "Like terms",
          meaning: "Terms that have exactly the same variable part: the same letters with the same exponents. Only the coefficients can differ. Constants are like terms with each other.",
          example: "$3x$ and $5x$ are like terms. $4x^2$ and $9x^2$ are like terms. $6$ and $-2$ are like terms. $3x$ and $3x^2$ are **not** like terms.",
        },
        {
          type: "equation",
          name: "Combining like terms",
          latex: "ax+bx=(a+b)x",
          inWords: "a of x plus b of x is a plus b of x. Add the coefficients and keep the variable part the same.",
          symbols: [
            { symbol: "x", meaning: "The shared variable part. It can be a letter such as $x$, or a power such as $x^2$." },
            { symbol: "a", meaning: "The coefficient of the first term." },
            { symbol: "b", meaning: "The coefficient of the second term." },
            { symbol: "(a+b)", meaning: "The new coefficient: the two coefficients added, including their signs." },
          ],
          use: "Use it only when the variable parts are identical. It does not work for $3x+3x^2$ or $2x+5y$.",
          example: "$7x-2x=(7-2)x=5x$.",
        },
        {
          type: "table",
          headers: ["Pair", "Like terms?", "Why", "Combined"],
          rows: [
            ["$3x$ and $5x$", "Yes", "same variable $x$", "$8x$"],
            ["$4x^2$ and $-9x^2$", "Yes", "same variable part $x^2$", "$-5x^2$"],
            ["$3x$ and $3x^2$", "No", "exponents differ", "stays $3x+3x^2$"],
            ["$2x$ and $2y$", "No", "different letters", "stays $2x+2y$"],
            ["$6$ and $-2$", "Yes", "both constants", "$4$"],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Use a different mark for each kind of term: underline the $x^2$ terms once, the $x$ terms twice, and circle the constants. Carry the sign in front of each term along with it.",
        },
        {
          type: "example",
          title: "Combine like terms",
          problem: "Simplify $4x+7-x+2x-9$.",
          steps: [
            { text: "Mark the like terms. The $x$ terms are $4x$, $-x$ and $2x$. The constants are $7$ and $-9$.", math: "4x-x+2x\\ \\ \\text{and}\\ \\ 7-9" },
            { text: "The term $-x$ has coefficient $-1$. Add the coefficients: $4+(-1)+2=5$.", math: "(4-1+2)x=5x" },
            { text: "Add the constants: $7-9=-2$.", math: "7-9=-2" },
            { text: "Write the results together.", math: "5x-2" },
          ],
          answer: "$5x-2$. Check with $x=2$: the original is $8+7-2+4-9=8$, and $5\\cdot2-2=8$.",
        },
      ],
    },
    {
      id: "distributive",
      title: "The distributive property",
      blocks: [
        {
          type: "text",
          text: "Suppose you buy 3 packs, and each pack has 2 pens and 5 pencils. You can count the pens and pencils in one pack, $2+5=7$, and multiply: $3\\cdot7=21$. Or you can count all the pens, $3\\cdot2=6$, and all the pencils, $3\\cdot5=15$, and add: $6+15=21$. Both give 21. The second way is the **distributive property**: the 3 is handed out to each item inside the parentheses.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Way to count", "Work", "Total"],
              rows: [
                ["Group first", "$3(2+5)=3\\cdot7$", "$21$"],
                ["Distribute first", "$3\\cdot2+3\\cdot5=6+15$", "$21$"],
              ],
            },
            caption: "Both ways agree, so $3(2+5)=3\\cdot2+3\\cdot5$.",
          },
        },
        {
          type: "equation",
          name: "Distributive property",
          latex: "a(b+c)=ab+ac",
          inWords: "a times the quantity b plus c equals a times b plus a times c.",
          symbols: [
            { symbol: "a", meaning: "The number or expression outside the parentheses. It is multiplied by **every** term inside." },
            { symbol: "b", meaning: "The first term inside the parentheses." },
            { symbol: "c", meaning: "The second term inside the parentheses." },
            { symbol: "ab", meaning: "$a$ times $b$ (side by side means multiply)." },
          ],
          use: "Use it to remove parentheses that have a factor in front of them. It also works for subtraction: $a(b-c)=ab-ac$, and for more than two terms inside.",
          example: "$3(x+4)=3\\cdot x+3\\cdot4=3x+12$.",
        },
        {
          type: "equation",
          name: "Distributing a negative sign",
          latex: "-(b+c)=-b-c",
          inWords: "A minus sign in front of parentheses flips the sign of every term inside.",
          symbols: [
            { symbol: "-(\\ \\ )", meaning: "A minus sign in front of parentheses. It means multiply by $-1$." },
            { symbol: "b", meaning: "The first term inside." },
            { symbol: "c", meaning: "The second term inside." },
            { symbol: "-b,\\ -c", meaning: "The opposites of $b$ and $c$. Each term inside changes sign." },
          ],
          use: "Use it when a minus sign, or a negative number, sits in front of parentheses. It is the distributive property with $a=-1$.",
          example: "$-(x-6)=-x+6$, because $-1\\cdot x=-x$ and $-1\\cdot(-6)=+6$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Distribute to **every** term inside, not just the first. $3(x+4)$ is $3x+12$, not $3x+4$. And when the factor is negative, every sign flips: $-2(x-5)=-2x+10$, not $-2x-10$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "The rule works because multiplication counts groups. $3(x+4)$ is 3 groups of $x+4$, which is 3 groups of $x$ plus 3 groups of $4$. A negative sign in front is multiplying by $-1$, and a negative times a negative is positive, which is why the signs flip.",
        },
      ],
    },
    {
      id: "method",
      title: "Method: simplify an expression",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Distribute** any factor that sits in front of parentheses. Multiply it by every term inside and keep the signs.",
            "**Mark the like terms**: same variable part. Keep the sign in front of each term.",
            "**Combine** the like terms by adding their coefficients.",
            "**Write** the answer, usually with the highest power first. Check by trying one number in the original and in your answer.",
          ],
        },
        {
          type: "example",
          title: "Distribute, then combine",
          problem: "Simplify $3(2x-5)+4(x+1)$.",
          steps: [
            { text: "Distribute the 3 to both terms in the first parentheses: $3\\cdot2x=6x$ and $3\\cdot(-5)=-15$.", math: "6x-15" },
            { text: "Distribute the 4 to both terms in the second parentheses: $4\\cdot x=4x$ and $4\\cdot1=4$.", math: "4x+4" },
            { text: "Write both results together. The signs stay as they are.", math: "6x-15+4x+4" },
            { text: "Combine the $x$ terms: $6+4=10$. Combine the constants: $-15+4=-11$.", math: "10x-11" },
          ],
          answer: "$10x-11$. Check with $x=1$: the original is $3(-3)+4(2)=-9+8=-1$, and $10-11=-1$.",
        },
        {
          type: "example",
          title: "Distribute with a negative sign and squares",
          problem: "Simplify $2(3x^2-4x)-3(x^2-5x+2)$.",
          steps: [
            { text: "Distribute the 2: $2\\cdot3x^2=6x^2$ and $2\\cdot(-4x)=-8x$.", math: "6x^2-8x" },
            { text: "Distribute the $-3$ to all three terms. $-3\\cdot x^2=-3x^2$. $-3\\cdot(-5x)=+15x$. $-3\\cdot2=-6$.", math: "-3x^2+15x-6" },
            { text: "Write both results together.", math: "6x^2-8x-3x^2+15x-6" },
            { text: "Combine the $x^2$ terms: $6-3=3$. Combine the $x$ terms: $-8+15=7$. The constant is $-6$.", math: "3x^2+7x-6" },
          ],
          answer: "$3x^2+7x-6$. Check with $x=2$: the original is $2(12-8)-3(4-10+2)=8+12=20$, and $3\\cdot4+14-6=20$.",
        },
        {
          type: "try",
          prompt: "Simplify $5(x+2)-3(2x-4)$.",
          hint: "The second factor is $-3$. Multiply it by both terms in the second parentheses.",
          answer: "$5x+10-6x+12=(5-6)x+(10+12)=-x+22$.",
        },
        {
          type: "try",
          prompt: "Write an expression for \"7 less than 3 times a number\", then evaluate it for $n=-2$.",
          hint: "\"Less than\" puts the 7 at the end. Substitute with parentheses.",
          answer: "$3n-7$. For $n=-2$: $3(-2)-7=-6-7=-13$.",
        },
        {
          type: "try",
          prompt: "Simplify $-(2x-5)+4x-3$.",
          hint: "The minus sign in front of the parentheses flips both signs inside.",
          answer: "$-2x+5+4x-3=(-2+4)x+(5-3)=2x+2$.",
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
            ["$3x+4x=7x^2$", "Adding coefficients does not change the variable part.", "$3x+4x=7x$"],
            ["$2x+3y=5xy$", "Different letters are not like terms. They cannot be combined.", "$2x+3y$ stays as it is"],
            ["$3(x+4)=3x+4$", "The 3 multiplies every term inside.", "$3(x+4)=3x+12$"],
            ["$-(x-6)=-x-6$", "The minus sign flips every term inside, including $-6$.", "$-(x-6)=-x+6$"],
            ["$5-n$ for \"5 less than $n$\"", "\"Less than\" reverses the order.", "$n-5$"],
            ["$x=-3$: $x^2=-9$", "The negative number must be squared as a whole.", "$(-3)^2=9$"],
            ["$x+x=x^2$", "$x+x$ is two of $x$. $x^2$ is $x\\cdot x$.", "$x+x=2x$ and $x\\cdot x=x^2$"],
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
            "**Function notation:** $f(x)=3x^2-2x+4$ is an expression with a name. To find $f(-2)$ you substitute $x=-2$, as in the evaluating section. You will do this in almost every unit.",
            "**Formulas:** compound interest $A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}$ and the quadratic formula are evaluated by substituting numbers for letters, with parentheses and the order of operations.",
            "**Quadratics and polynomials:** you will simplify expressions with $x^2$ terms by distributing and combining like terms, and you will multiply two sets of parentheses, which is distributing twice.",
            "**Solving equations:** the next notes, Solving Equations, start by distributing and combining like terms on each side before undoing operations.",
            "**Word problems:** you will turn a situation into an expression, such as the taxi fare $3+2m$, before you solve anything.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Variable, constant, coefficient", "A variable is a letter for a number. A constant is a plain number. A coefficient is the number multiplied by a variable.", "In $-5y+2$: $y$ is the variable, $-5$ the coefficient, $2$ the constant"],
      ["Term", "A piece of an expression, split at plus and minus signs. The sign belongs to the term.", "$4x^2-7x+9$ has 3 terms"],
      ["Expression vs equation", "An expression has no equals sign. An equation has one and can be solved.", "$5x+2$ and $5x+2=17$"],
      ["Words to expressions", "\"More than\" adds, \"less than\" subtracts in reverse order, \"twice\" multiplies by 2.", "5 less than $n$ is $n-5$"],
      ["Evaluate", "Substitute each variable in parentheses, then follow the order of operations.", "$3x^2-2x+4$ at $x=-2$ is $20$"],
      ["Like terms", "Same letters with same exponents. Add the coefficients.", "$3x+5x=8x$, but $3x+3x^2$ stays"],
      ["Distribute", "The factor in front multiplies every term inside. A minus sign flips every sign.", "$-2(x-5)=-2x+10$"],
      ["Simplify", "Distribute first, then combine like terms, then check with a number.", "$3(2x-5)+4(x+1)=10x-11$"],
    ],
    caption: "Simplifying an expression keeps its value the same for every number. That is why you can check an answer by trying one number.",
  },
  practice: ["f.distribute-combine.distribute", "f.distribute-combine.combine-like-terms", "f.distribute-combine.negatives"],
};
