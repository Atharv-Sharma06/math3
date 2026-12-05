import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-order-of-operations",
  unitId: "f",
  title: "Order of Operations and Number Properties",
  subtitle: "Which part of a calculation to do first, and the rules that let you rearrange it.",
  bigIdea:
    "An **expression** is a calculation written with numbers and operation signs. Everyone must do its parts in the **same order**, or the same expression would have different answers, so mathematicians agreed on an order. The **number properties** are rules that tell you when you may reorder or regroup a calculation, and the **distributive property** is the rule that lets you multiply a number across a sum. You use all of this in every Math 3 unit, from solving equations to the quadratic formula.",
  before: ["f-numbers", "f-signed-arithmetic"],
  videos: [
    {
      youtubeId: "saTBf8AO4Ok",
      title: "Order of Operations - Made Easy!",
      seconds: 952,
      why: "A video on the order of operations. It goes with the sections **The order of operations** and **Worked examples, easy to hard**.",
    },
    {
      youtubeId: "ENDAn9S8U6k",
      title: "Multiplication Properties - Commutative, Associative, Inverse, Identity, Distributive | Algebra",
      seconds: 701,
      why: "A video on the commutative, associative, identity, inverse and distributive properties of multiplication. It goes with the sections **Number properties: rules for rearranging** and **The distributive property**.",
    },
    {
      youtubeId: "SaImpSmMb9Q",
      title: "The Distributive Property of Multiplication",
      seconds: 697,
      why: "A video that focuses on the distributive property of multiplication. It goes with the section **The distributive property**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "Why you need an agreed order",
      blocks: [
        {
          type: "text",
          text: "Look at $2+3\\cdot4$. One student adds first: $2+3=5$, then $5\\cdot4=20$. Another multiplies first: $3\\cdot4=12$, then $2+12=14$. Two different answers to one problem is a problem. If every calculator, textbook and teacher did it a different way, nobody could share a result.",
        },
        {
          type: "list",
          items: [
            "An **order of operations** is a rule everyone follows that says which part to do first.",
            "With the agreed order, $2+3\\cdot4$ always equals $14$.",
            "**Number properties** are rules that say when you may change the order or the grouping of a calculation and still get the same answer.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will plug numbers into long formulas, such as the quadratic formula and the compound interest formula, and then simplify by hand. One wrong step in the order ruins the whole answer. You will also use the distributive property in almost every equation you solve.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Operation",
          meaning: "A way of combining numbers. The four basic ones are adding, subtracting, multiplying and dividing. Raising to a power (an exponent, explained below) is a fifth.",
          example: "In $2+3\\cdot4$ there are two operations: adding and multiplying.",
        },
        {
          type: "term",
          term: "Expression",
          meaning: "Numbers, letters and operation signs written together that stand for one value. An expression has no equal sign.",
          example: "$2+3\\cdot4$ is an expression. Its value is $14$.",
        },
        {
          type: "term",
          term: "Evaluate",
          meaning: "To work out the single number an expression equals.",
          example: "To evaluate $2+3\\cdot4$, you find that it equals $14$.",
        },
        {
          type: "term",
          term: "Term and factor",
          meaning: "A **term** is a part of an expression that is added or subtracted. A **factor** is a part that is multiplied.",
          example: "In $2+3\\cdot4$ the terms are $2$ and $3\\cdot4$. In the term $3\\cdot4$ the factors are $3$ and $4$.",
        },
        {
          type: "term",
          term: "Sum, difference, product and quotient",
          meaning: "The **sum** is the answer to adding, the **difference** is the answer to subtracting, the **product** is the answer to multiplying, and the **quotient** is the answer to dividing.",
          example: "The sum of $3$ and $4$ is $7$. Their product is $12$.",
        },
        {
          type: "term",
          term: "Exponent (power)",
          meaning: "A small raised number that says how many times to multiply a number by itself.",
          example: "$4^2=4\\cdot4=16$ and $2^3=2\\cdot2\\cdot2=8$.",
        },
        {
          type: "term",
          term: "Square root",
          meaning: "The square root of a number is the non-negative number that multiplies by itself to give it. It is written with the sign $\\sqrt{\\ \\ }$.",
          example: "$\\sqrt{25}=5$ because $5\\cdot5=25$.",
        },
        {
          type: "term",
          term: "Absolute value",
          meaning: "How far a number is from $0$, written with bars around it. It is never negative.",
          example: "$|-5|=5$ and $|5|=5$.",
        },
        {
          type: "term",
          term: "Opposite and reciprocal",
          meaning: "The **opposite** of a number is the number the same distance from $0$ on the other side (its sign flipped). The **reciprocal** of a number is $1$ divided by it.",
          example: "The opposite of $7$ is $-7$. The reciprocal of $4$ is $\\dfrac14$.",
        },
        {
          type: "term",
          term: "Grouping symbol",
          meaning: "A symbol that says \"treat everything inside as one unit\". Parentheses $( )$, brackets $[ ]$, braces $\\{ \\}$, a fraction bar (the line between the top and bottom of a fraction), absolute value bars, and the top of a root sign all act this way.",
          example: "In $(2+3)\\cdot4$ the parentheses make $2+3$ one unit worth $5$, so the value is $20$.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number. To evaluate with a variable, you replace the letter with its number first.",
          example: "If $x=5$, then $2x+1$ becomes $2\\cdot5+1=11$.",
        },
        {
          type: "term",
          term: "Coefficient",
          meaning: "The number multiplied by a variable. Writing a number next to a letter means multiply.",
          example: "In $7x$, the coefficient is $7$. $7x$ means $7\\cdot x$.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "A dot, a parenthesis next to a number, or a number next to a letter all mean multiply. So $3\\cdot4$, $3(4)$ and $3x$ are all products. The sign $\\times$ also means multiply, but math with letters uses the dot because $\\times$ looks like the letter $x$.",
        },
      ],
    },
    {
      id: "order",
      title: "The order of operations",
      blocks: [
        {
          type: "text",
          text: "The agreed order has four levels. Do level 1 first, then level 2, and so on. Many students remember it as **PEMDAS** (Parentheses, Exponents, Multiply and Divide, Add and Subtract). Some books use **GEMDAS**, with G for grouping symbols. They are the same rule.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Level", "Do this", "Letters", "Example piece"],
              rows: [
                ["1", "Grouping symbols: work inside first, innermost first", "P (or G)", "$(2+3)$"],
                ["2", "Exponents and roots", "E", "$4^2=16$"],
                ["3", "Multiply and divide, left to right", "M D", "$6\\div2\\cdot3$"],
                ["4", "Add and subtract, left to right", "A S", "$9-4+2$"],
              ],
            },
            caption: "Read the table from top to bottom. Within level 3 and within level 4, the two operations have equal rank, so you go from left to right.",
          },
        },
        {
          type: "text",
          text: "The rule has a reason behind it. Multiplication is repeated adding: $3\\cdot4$ is a shortcut for $4+4+4$. A power is repeated multiplying. The stronger, more compact operation is done first. Grouping symbols can override the order, because you chose to group them.",
        },
      ],
      subsections: [
        {
          id: "equal-rank",
          title: "Equal rank: left to right",
          blocks: [
            {
              type: "text",
              text: "Multiplication and division are on the **same level**. Neither one goes first. You work from the left to the right and do whichever comes first. The same is true of adding and subtracting. The letters P-E-M-D-A-S are in a row only because letters have to be written in some order.",
            },
            {
              type: "table",
              headers: ["Expression", "Wrong: M before D, A before S", "Right: left to right"],
              rows: [
                ["$24\\div4\\cdot2$", "$4\\cdot2=8$, then $24\\div8=3$", "$24\\div4=6$, then $6\\cdot2=12$"],
                ["$10-4+2$", "$4+2=6$, then $10-6=4$", "$10-4=6$, then $6+2=8$"],
              ],
              caption: "The right column is the agreed answer: $12$ and $8$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Subtracting is the same as adding the opposite, and dividing is the same as multiplying by the reciprocal. So $10-4+2$ is $10+(-4)+2$, and the order you add the three numbers in does not matter. Going left to right is the one fixed way that keeps things consistent, and it matches how you read.",
            },
          ],
        },
        {
          id: "grouping",
          title: "Grouping symbols, fraction bars and roots",
          blocks: [
            {
              type: "list",
              items: [
                "**Parentheses and brackets:** work inside them first. If one is inside another, start with the **innermost**. In $2[3+(4-1)]$ do $4-1=3$ first.",
                "**Fraction bar:** it groups the top and the bottom separately. Work out the whole top, work out the whole bottom, and divide only at the end.",
                "**Root sign:** the line over the number under a root groups it. Work out what is under the root first, then take the root.",
                "**Absolute value bars:** work out what is inside first, then take the absolute value (its distance from $0$).",
              ],
            },
            {
              type: "table",
              headers: ["Expression", "Group first", "Result"],
              rows: [
                ["$\\dfrac{6+10}{2+2}$", "top: $6+10=16$, bottom: $2+2=4$", "$16\\div4=4$"],
                ["$\\sqrt{9+16}$", "under the root: $9+16=25$", "$\\sqrt{25}=5$"],
                ["$\\left|3-8\\right|$", "inside: $3-8=-5$", "$|-5|=5$"],
              ],
              caption: "Compare $\\sqrt{9+16}=5$ with $\\sqrt9+\\sqrt{16}=3+4=7$. A root does not split over addition.",
            },
          ],
        },
        {
          id: "exponent-rule",
          title: "Exponents and negative signs",
          blocks: [
            {
              type: "text",
              text: "An exponent only applies to what is directly next to it. Exponents come before the minus sign in front, because that minus sign means multiply by $-1$.",
            },
            {
              type: "table",
              headers: ["Written", "Work", "Value"],
              rows: [
                ["$-3^2$", "square first: $3^2=9$, then apply the minus sign", "$-9$"],
                ["$(-3)^2$", "the parentheses put the minus sign inside the square: $(-3)(-3)$", "$9$"],
                ["$2\\cdot3^2$", "square first: $9$, then multiply", "$18$"],
                ["$(2\\cdot3)^2$", "multiply inside first: $6$, then square", "$36$"],
              ],
              caption: "Parentheses change what the exponent touches.",
            },
          ],
        },
        {
          id: "method",
          title: "Method: evaluate an expression",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "If the expression has letters, replace each letter with its number, using parentheses around the number, especially a negative one.",
                "Find the grouping symbols. Work inside the innermost one first, using this same method inside it.",
                "Do all exponents and roots, left to right.",
                "Do all multiplying and dividing, left to right.",
                "Do all adding and subtracting, left to right.",
                "Rewrite the whole expression after each step so nothing is lost.",
              ],
            },
            {
              type: "callout",
              tone: "tip",
              text: "Do one level at a time and copy down every part you did not touch. Skipping lines is how signs and numbers get lost.",
            },
          ],
        },
      ],
    },
    {
      id: "properties",
      title: "Number properties: rules for rearranging",
      blocks: [
        {
          type: "text",
          text: "A **property** is a rule that is true for every number. You have used these without naming them. Naming them matters in algebra, because you use them to change an expression into an easier one with the same value. In the equations below, the letters $a$, $b$ and $c$ stand for any numbers.",
        },
        {
          type: "table",
          headers: ["Property", "Works for", "Does not work for"],
          rows: [
            ["Commutative (order)", "adding, multiplying", "subtracting, dividing"],
            ["Associative (grouping)", "adding, multiplying", "subtracting, dividing"],
            ["Identity", "adding $0$, multiplying by $1$", "none"],
            ["Inverse", "adding the opposite, multiplying by the reciprocal", "none"],
          ],
          caption: "The first two properties are where subtraction and division get left out. That is why it is easier to treat them as adding the opposite and multiplying by the reciprocal.",
        },
      ],
      subsections: [
        {
          id: "commutative",
          title: "Commutative: the order does not matter",
          blocks: [
            {
              type: "text",
              text: "To **commute** means to move around. Adding or multiplying two numbers gives the same result in either order. Picture $3$ apples and $5$ apples in a basket: it is $8$ apples whichever pile you count first.",
            },
            {
              type: "equation",
              name: "Commutative property of addition",
              latex: "a+b=b+a",
              inWords: "Adding a and b gives the same total as adding b and a.",
              symbols: [
                { symbol: "a", meaning: "Any number." },
                { symbol: "b", meaning: "Any number." },
                { symbol: "+", meaning: "Add." },
                { symbol: "=", meaning: "\"Is equal to\": both sides have the same value." },
              ],
              use: "Use it to reorder a sum so that easy pairs come together, or to put the letter terms in a standard order.",
              example: "$3+5=8$ and $5+3=8$.",
            },
            {
              type: "equation",
              name: "Commutative property of multiplication",
              latex: "a\\cdot b=b\\cdot a",
              inWords: "Multiplying a by b gives the same product as multiplying b by a.",
              symbols: [
                { symbol: "a", meaning: "Any number." },
                { symbol: "b", meaning: "Any number." },
                { symbol: "\\cdot", meaning: "Multiply." },
              ],
              use: "Use it to reorder a product, for example to write the number before the letter.",
              example: "$4\\cdot7=28$ and $7\\cdot4=28$.",
            },
            {
              type: "text",
              text: "Subtracting and dividing are **not** commutative. $7-3=4$, but $3-7=-4$. And $8\\div2=4$, but $2\\div8=\\dfrac14$.",
            },
          ],
        },
        {
          id: "associative",
          title: "Associative: the grouping does not matter",
          blocks: [
            {
              type: "text",
              text: "To **associate** means to group together. When you add (or multiply) three numbers, you may put the parentheses around either pair. The numbers stay in the same order. Only the grouping moves.",
            },
            {
              type: "equation",
              name: "Associative property of addition",
              latex: "(a+b)+c=a+(b+c)",
              inWords: "Adding a and b first, then c, gives the same total as adding b and c first, then a.",
              symbols: [
                { symbol: "a,\\ b,\\ c", meaning: "Any three numbers, written in the same order on both sides." },
                { symbol: "( )", meaning: "Parentheses: do the pair inside first." },
              ],
              use: "Use it to regroup a sum, for example to make a round number first.",
              example: "$(2+3)+4=5+4=9$ and $2+(3+4)=2+7=9$.",
            },
            {
              type: "equation",
              name: "Associative property of multiplication",
              latex: "(a\\cdot b)\\cdot c=a\\cdot(b\\cdot c)",
              inWords: "Multiplying a and b first, then c, gives the same product as multiplying b and c first, then a.",
              symbols: [
                { symbol: "a,\\ b,\\ c", meaning: "Any three numbers." },
                { symbol: "( )", meaning: "Parentheses: do the pair inside first." },
              ],
              use: "Use it to regroup a product, for example to multiply a number by a coefficient.",
              example: "$(2\\cdot3)\\cdot4=6\\cdot4=24$ and $2\\cdot(3\\cdot4)=2\\cdot12=24$.",
            },
            {
              type: "text",
              text: "Subtracting is **not** associative. $(10-4)-3=6-3=3$, but $10-(4-3)=10-1=9$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Together, these two properties let you add or multiply a list of numbers in any order and any grouping. So $25+17+75$ is easiest as $(25+75)+17=100+17=117$.",
            },
          ],
        },
        {
          id: "identity-inverse",
          title: "Identity and inverse",
          blocks: [
            {
              type: "text",
              text: "An **identity** is a number that leaves another number unchanged. The identity for adding is $0$, because adding $0$ changes nothing. The identity for multiplying is $1$. An **inverse** is a number that brings you back to the identity. The inverse for adding is the **opposite**, the number the same distance from $0$ on the other side. The inverse for multiplying is the **reciprocal**, which is $1$ divided by the number.",
            },
            {
              type: "equation",
              name: "Identity properties",
              latex: "a+0=a\\qquad a\\cdot1=a",
              inWords: "Adding zero to a number leaves it unchanged. Multiplying a number by one leaves it unchanged.",
              symbols: [
                { symbol: "a", meaning: "Any number." },
                { symbol: "0", meaning: "The additive identity: the number that does not change a sum." },
                { symbol: "1", meaning: "The multiplicative identity: the number that does not change a product." },
              ],
              use: "Use multiplying by $1$ written in a different form, such as $\\dfrac{3}{3}$, to rewrite a fraction without changing its value.",
              example: "$9+0=9$ and $9\\cdot1=9$.",
            },
            {
              type: "equation",
              name: "Inverse properties",
              latex: "a+(-a)=0\\qquad a\\cdot\\dfrac{1}{a}=1\\quad (a\\neq0)",
              inWords: "A number plus its opposite is zero. A number times its reciprocal is one, as long as the number is not zero.",
              symbols: [
                { symbol: "a", meaning: "Any number. In the second equation it cannot be $0$." },
                { symbol: "-a", meaning: "The opposite of $a$. It is $a$ with its sign flipped." },
                { symbol: "\\dfrac{1}{a}", meaning: "The reciprocal of $a$: one divided by $a$." },
                { symbol: "\\neq", meaning: "\"Is not equal to\". $0$ has no reciprocal because you cannot divide by $0$." },
              ],
              use: "Use the first to cancel a term when solving an equation, as in $x+5-5=x$. Use the second to cancel a coefficient, as in $\\dfrac13\\cdot3x=x$.",
              example: "$7+(-7)=0$ and $4\\cdot\\dfrac14=1$.",
            },
            {
              type: "equation",
              name: "Subtracting is adding the opposite",
              latex: "a-b=a+(-b)",
              inWords: "Subtracting b is the same as adding the opposite of b.",
              symbols: [
                { symbol: "a", meaning: "The number you start with." },
                { symbol: "b", meaning: "The number you take away." },
                { symbol: "-b", meaning: "The opposite of $b$." },
              ],
              use: "Use it to turn every subtraction into an addition, so the commutative and associative properties apply. It also explains why subtracting a negative adds.",
              example: "$5-(-3)=5+3=8$.",
            },
          ],
        },
      ],
    },
    {
      id: "distributive",
      title: "The distributive property",
      blocks: [
        {
          type: "text",
          text: "To **distribute** means to hand out. Suppose 3 friends each buy a movie ticket for 4 dollars and a popcorn for 2 dollars. You can find the total cost two ways. Either add the cost for one friend and multiply by 3, or multiply each item by 3 and add.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["", "Way 1: add inside first", "Way 2: distribute"],
              rows: [
                ["Work", "$3(4+2)=3\\cdot6$", "$3\\cdot4+3\\cdot2=12+6$"],
                ["Result", "$18$", "$18$"],
              ],
            },
            caption: "Both ways give $18$. The $3$ is multiplied by the $4$ and also by the $2$.",
          },
        },
        {
          type: "text",
          text: "Think of a rectangle with height $3$ whose width is split into a piece of $4$ and a piece of $2$. The whole area is $3\\cdot(4+2)$. The two pieces have areas $3\\cdot4$ and $3\\cdot2$. The whole equals the sum of the pieces.",
        },
        {
          type: "equation",
          name: "Distributive property",
          latex: "a(b+c)=ab+ac",
          inWords: "A number times a sum equals the number times the first part plus the number times the second part.",
          symbols: [
            { symbol: "a", meaning: "The number outside the parentheses. It gets handed out to everything inside." },
            { symbol: "b", meaning: "The first term inside the parentheses." },
            { symbol: "c", meaning: "The second term inside the parentheses." },
            { symbol: "a(b+c)", meaning: "A number next to a parenthesis means multiply: $a\\cdot(b+c)$." },
            { symbol: "ab", meaning: "A letter next to a letter means multiply: $a\\cdot b$." },
          ],
          use: "Use it to remove parentheses (to **expand**), or to run backward and pull a shared factor out (to **factor**). It works for any number of terms inside.",
          example: "$4(3+5)=4\\cdot3+4\\cdot5=12+20=32$. Check: $4\\cdot8=32$.",
        },
        {
          type: "equation",
          name: "Distributive property with subtraction",
          latex: "a(b-c)=ab-ac",
          inWords: "A number times a difference equals the number times the first part minus the number times the second part.",
          symbols: [
            { symbol: "a", meaning: "The number outside the parentheses." },
            { symbol: "b", meaning: "The first term inside." },
            { symbol: "c", meaning: "The term being subtracted." },
            { symbol: "-", meaning: "Subtract. This is the same as adding $-c$, so the first equation applies with $c$ replaced by $-c$." },
          ],
          use: "Use it when the parentheses contain a subtraction. Keep the minus sign with $c$.",
          example: "$6(10-3)=6\\cdot10-6\\cdot3=60-18=42$. Check: $6\\cdot7=42$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Distribute to **every** term inside, not just the first. $5(x+3)=5x+15$. The mistake $5x+3$ forgets to multiply the $3$. Test with $x=1$: $5(1+3)=20$, but $5(1)+3=8$.",
        },
      ],
      subsections: [
        {
          id: "negatives",
          title: "Distributing with negative numbers",
          blocks: [
            {
              type: "text",
              text: "A negative number outside the parentheses gets handed out too, and its sign goes with it. Use the sign rules: a negative times a positive is negative, and a negative times a negative is positive. So every sign inside the parentheses flips.",
            },
            {
              type: "equation",
              name: "Distributing a negative",
              latex: "-a(b+c)=-ab-ac\\qquad -(b+c)=-b-c",
              inWords: "A minus sign in front of the parentheses flips the sign of every term inside.",
              symbols: [
                { symbol: "-a", meaning: "The negative number outside the parentheses: $a$ with a minus sign." },
                { symbol: "b,\\ c", meaning: "The terms inside the parentheses." },
                { symbol: "-(b+c)", meaning: "A minus sign alone in front means multiply by $-1$, which is the case $a=1$." },
              ],
              use: "Use it when a subtraction sign sits in front of a set of parentheses. Check each sign after distributing.",
              example: "$-2(x-5)=(-2)(x)+(-2)(-5)=-2x+10$.",
            },
            {
              type: "table",
              headers: ["Problem", "Each product", "Result"],
              rows: [
                ["$3(x+4)$", "$3\\cdot x=3x$ and $3\\cdot4=12$", "$3x+12$"],
                ["$-2(x-5)$", "$-2\\cdot x=-2x$ and $(-2)(-5)=10$", "$-2x+10$"],
                ["$-(x-3)$", "$-1\\cdot x=-x$ and $(-1)(-3)=3$", "$-x+3$"],
                ["$-4(2x+1)$", "$-4\\cdot2x=-8x$ and $-4\\cdot1=-4$", "$-8x-4$"],
              ],
              caption: "Write each product on its own, with its sign, before you put the answer together.",
            },
          ],
        },
        {
          id: "like-terms",
          title: "Combining like terms",
          blocks: [
            {
              type: "text",
              text: "After distributing, you usually have several terms to tidy up. **Like terms** are terms that have the same letter part, including the same exponent. Only like terms can be combined, and you combine them by adding their coefficients. This is the distributive property run backward: $3x+2x=(3+2)x=5x$.",
            },
            {
              type: "table",
              headers: ["Like terms", "Not like terms"],
              rows: [
                ["$4x$ and $-7x$", "$4x$ and $4x^2$ (different exponent)"],
                ["$3$ and $-9$ (both plain numbers)", "$3x$ and $3$ (one has a letter)"],
                ["$x^2$ and $5x^2$", "$x$ and $y$ (different letters)"],
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "$3x+2x$ means $x+x+x$ plus $x+x$, which is five $x$'s. That is the distributive property read backward: $3x+2x=(3+2)x=5x$. This is why you add the coefficients and keep the letter part unchanged. $3x+2x^2$ has two different kinds of thing, like $3$ apples and $2$ oranges, so it cannot be merged.",
            },
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: multiply before you add",
          problem: "Evaluate $8+4\\cdot3$.",
          steps: [
            { text: "There are no grouping symbols or exponents. Multiplying is level 3 and adding is level 4, so multiply first. Rewrite the expression with the product worked out.", math: "8+4\\cdot3=8+12" },
            { text: "Now only an addition is left. Add.", math: "8+12=20" },
          ],
          answer: "$20$. Adding first would give $12\\cdot3=36$, which is wrong.",
        },
        {
          type: "example",
          title: "Easy to medium: equal rank, left to right",
          problem: "Evaluate $20-12\\div3\\cdot2+1$.",
          steps: [
            { text: "Multiplying and dividing come before adding and subtracting. Divide and multiply are equal rank, so go left to right. The division comes first: $12\\div3=4$.", math: "20-4\\cdot2+1" },
            { text: "Next multiplication, since it is the next of the equal-rank pair: $4\\cdot2=8$.", math: "20-8+1" },
            { text: "Now only subtracting and adding are left, equal rank, so go left to right. First $20-8=12$.", math: "12+1" },
            { text: "Then add.", math: "12+1=13" },
          ],
          answer: "$13$.",
        },
        {
          type: "example",
          title: "Medium: grouping, exponent and division together",
          problem: "Evaluate $3+2(5-1)^2\\div4-6$.",
          steps: [
            { text: "Grouping symbols first. Work inside the parentheses: $5-1=4$.", math: "3+2(4)^2\\div4-6" },
            { text: "Exponents next. Square the $4$: $4\\cdot4=16$.", math: "3+2\\cdot16\\div4-6" },
            { text: "Multiply and divide left to right. First $2\\cdot16=32$.", math: "3+32\\div4-6" },
            { text: "Then $32\\div4=8$.", math: "3+8-6" },
            { text: "Add and subtract left to right. First $3+8=11$.", math: "11-6" },
            { text: "Then subtract.", math: "11-6=5" },
          ],
          answer: "$5$.",
        },
        {
          type: "example",
          title: "Medium: a fraction bar and a letter",
          problem: "Evaluate $\\dfrac{18-2x}{x^2-1}$ for $x=3$.",
          steps: [
            { text: "Replace each $x$ with $3$, using parentheses so a multiplication stays clear.", math: "\\dfrac{18-2(3)}{(3)^2-1}" },
            { text: "The fraction bar groups the top and bottom separately. On top, multiply before subtracting: $2\\cdot3=6$. On the bottom, square first: $3^2=9$.", math: "\\dfrac{18-6}{9-1}" },
            { text: "Finish the subtraction on each part: $18-6=12$ and $9-1=8$.", math: "\\dfrac{12}{8}" },
            { text: "Divide last. Both numbers divide by $4$, so simplify the fraction.", math: "\\dfrac{12}{8}=\\dfrac{3}{2}" },
          ],
          answer: "$\\dfrac32$, which is $1.5$.",
        },
        {
          type: "example",
          title: "Medium to hard: a negative number and the quadratic formula's inside",
          problem: "Evaluate $b^2-4ac$ for $a=1$, $b=-3$ and $c=-4$. (This expression is part of the quadratic formula in Math 3.)",
          steps: [
            { text: "Replace each letter with its number. Put the negative numbers in parentheses.", math: "(-3)^2-4(1)(-4)" },
            { text: "Exponent first. The parentheses put the minus sign inside the square, so $(-3)(-3)=9$.", math: "9-4(1)(-4)" },
            { text: "Multiply left to right: $4\\cdot1=4$, then $4\\cdot(-4)=-16$.", math: "9-(-16)" },
            { text: "Subtracting a negative is adding the opposite.", math: "9+16=25" },
          ],
          answer: "$25$. Because $25$ is a perfect square, $\\sqrt{25}=5$ comes out clean.",
        },
        {
          type: "example",
          title: "Hard: distribute, then combine like terms",
          problem: "Expand and simplify $5-2(3x-4)+x$.",
          steps: [
            { text: "Multiplying comes before adding, so distribute the $-2$. Keep the minus sign with the $2$. $(-2)(3x)=-6x$.", math: "-2\\cdot3x=-6x" },
            { text: "The second product: $(-2)(-4)=+8$, because a negative times a negative is positive.", math: "-2\\cdot(-4)=8" },
            { text: "Write the whole expression with the parentheses gone.", math: "5-6x+8+x" },
            { text: "Combine the plain numbers: $5+8=13$.", math: "13" },
            { text: "Combine the $x$ terms. The $x$ at the end has coefficient $1$, so $-6x+1x=(-6+1)x=-5x$.", math: "-5x" },
            { text: "Write the answer with the letter term first (the commutative property lets you reorder).", math: "-5x+13" },
          ],
          answer: "$-5x+13$. Check with $x=2$: the original is $5-2(6-4)+2=5-4+2=3$, and $-5(2)+13=3$.",
        },
        {
          type: "example",
          title: "Using the property: a quick multiplication",
          problem: "Work out $7\\cdot98$ in your head.",
          steps: [
            { text: "$98$ is close to $100$. Write it as $100-2$.", math: "7(98)=7(100-2)" },
            { text: "Distribute the $7$ to both terms.", math: "7\\cdot100-7\\cdot2=700-14" },
            { text: "Subtract.", math: "700-14=686" },
          ],
          answer: "$686$.",
        },
        {
          type: "try",
          prompt: "Evaluate $7+3\\cdot2^2$.",
          hint: "Exponent first, then multiply, then add.",
          answer: "$2^2=4$, then $3\\cdot4=12$, then $7+12=19$.",
        },
        {
          type: "try",
          prompt: "Evaluate $30\\div5\\cdot2-4$.",
          hint: "Divide and multiply have equal rank. Go left to right.",
          answer: "$30\\div5=6$, then $6\\cdot2=12$, then $12-4=8$.",
        },
        {
          type: "try",
          prompt: "Expand $5(2x-3)$.",
          hint: "Multiply the $5$ by each of the two terms. Keep the minus sign.",
          answer: "$5\\cdot2x=10x$ and $5\\cdot(-3)=-15$, so the result is $10x-15$.",
        },
        {
          type: "try",
          prompt: "Expand and simplify $-3(x-4)+2x$.",
          hint: "Distribute the $-3$ first, then combine the $x$ terms.",
          answer: "$-3(x-4)=-3x+12$, so the expression is $-3x+12+2x$. Combine: $-3x+2x=-x$. The answer is $-x+12$. Check with $x=2$: $-3(-2)+4=10$ and $-2+12=10$.",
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
            ["$2+3\\cdot4=20$", "Multiplying is done before adding.", "$2+12=14$"],
            ["$10-4+2=4$", "Subtracting and adding have equal rank, so go left to right.", "$6+2=8$"],
            ["$24\\div4\\cdot2=3$", "Dividing and multiplying have equal rank, so go left to right.", "$6\\cdot2=12$"],
            ["$-3^2=9$", "The exponent applies to the $3$ only. The minus sign comes after.", "$-3^2=-9$ and $(-3)^2=9$"],
            ["$5(x+3)=5x+3$", "Every term inside the parentheses is multiplied.", "$5x+15$"],
            ["$-2(x-5)=-2x-10$", "A negative times a negative is positive.", "$-2x+10$"],
            ["$\\sqrt{9+16}=3+4$", "The root sign groups the whole sum.", "$\\sqrt{25}=5$"],
            ["$(a+b)^2=a^2+b^2$", "The exponent does not distribute over a sum. $(a+b)^2$ means $(a+b)(a+b)$.", "For $a=1,b=2$: $(1+2)^2=9$, not $5$."],
            ["$7-3=3-7$", "Subtraction is not commutative.", "$7-3=4$ and $3-7=-4$"],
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
            "**Solving equations (next in the foundations):** you distribute, combine like terms, and use the inverse properties to isolate $x$, as in $3(x-2)=12$.",
            "**Quadratic formula:** $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$ has a fraction bar and a root sign, both grouping symbols. Work the whole top and the whole bottom separately, and the inside of the root first.",
            "**Compound interest (Unit 3):** $A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}$ needs the order of operations in a fixed sequence. For $P=1000$, $r=0.05$, $n=4$, $t=2$: first $\\dfrac{0.05}{4}=0.0125$, then $1+0.0125=1.0125$, then the exponent $4\\cdot2=8$, then the power $1.0125^8\\approx1.1045$, and last the multiplication, so $A\\approx1104.49$.",
            "**Function notation and transformations:** $f(x)=2(x-3)^2+1$ asks you to find $x-3$ first, then square, then multiply, then add. Graphing transformations means undoing this same order.",
            "**Polynomials and factoring:** expanding $(x+2)(x+3)$ is the distributive property used twice, and factoring is the distributive property run backward.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Order of operations", "Grouping, then exponents and roots, then multiply and divide (left to right), then add and subtract (left to right)", "$2+3\\cdot4=14$"],
      ["Equal rank", "Multiply and divide share a level. Add and subtract share a level. Go left to right.", "$10-4+2=8$"],
      ["Grouping symbols", "Parentheses, fraction bars, root signs and absolute value bars group what they cover. Work inside first.", "$\\sqrt{9+16}=5$"],
      ["Exponent and minus sign", "The exponent applies to what touches it. $-3^2=-9$ but $(-3)^2=9$.", "$-3^2=-9$"],
      ["Commutative", "Order does not matter for adding or multiplying: $a+b=b+a$, $ab=ba$. Not for subtracting or dividing.", "$3+5=5+3$"],
      ["Associative", "Grouping does not matter for adding or multiplying: $(a+b)+c=a+(b+c)$.", "$(2+3)+4=2+(3+4)=9$"],
      ["Identity and inverse", "$a+0=a$, $a\\cdot1=a$, $a+(-a)=0$, $a\\cdot\\dfrac1a=1$ ($a\\neq0$)", "$7+(-7)=0$"],
      ["Distributive property", "$a(b+c)=ab+ac$ and $a(b-c)=ab-ac$. Multiply every term inside.", "$4(3+5)=12+20=32$"],
      ["Negative outside", "A negative outside flips the sign of every term inside.", "$-2(x-5)=-2x+10$"],
      ["Like terms", "Same letter part: add the coefficients and keep the letter part.", "$3x+2x=5x$"],
    ],
    caption: "Every rule here holds for all numbers. The only restriction is $a\\neq0$ when you use the reciprocal $\\dfrac1a$.",
  },
  practice: ["f.distribute-combine.distribute", "f.distribute-combine.combine-like-terms", "f.distribute-combine.negatives"],
};
