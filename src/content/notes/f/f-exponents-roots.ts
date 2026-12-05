import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-exponents-roots",
  unitId: "f",
  title: "Exponents and Roots",
  subtitle: "A short way to write repeated multiplication, and the way to undo it.",
  bigIdea:
    "An **exponent** tells you how many times to multiply a number by itself, and a **root** undoes that. A few exponent rules let you combine and simplify powers without writing out every multiplication. You need them in Math 3 for growth and interest problems, for equations with roots in them, and for the quadratic formula.",
  before: [],
  videos: [
    {
      youtubeId: "kAOuvdxv7Wg",
      title: "Exponent Rules - Formulas and Equations",
      seconds: 184,
      why: "A short video on the exponent rules. It lines up with the section \"The exponent rules, one at a time\". Going by the title, it is a quick list of the formulas, so use these notes first for the reasons behind them.",
    },
    {
      youtubeId: "IWzPle0KDPo",
      title: "Square Roots and Cube Roots",
      seconds: 411,
      why: "A video on square roots and cube roots. It goes with the section \"Roots: undoing a power\".",
    },
    {
      youtubeId: "U7AXF75rC00",
      title: "Simplifying Radicals",
      seconds: 1078,
      why: "A video on simplifying radicals. It goes with the section on simplifying and rationalizing radicals; it does not cover the exponent rules.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What exponents are and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose you fold a sheet of paper in half, then in half again, and keep going. Each fold doubles the number of layers. After 5 folds you have $2\\cdot2\\cdot2\\cdot2\\cdot2$ layers. Writing a long string of the same multiplication is slow, so math uses a short form.",
        },
        {
          type: "list",
          items: [
            "An **exponent** is a short way to write **repeated multiplication**.",
            "Things that grow or shrink by the same factor again and again, such as money earning interest or a population doubling, are written with exponents.",
            "A **root** goes the other way. It asks: what number, multiplied by itself, gives this?",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will see exponents in $A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}$ (compound interest) and in functions like $f(x)=2^x$. You will see roots in the quadratic formula and in radical equations. This page builds the tools for all of them.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Base",
          meaning: "The number that gets multiplied by itself.",
          example: "In $2^5$ the base is $2$.",
        },
        {
          type: "term",
          term: "Exponent",
          meaning: "The small raised number. It tells you how many copies of the base to multiply together.",
          example: "In $2^5$ the exponent is $5$, so you multiply five 2s.",
        },
        {
          type: "term",
          term: "Power",
          meaning: "The whole expression, or its value. You say \"2 to the 5th power\".",
          example: "$2^5=2\\cdot2\\cdot2\\cdot2\\cdot2=32$, so 32 is the 5th power of 2.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number. Later on this page, letters are used so a rule can work for every number at once.",
          example: "In $x^2$, the letter $x$ is the base. If $x=5$, then $x^2=25$.",
        },
        {
          type: "term",
          term: "Square and cube",
          meaning: "A number to the power 2 is **squared**. A number to the power 3 is **cubed**. The names come from the area of a square and the volume of a cube.",
          example: "$4^2=4\\cdot4=16$ and $4^3=4\\cdot4\\cdot4=64$.",
        },
        {
          type: "equation",
          name: "Meaning of an exponent",
          latex: "a^n = \\underbrace{a\\cdot a\\cdot a\\cdots a}_{n\\text{ copies of }a}",
          inWords: "a to the n means multiply n copies of a together.",
          symbols: [
            { symbol: "a", meaning: "The base. It can be any number." },
            { symbol: "n", meaning: "The exponent. For now it is a counting number $1,2,3,\\dots$ that says how many copies." },
            { symbol: "\\cdot", meaning: "A dot between numbers means multiply." },
            { symbol: "\\cdots", meaning: "Three dots mean \"keep going in the same pattern\"." },
          ],
          use: "Use it to expand a power into a product, or to compute a small power by hand.",
          example: "$3^4=3\\cdot3\\cdot3\\cdot3$. Do it in steps: $3\\cdot3=9$, then $9\\cdot3=27$, then $27\\cdot3=81$. So $3^4=81$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$2^5$ does **not** mean $2\\cdot5$. It means $2\\cdot2\\cdot2\\cdot2\\cdot2=32$. Multiplying the base by the exponent gives $10$, which is wrong.",
        },
      ],
      subsections: [
        {
          id: "picture-powers",
          title: "Picture: how fast powers grow",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Power", "Written out", "Value"],
                  rows: [
                    ["$2^1$", "$2$", "$2$"],
                    ["$2^2$", "$2\\cdot2$", "$4$"],
                    ["$2^3$", "$2\\cdot2\\cdot2$", "$8$"],
                    ["$2^4$", "$2\\cdot2\\cdot2\\cdot2$", "$16$"],
                    ["$2^5$", "$2\\cdot2\\cdot2\\cdot2\\cdot2$", "$32$"],
                  ],
                },
                caption: "Each step down the table multiplies the value by 2 once more. The values double every row.",
              },
            },
            {
              type: "text",
              text: "Notice the pattern. Going up one row in the exponent multiplies the value by the base. Going **down** one row divides by the base. Keep this in mind. It explains the zero and negative exponent rules later.",
            },
          ],
        },
        {
          id: "negative-bases",
          title: "Negative bases and parentheses",
          blocks: [
            {
              type: "text",
              text: "An exponent only applies to what is directly next to it. Parentheses decide what that is.",
            },
            {
              type: "table",
              headers: ["Written", "What it means", "Value"],
              rows: [
                ["$(-2)^2$", "multiply $-2$ by itself: $(-2)(-2)$", "$4$"],
                ["$-2^2$", "square 2 first, then take the opposite: $-(2\\cdot2)$", "$-4$"],
                ["$(-2)^3$", "$(-2)(-2)(-2)$", "$-8$"],
                ["$(-2)^4$", "$(-2)(-2)(-2)(-2)$", "$16$"],
              ],
              caption: "A negative number to an even power is positive. To an odd power it is negative, because each pair of negatives multiplies to a positive.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      title: "The exponent rules, one at a time",
      blocks: [
        {
          type: "text",
          text: "Each rule below comes from the meaning of an exponent: count the copies. The product and quotient rules need the **same base**. The rules for the zero and negative exponents come last.",
        },
      ],
      subsections: [
        {
          id: "product-rule",
          title: "Multiplying powers with the same base",
          blocks: [
            {
              type: "text",
              text: "Write $2^3\\cdot2^4$ out. You have $(2\\cdot2\\cdot2)\\cdot(2\\cdot2\\cdot2\\cdot2)$. That is seven 2s in a row, so it is $2^7$. The exponents $3$ and $4$ were **added**.",
            },
            {
              type: "equation",
              name: "Product rule for exponents",
              latex: "a^m\\cdot a^n = a^{m+n}",
              inWords: "When you multiply two powers that have the same base, keep the base and add the exponents.",
              symbols: [
                { symbol: "a", meaning: "The shared base. It must be the same in both powers." },
                { symbol: "m", meaning: "The exponent of the first power." },
                { symbol: "n", meaning: "The exponent of the second power." },
                { symbol: "m+n", meaning: "The new exponent: the total number of copies of the base." },
              ],
              use: "Use it when two powers with the same base are multiplied. It does not work if the bases differ, as in $2^3\\cdot3^4$.",
              example: "$2^3\\cdot2^4=2^{3+4}=2^7=128$. Check: $8\\cdot16=128$.",
            },
          ],
        },
        {
          id: "quotient-rule",
          title: "Dividing powers with the same base",
          blocks: [
            {
              type: "text",
              text: "Write $\\dfrac{3^5}{3^2}$ out as $\\dfrac{3\\cdot3\\cdot3\\cdot3\\cdot3}{3\\cdot3}$. Two 3s on top cancel two 3s on the bottom, because a number divided by itself is 1. Three 3s are left, so the answer is $3^3$. The exponents were **subtracted**: $5-2=3$. If the bottom exponent is bigger, the answer is negative, as in $\\dfrac{3^2}{3^5}=3^{2-5}=3^{-3}$. Negative exponents are explained a little further down.",
            },
            {
              type: "equation",
              name: "Quotient rule for exponents",
              latex: "\\dfrac{a^m}{a^n} = a^{m-n}\\quad (a\\neq 0)",
              inWords: "When you divide two powers that have the same base, keep the base and subtract the bottom exponent from the top exponent.",
              symbols: [
                { symbol: "a", meaning: "The shared base." },
                { symbol: "\\neq", meaning: "\"Is not equal to\". The base cannot be 0, because you cannot divide by 0." },
                { symbol: "m", meaning: "The exponent on top (the numerator)." },
                { symbol: "n", meaning: "The exponent on the bottom (the denominator)." },
                { symbol: "m-n", meaning: "The new exponent: top minus bottom." },
              ],
              use: "Use it when you divide powers with the same base. Always subtract in the order top minus bottom.",
              example: "$\\dfrac{3^5}{3^2}=3^{5-2}=3^3=27$. Check: $243\\div9=27$.",
            },
          ],
        },
        {
          id: "power-of-power",
          title: "A power raised to a power",
          blocks: [
            {
              type: "text",
              text: "Write $(2^3)^2$ out. The outside exponent 2 says to use $2^3$ twice: $2^3\\cdot2^3$. By the product rule that is $2^{3+3}=2^6$. Adding 3 two times is the same as $3\\cdot2$, so the exponents were **multiplied**.",
            },
            {
              type: "equation",
              name: "Power of a power rule",
              latex: "(a^m)^n = a^{m\\cdot n}",
              inWords: "When you raise a power to another power, keep the base and multiply the exponents.",
              symbols: [
                { symbol: "a", meaning: "The base." },
                { symbol: "m", meaning: "The inside exponent." },
                { symbol: "n", meaning: "The outside exponent." },
                { symbol: "m\\cdot n", meaning: "The new exponent: the two exponents multiplied." },
              ],
              use: "Use it when parentheses hold a power and another exponent sits outside them.",
              example: "$(2^3)^2=2^{3\\cdot2}=2^6=64$. Check: $2^3=8$ and $8^2=64$.",
            },
          ],
        },
        {
          id: "power-of-product",
          title: "A product or a fraction raised to a power",
          blocks: [
            {
              type: "text",
              text: "The outside exponent applies to **every factor** inside the parentheses. For example $(2\\cdot3)^2=(2\\cdot3)(2\\cdot3)=2\\cdot2\\cdot3\\cdot3=2^2\\cdot3^2$. A fraction works the same way.",
            },
            {
              type: "equation",
              name: "Power of a product rule",
              latex: "(ab)^n = a^n\\,b^n",
              inWords: "When a product is raised to a power, raise each factor to that power.",
              symbols: [
                { symbol: "a", meaning: "The first factor." },
                { symbol: "b", meaning: "The second factor. Writing $ab$ side by side means $a$ times $b$." },
                { symbol: "n", meaning: "The exponent outside the parentheses." },
              ],
              use: "Use it to spread an exponent over a product. It is only for multiplication, not addition. $(a+b)^n$ is not $a^n+b^n$.",
              example: "$(2\\cdot3)^2=2^2\\cdot3^2=4\\cdot9=36$. Check: $6^2=36$.",
            },
            {
              type: "equation",
              name: "Power of a quotient rule",
              latex: "\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}\\quad (b\\neq 0)",
              inWords: "When a fraction is raised to a power, raise the top and the bottom to that power.",
              symbols: [
                { symbol: "a", meaning: "The numerator (top)." },
                { symbol: "b", meaning: "The denominator (bottom). It cannot be 0." },
                { symbol: "n", meaning: "The exponent outside the parentheses." },
              ],
              use: "Use it to spread an exponent over a fraction.",
              example: "$\\left(\\dfrac{2}{3}\\right)^3=\\dfrac{2^3}{3^3}=\\dfrac{8}{27}$.",
            },
          ],
        },
        {
          id: "zero-exponent",
          title: "The zero exponent",
          blocks: [
            {
              type: "text",
              text: "Look back at the powers-of-2 table. Each row up multiplies by 2, so each row **down** divides by 2: $2^3=8$, $2^2=4$, $2^1=2$. The next row down is $2\\div2=1$, which is $2^0$. Another way to see it: $\\dfrac{5^3}{5^3}=1$ because any non-zero number divided by itself is 1, and the quotient rule gives $5^{3-3}=5^0$. Both views agree that $5^0=1$.",
            },
            {
              type: "equation",
              name: "Zero exponent rule",
              latex: "a^0 = 1\\quad (a\\neq 0)",
              inWords: "Any number except 0, raised to the power 0, equals 1.",
              symbols: [
                { symbol: "a", meaning: "The base. It can be any number except 0. Mathematicians leave $0^0$ without a value." },
                { symbol: "0", meaning: "The exponent. It means the table pattern has gone down to the row where you have divided the base out of itself, which leaves 1." },
              ],
              use: "Use it to replace any non-zero base to the 0 with 1, as in $(5x)^0=1$ when $x$ is not 0.",
              example: "$7^0=1$ and $(-4)^0=1$.",
            },
          ],
        },
        {
          id: "negative-exponent",
          title: "Negative exponents",
          blocks: [
            {
              type: "text",
              text: "Keep going down the powers-of-2 table. After $2^0=1$ comes $1\\div2=\\dfrac12$, which is $2^{-1}$. Then $\\dfrac12\\div2=\\dfrac14$, which is $2^{-2}$. A negative exponent does **not** make the answer negative. It means \"flip to the other side of the fraction bar\".",
            },
            {
              type: "equation",
              name: "Negative exponent rule",
              latex: "a^{-n} = \\dfrac{1}{a^n}\\quad (a\\neq 0)",
              inWords: "A power with a negative exponent equals 1 divided by the same power with a positive exponent.",
              symbols: [
                { symbol: "a", meaning: "The base. It cannot be 0, because that would put 0 in a denominator." },
                { symbol: "-n", meaning: "The negative exponent. The minus sign means \"take the reciprocal\", not \"make negative\"." },
                { symbol: "\\dfrac{1}{a^n}", meaning: "One over $a$ to the positive power $n$. The **reciprocal** of a number is 1 divided by it." },
              ],
              use: "Use it to rewrite an answer so that every exponent is positive, which is the usual final form.",
              example: "$2^{-3}=\\dfrac{1}{2^3}=\\dfrac{1}{8}$.",
            },
            {
              type: "equation",
              name: "Negative exponent on a fraction",
              latex: "\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^{n}\\quad (a\\neq 0,\\ b\\neq 0)",
              inWords: "A fraction with a negative exponent equals the flipped fraction with a positive exponent.",
              symbols: [
                { symbol: "a", meaning: "The numerator. It cannot be 0 here." },
                { symbol: "b", meaning: "The denominator. It cannot be 0." },
                { symbol: "n", meaning: "A counting number." },
              ],
              use: "Use it to flip a fraction and drop the minus sign from its exponent.",
              example: "$\\left(\\dfrac{2}{3}\\right)^{-2}=\\left(\\dfrac{3}{2}\\right)^2=\\dfrac{9}{4}$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "The rules are not random. Every rule is the same idea (count the copies of the base) plus one agreement: the pattern \"go down a row, divide by the base\" must keep working. That agreement is what forces $a^0=1$ and $a^{-n}=\\dfrac{1}{a^n}$.",
            },
          ],
        },
        {
          id: "rules-table",
          title: "All the rules side by side",
          blocks: [
            {
              type: "table",
              headers: ["Rule", "Pattern", "Example"],
              rows: [
                ["Product", "$a^m\\cdot a^n=a^{m+n}$", "$x^2\\cdot x^5=x^7$"],
                ["Quotient", "$\\dfrac{a^m}{a^n}=a^{m-n}$", "$\\dfrac{x^6}{x^2}=x^4$"],
                ["Power of a power", "$(a^m)^n=a^{mn}$", "$(x^3)^4=x^{12}$"],
                ["Power of a product", "$(ab)^n=a^nb^n$", "$(2x)^3=8x^3$"],
                ["Power of a quotient", "$\\left(\\dfrac ab\\right)^n=\\dfrac{a^n}{b^n}$", "$\\left(\\dfrac{x}{3}\\right)^2=\\dfrac{x^2}{9}$"],
                ["Zero exponent", "$a^0=1$", "$(5x)^0=1$"],
                ["Negative exponent", "$a^{-n}=\\dfrac1{a^n}$", "$x^{-2}=\\dfrac{1}{x^2}$"],
              ],
              caption: "Letters like $x$ stand for any non-zero number. A letter standing for a number is called a **variable**.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Adding exponents is only for **multiplying** the same base. $x^2+x^3$ cannot be combined into $x^5$. And $2^3\\cdot3^2$ cannot be written as one power, because the bases differ. The most common error is mixing up \"add\" (product rule) and \"multiply\" (power of a power): $(x^3)^4=x^{12}$, not $x^7$.",
            },
          ],
        },
      ],
    },
    {
      id: "roots",
      title: "Roots: undoing a power",
      blocks: [
        {
          type: "text",
          text: "Squaring turns 5 into 25. A **square root** goes backward: it takes 25 and gives back 5. Each operation undoes the other, as subtracting undoes adding.",
        },
        {
          type: "term",
          term: "Square root",
          meaning: "A square root of a number is a number that, multiplied by itself, gives the first number. It is written with the radical sign $\\sqrt{\\ \\ }$.",
          example: "$\\sqrt{25}=5$ because $5\\cdot5=25$.",
        },
        {
          type: "term",
          term: "Cube root",
          meaning: "A cube root of a number is a number that, used as a factor three times, gives the first number. It is written $\\sqrt[3]{\\ \\ }$.",
          example: "$\\sqrt[3]{27}=3$ because $3\\cdot3\\cdot3=27$.",
        },
        {
          type: "term",
          term: "Radical, index and radicand",
          meaning: "A **radical** is a root expression. The little number in the crook of the sign is the **index** (2 for a square root, and it is left off). The number or expression underneath is the **radicand**.",
          example: "In $\\sqrt[3]{27}$ the index is 3 and the radicand is 27.",
        },
        {
          type: "term",
          term: "Perfect square",
          meaning: "A number you get by multiplying a whole number (0, 1, 2, 3, ...) by itself. Knowing them makes roots quick.",
          example: "$1,4,9,16,25,36,49,64,81,100,121,144$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 5],
              y: [-1, 5],
              curves: [
                { kind: "fn", expr: "x^2", domain: [0, 2.2], tone: "accent", label: "x^2" },
                { kind: "fn", expr: "sqrt(x)", domain: [0, 5], tone: "success", label: "sqrt(x)" },
                { kind: "fn", expr: "x", domain: [0, 5], tone: "muted", dashed: true },
              ],
              points: [
                { x: 2, y: 4, label: "(2, 4)", tone: "accent" },
                { x: 4, y: 2, label: "(4, 2)", tone: "success" },
              ],
              xLabel: "x",
              yLabel: "y",
            },
            caption: "Squaring sends 2 to 4. The square root sends 4 back to 2. The two curves mirror each other across the dashed line $y=x$, which is what \"undoing\" looks like.",
          },
        },
      ],
      subsections: [
        {
          id: "principal-root",
          title: "Which root? The principal root",
          blocks: [
            {
              type: "text",
              text: "Both $5\\cdot5=25$ and $(-5)(-5)=25$. So 25 has two numbers that square to it. The radical sign $\\sqrt{\\ \\ }$ is defined to give only the **positive** one.",
            },
            {
              type: "term",
              term: "Principal root",
              meaning: "The single answer the radical sign gives for a square root. It is the non-negative one.",
              example: "$\\sqrt{25}=5$, never $-5$. To mean the negative root, write $-\\sqrt{25}=-5$. To mean both, write $\\pm\\sqrt{25}=\\pm5$.",
            },
            {
              type: "text",
              text: "The sign $\\pm$ is read \"plus or minus\". It is a short way to list both answers. You use it when you **solve** an equation such as $x^2=25$, because both $5$ and $-5$ make that equation true: $x=\\pm5$.",
            },
            {
              type: "equation",
              name: "Square root of a square",
              latex: "\\sqrt{x^2} = |x|",
              inWords: "The square root of x squared is the absolute value of x.",
              symbols: [
                { symbol: "x", meaning: "Any real number, positive, negative or zero." },
                { symbol: "x^2", meaning: "x squared. It is never negative." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "The principal (non-negative) square root." },
                { symbol: "|x|", meaning: "Absolute value: how far $x$ is from 0, which is $x$ if $x\\ge0$ and $-x$ if $x<0$. It is never negative." },
              ],
              use: "Use it when the number under the root could be negative. If you know $x\\ge0$, then $\\sqrt{x^2}=x$.",
              example: "For $x=-3$: $\\sqrt{(-3)^2}=\\sqrt{9}=3$, and $|-3|=3$. The answer is not $-3$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "The square root of a **negative** number, such as $\\sqrt{-9}$, is not a real number, because no number on the ordinary number line (a **real number**) gives a negative answer when squared. In Math 3 you meet a new number $i$ for exactly this case.",
            },
          ],
        },
        {
          id: "roots-table",
          title: "Powers and roots together",
          blocks: [
            {
              type: "table",
              headers: ["Power", "Root that undoes it", "Check"],
              rows: [
                ["$6^2=36$", "$\\sqrt{36}=6$", "$6\\cdot6=36$"],
                ["$12^2=144$", "$\\sqrt{144}=12$", "$12\\cdot12=144$"],
                ["$2^3=8$", "$\\sqrt[3]{8}=2$", "$2\\cdot2\\cdot2=8$"],
                ["$(-2)^3=-8$", "$\\sqrt[3]{-8}=-2$", "$(-2)(-2)(-2)=-8$"],
                ["$3^4=81$", "$\\sqrt[4]{81}=3$", "$3\\cdot3\\cdot3\\cdot3=81$"],
              ],
              caption: "A cube root (odd index) of a negative number is allowed and is negative. A square root (even index) of a negative number is not a real number.",
            },
          ],
        },
      ],
    },
    {
      id: "simplifying-radicals",
      title: "Simplifying and rationalizing radicals",
      blocks: [
        {
          type: "text",
          text: "Most numbers are not perfect squares. $\\sqrt{50}$ is about $7.0711$, a decimal that never ends. To keep the answer **exact**, you leave it as a radical but write it in its simplest form: pull out any perfect square that divides the number evenly. (A **factor** of a number is a number that divides it evenly, such as 5 and 10 for 50.)",
        },
      ],
      subsections: [
        {
          id: "radical-rules",
          title: "Two rules for radicals",
          blocks: [
            {
              type: "equation",
              name: "Product rule for square roots",
              latex: "\\sqrt{a\\cdot b}=\\sqrt{a}\\cdot\\sqrt{b}\\quad (a\\ge0,\\ b\\ge0)",
              inWords: "The square root of a product equals the product of the square roots.",
              symbols: [
                { symbol: "a", meaning: "The first factor under the root. It must be 0 or positive." },
                { symbol: "b", meaning: "The second factor under the root. It must be 0 or positive." },
                { symbol: "\\ge", meaning: "\"Is greater than or equal to\"." },
                { symbol: "\\sqrt{a}\\cdot\\sqrt{b}", meaning: "The two square roots multiplied." },
              ],
              use: "Read it left to right to split a root into a perfect square times something else. Read it right to left to multiply radicals. It does not work for addition: $\\sqrt{9+16}\\neq\\sqrt9+\\sqrt{16}$.",
              example: "$\\sqrt{4\\cdot9}=\\sqrt{36}=6$ and $\\sqrt4\\cdot\\sqrt9=2\\cdot3=6$. Both give 6.",
            },
            {
              type: "equation",
              name: "Quotient rule for square roots",
              latex: "\\sqrt{\\dfrac{a}{b}}=\\dfrac{\\sqrt{a}}{\\sqrt{b}}\\quad (a\\ge0,\\ b>0)",
              inWords: "The square root of a fraction equals the square root of the top over the square root of the bottom.",
              symbols: [
                { symbol: "a", meaning: "The numerator. It must be 0 or positive." },
                { symbol: "b", meaning: "The denominator. It must be positive, since it cannot be 0." },
                { symbol: ">", meaning: "\"Is greater than\"." },
              ],
              use: "Use it to split a root of a fraction into two roots, or to combine two roots into one.",
              example: "$\\sqrt{\\dfrac{9}{16}}=\\dfrac{\\sqrt9}{\\sqrt{16}}=\\dfrac34$.",
            },
          ],
        },
        {
          id: "simplify-method",
          title: "Method: simplify a square root",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "List the perfect squares: $4,9,16,25,36,\\dots$",
                "Find the **largest** perfect square that divides the radicand evenly.",
                "Write the radicand as that perfect square times the leftover number.",
                "Use the product rule to split it into two roots.",
                "Take the square root of the perfect square. Leave the other root.",
              ],
            },
            {
              type: "example",
              title: "Simplify $\\sqrt{50}$",
              problem: "Write $\\sqrt{50}$ in simplest radical form.",
              steps: [
                { text: "List perfect squares up to 50: 4, 9, 16, 25, 36, 49. Check which divide 50 evenly. 25 does, since $50\\div25=2$. It is the largest one.", math: "50=25\\cdot2" },
                { text: "Replace 50 inside the root with $25\\cdot2$.", math: "\\sqrt{50}=\\sqrt{25\\cdot2}" },
                { text: "Split the root with the product rule, so the perfect square stands alone.", math: "\\sqrt{25\\cdot2}=\\sqrt{25}\\cdot\\sqrt{2}" },
                { text: "Take the square root of 25, which is 5. The $\\sqrt2$ cannot be simplified further.", math: "5\\sqrt{2}" },
              ],
              answer: "$\\sqrt{50}=5\\sqrt{2}$. Check: $5\\sqrt2$ is about $5\\cdot1.4142=7.071$, and $\\sqrt{50}$ is about $7.071$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "If you pick a perfect square that is not the largest, you can still finish. For $\\sqrt{72}$, using $4$ gives $2\\sqrt{18}$. Then $18=9\\cdot2$ gives $2\\cdot3\\sqrt2=6\\sqrt2$. Using $36$ from the start does it in one go.",
            },
          ],
        },
        {
          id: "multiply-radicals",
          title: "Multiplying radicals",
          blocks: [
            {
              type: "text",
              text: "Multiply the numbers outside the radicals together, then multiply the radicands together, and simplify at the end. For example $2\\sqrt3\\cdot4\\sqrt6$. Here $2$ and $4$ are the numbers outside, and they are called **coefficients**.",
            },
            {
              type: "example",
              title: "Multiply $2\\sqrt{3}\\cdot4\\sqrt{6}$",
              problem: "Multiply and simplify $2\\sqrt{3}\\cdot4\\sqrt{6}$.",
              steps: [
                { text: "Multiply the coefficients (the numbers outside): $2\\cdot4=8$.", math: "2\\cdot4=8" },
                { text: "Multiply the radicands with the product rule read right to left: $\\sqrt3\\cdot\\sqrt6=\\sqrt{18}$.", math: "8\\sqrt{18}" },
                { text: "Simplify $\\sqrt{18}$. The largest perfect square dividing 18 is 9, since $18=9\\cdot2$.", math: "\\sqrt{18}=\\sqrt9\\cdot\\sqrt2=3\\sqrt2" },
                { text: "Multiply the 8 in front by the 3 that came out.", math: "8\\cdot3\\sqrt2=24\\sqrt2" },
              ],
              answer: "$24\\sqrt{2}$. Check with decimals: $2\\sqrt3\\approx3.4641$, $4\\sqrt6\\approx9.7980$, product $\\approx33.941$, and $24\\sqrt2\\approx33.941$.",
            },
          ],
        },
        {
          id: "rationalize",
          title: "Rationalizing a denominator",
          blocks: [
            {
              type: "text",
              text: "A fraction with a radical in the bottom, such as $\\dfrac{3}{\\sqrt5}$, is not in final form. To **rationalize** the denominator means to rewrite the fraction so the bottom has no radical. The tool is multiplying by $1$ in a clever form: $\\dfrac{\\sqrt5}{\\sqrt5}=1$, which does not change the value.",
            },
            {
              type: "equation",
              name: "Rationalizing a single square root",
              latex: "\\dfrac{a}{\\sqrt{b}}=\\dfrac{a}{\\sqrt{b}}\\cdot\\dfrac{\\sqrt{b}}{\\sqrt{b}}=\\dfrac{a\\sqrt{b}}{b}\\quad (b>0)",
              inWords: "To remove a square root from the bottom, multiply the top and the bottom by that same square root.",
              symbols: [
                { symbol: "a", meaning: "The numerator, any number." },
                { symbol: "b", meaning: "The number under the root in the denominator. It must be positive." },
                { symbol: "\\dfrac{\\sqrt{b}}{\\sqrt{b}}", meaning: "A fraction equal to 1, so multiplying by it keeps the value the same." },
                { symbol: "\\sqrt{b}\\cdot\\sqrt{b}=b", meaning: "A square root times itself gives back the number under it. This is why the bottom becomes $b$." },
              ],
              use: "Use it whenever a single square root sits in a denominator. A bottom like $3+\\sqrt5$ needs a different trick, the conjugate, which you meet in Math 3.",
              example: "$\\dfrac{3}{\\sqrt5}=\\dfrac{3\\cdot\\sqrt5}{\\sqrt5\\cdot\\sqrt5}=\\dfrac{3\\sqrt5}{5}$.",
            },
            {
              type: "example",
              title: "Rationalize $\\dfrac{6}{\\sqrt{12}}$",
              problem: "Write $\\dfrac{6}{\\sqrt{12}}$ with no radical in the denominator, fully simplified.",
              steps: [
                { text: "Simplify the root first so the numbers stay small. $12=4\\cdot3$ and $\\sqrt4=2$.", math: "\\sqrt{12}=2\\sqrt3" },
                { text: "Replace the root in the bottom.", math: "\\dfrac{6}{2\\sqrt3}" },
                { text: "Cancel the common factor 2 from the top and bottom, since $6\\div2=3$.", math: "\\dfrac{3}{\\sqrt3}" },
                { text: "Multiply top and bottom by $\\sqrt3$ to remove the root from the bottom.", math: "\\dfrac{3\\cdot\\sqrt3}{\\sqrt3\\cdot\\sqrt3}=\\dfrac{3\\sqrt3}{3}" },
                { text: "Cancel the 3 on top with the 3 on the bottom.", math: "\\sqrt3" },
              ],
              answer: "$\\sqrt{3}$. Check: $6\\div\\sqrt{12}\\approx6\\div3.4641=1.7321$, and $\\sqrt3\\approx1.7321$.",
            },
          ],
        },
      ],
    },
    {
      id: "rational-exponents",
      title: "Rational exponents: roots as exponents",
      blocks: [
        {
          type: "text",
          text: "So far exponents were whole numbers. Fractions can be exponents too. A **rational number** is a number that can be written as a fraction of two whole numbers. A **rational exponent** is an exponent that is such a fraction. Square roots and cube roots can be written this way.",
        },
        {
          type: "text",
          text: "Why $\\tfrac12$? Take the power of a power rule, $(a^m)^n=a^{mn}$, and try $m=\\tfrac12$ and $n=2$. Then $\\left(a^{1/2}\\right)^2=a^{1}=a$. So $a^{1/2}$ is a number that gives $a$ when squared. That is exactly what $\\sqrt{a}$ is. The same idea works for any index.",
        },
      ],
      subsections: [
        {
          id: "unit-fraction",
          title: "Exponent 1 over n",
          blocks: [
            {
              type: "equation",
              name: "Unit-fraction exponent",
              latex: "a^{1/n}=\\sqrt[n]{a}",
              inWords: "A number to the power one over n is the nth root of that number.",
              symbols: [
                { symbol: "a", meaning: "The base, which becomes the radicand. If $n$ is even, $a$ must be $0$ or positive." },
                { symbol: "n", meaning: "A counting number 2 or greater: the denominator of the exponent becomes the index of the root." },
                { symbol: "\\sqrt[n]{a}", meaning: "The nth root of $a$. For $n=2$ it is the square root, and the 2 is not written." },
              ],
              use: "Use it to change between exponent form and radical form, whichever is easier to work with.",
              example: "$16^{1/2}=\\sqrt{16}=4$ and $27^{1/3}=\\sqrt[3]{27}=3$.",
            },
          ],
        },
        {
          id: "general-fraction",
          title: "Exponent m over n",
          blocks: [
            {
              type: "equation",
              name: "Rational exponent rule",
              latex: "a^{m/n}=\\left(\\sqrt[n]{a}\\right)^{m}=\\sqrt[n]{a^{m}}",
              inWords: "A number to the power m over n means: take the nth root, then raise the result to the m power. You may also raise to the m power first and then take the nth root.",
              symbols: [
                { symbol: "a", meaning: "The base. If $n$ is even, $a$ must be $0$ or positive." },
                { symbol: "m", meaning: "The numerator of the exponent. It is the power." },
                { symbol: "n", meaning: "The denominator of the exponent. It is the index of the root." },
                { symbol: "\\left(\\sqrt[n]{a}\\right)^m", meaning: "The nth root first, then the power. This order keeps the numbers small, so it is usually the easier one." },
              ],
              use: "Use it to evaluate numbers like $8^{2/3}$ by hand, and to rewrite radicals as powers so you can use the exponent rules. Remember: **bottom = root, top = power**.",
              example: "$8^{2/3}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4$.",
            },
            {
              type: "example",
              title: "Evaluate $32^{3/5}$ and $9^{-1/2}$",
              problem: "Find the value of $32^{3/5}$ and of $9^{-1/2}$.",
              steps: [
                { text: "For $32^{3/5}$, the bottom number 5 is the root and the top number 3 is the power. Take the 5th root of 32 first: $2\\cdot2\\cdot2\\cdot2\\cdot2=32$, so it is 2.", math: "\\sqrt[5]{32}=2" },
                { text: "Raise that result to the power 3.", math: "2^3=8" },
                { text: "For $9^{-1/2}$, the negative sign means take the reciprocal. Write it as 1 over the positive-exponent version.", math: "9^{-1/2}=\\dfrac{1}{9^{1/2}}" },
                { text: "Now $9^{1/2}=\\sqrt9=3$.", math: "\\dfrac{1}{3}" },
              ],
              answer: "$32^{3/5}=8$ and $9^{-1/2}=\\dfrac13$.",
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
          title: "Easy: combine powers of the same base",
          problem: "Simplify $x^5\\cdot x^3$ and then $\\dfrac{x^7}{x^2}$.",
          steps: [
            { text: "Both factors in the first part have base $x$ and are multiplied, so use the product rule and add the exponents: $5+3=8$.", math: "x^5\\cdot x^3=x^{5+3}=x^8" },
            { text: "The second part divides the same base, so use the quotient rule and subtract the bottom exponent from the top: $7-2=5$.", math: "\\dfrac{x^7}{x^2}=x^{7-2}=x^5" },
          ],
          answer: "$x^8$ and $x^5$ (with $x\\neq0$ in the second).",
        },
        {
          type: "example",
          title: "Medium: several rules in one",
          problem: "Simplify $(2x^3)^2\\cdot x^{-4}$. Write the answer with positive exponents.",
          steps: [
            { text: "Spread the outside exponent 2 over each factor in the parentheses with the power of a product rule.", math: "(2x^3)^2=2^2\\cdot(x^3)^2" },
            { text: "Compute $2^2=4$. Use the power of a power rule on $(x^3)^2$ and multiply the exponents $3\\cdot2=6$.", math: "4x^6" },
            { text: "Multiply by the remaining $x^{-4}$. The bases are both $x$, so add the exponents: $6+(-4)=2$.", math: "4x^6\\cdot x^{-4}=4x^{6+(-4)}=4x^2" },
          ],
          answer: "$4x^2$. Check with $x=2$: $(2\\cdot8)^2\\cdot2^{-4}=256\\cdot\\tfrac1{16}=16$, and $4\\cdot2^2=16$.",
        },
        {
          type: "example",
          title: "Medium: a negative exponent in a fraction",
          problem: "Simplify $\\dfrac{x^5y^{-2}}{x^2y^3}$. Write the answer with positive exponents.",
          steps: [
            { text: "Treat each letter separately. For $x$, use the quotient rule: top minus bottom is $5-2=3$.", math: "\\dfrac{x^5}{x^2}=x^3" },
            { text: "For $y$, the top exponent is $-2$ and the bottom is $3$. Top minus bottom is $-2-3=-5$.", math: "\\dfrac{y^{-2}}{y^3}=y^{-5}" },
            { text: "Combine, then remove the negative exponent with the negative exponent rule: it moves $y^5$ to the bottom.", math: "x^3y^{-5}=\\dfrac{x^3}{y^5}" },
          ],
          answer: "$\\dfrac{x^3}{y^5}$ (with $x,y\\neq0$). Check with $x=2$, $y=2$: the original is $\\dfrac{32\\cdot\\frac14}{4\\cdot8}=\\dfrac{8}{32}=\\dfrac14$, and $\\dfrac{2^3}{2^5}=\\dfrac{8}{32}=\\dfrac14$.",
        },
        {
          type: "example",
          title: "Hard: radicals and exponents together",
          problem: "Simplify $\\sqrt{72}+\\sqrt{18}$ and then write $\\sqrt[3]{x^2}$ as a power.",
          steps: [
            { text: "Simplify each root so you can see whether they match. The largest perfect square in 72 is 36, since $72=36\\cdot2$.", math: "\\sqrt{72}=\\sqrt{36}\\cdot\\sqrt2=6\\sqrt2" },
            { text: "The largest perfect square in 18 is 9, since $18=9\\cdot2$.", math: "\\sqrt{18}=\\sqrt9\\cdot\\sqrt2=3\\sqrt2" },
            { text: "Both now have $\\sqrt2$, so they are **like radicals**. Like $6x+3x=9x$, where both terms have the same letter, you can add the numbers in front when the radical part is the same. Add the coefficients: $6+3=9$.", math: "6\\sqrt2+3\\sqrt2=9\\sqrt2" },
            { text: "For the second part, the index 3 is the bottom of the exponent and the power 2 is the top, using $\\sqrt[n]{a^m}=a^{m/n}$.", math: "\\sqrt[3]{x^2}=x^{2/3}" },
          ],
          answer: "$\\sqrt{72}+\\sqrt{18}=9\\sqrt2$ and $\\sqrt[3]{x^2}=x^{2/3}$. Check: $\\sqrt{72}\\approx8.4853$, $\\sqrt{18}\\approx4.2426$, sum $\\approx12.728$, and $9\\sqrt2\\approx12.728$.",
        },
        {
          type: "try",
          prompt: "Simplify $\\dfrac{y^9}{y^4}\\cdot y^{-3}$.",
          hint: "Do the quotient rule first, then use the product rule with the leftover.",
          answer: "$\\dfrac{y^9}{y^4}=y^5$, then $y^5\\cdot y^{-3}=y^{5-3}=y^2$.",
        },
        {
          type: "try",
          prompt: "Write $\\sqrt{98}$ in simplest radical form.",
          hint: "Which perfect square divides 98? Try 49.",
          answer: "$98=49\\cdot2$, so $\\sqrt{98}=\\sqrt{49}\\cdot\\sqrt2=7\\sqrt2$.",
        },
        {
          type: "try",
          prompt: "Rationalize $\\dfrac{10}{\\sqrt{5}}$.",
          hint: "Multiply the top and the bottom by $\\sqrt5$, then cancel.",
          answer: "$\\dfrac{10\\sqrt5}{\\sqrt5\\cdot\\sqrt5}=\\dfrac{10\\sqrt5}{5}=2\\sqrt5$.",
        },
        {
          type: "try",
          prompt: "Evaluate $27^{2/3}$ and $\\left(\\dfrac{1}{2}\\right)^{-3}$.",
          hint: "For the first, do the cube root before the power. For the second, flip the fraction.",
          answer: "$27^{2/3}=\\left(\\sqrt[3]{27}\\right)^2=3^2=9$. $\\left(\\dfrac12\\right)^{-3}=\\left(\\dfrac21\\right)^3=2^3=8$.",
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
            ["$2^3=6$", "The exponent counts copies. It is not a multiplier.", "$2^3=2\\cdot2\\cdot2=8$"],
            ["$x^2\\cdot x^3=x^6$", "The product rule adds exponents.", "$x^2\\cdot x^3=x^5$"],
            ["$(x^2)^3=x^5$", "The power of a power rule multiplies exponents.", "$(x^2)^3=x^6$"],
            ["$(a+b)^2=a^2+b^2$", "The exponent spreads over factors, not sums. $(a+b)^2$ means $(a+b)(a+b)$.", "For $a=1,b=2$: $(1+2)^2=9$, but $1^2+2^2=5$."],
            ["$2^{-3}=-8$", "A negative exponent means reciprocal, not negative.", "$2^{-3}=\\dfrac18$"],
            ["$-3^2=9$", "The exponent applies only to the 3, then the minus sign is applied.", "$-3^2=-9$ and $(-3)^2=9$"],
            ["$\\sqrt{a+b}=\\sqrt a+\\sqrt b$", "Roots split over products, not sums.", "$\\sqrt{9+16}=5$, but $\\sqrt9+\\sqrt{16}=7$."],
            ["$\\sqrt{x^2}=x$", "If $x$ is negative the root is positive.", "$\\sqrt{x^2}=|x|$"],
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
            "**Exponential and logarithmic functions (Unit 3):** the function $f(x)=2^x$ and its inverse $\\log_2 x$ rely on the product, quotient and power rules. Solving $4^x=8$ is done by writing both sides as powers of 2: $2^{2x}=2^3$.",
            "**Compound interest (Unit 3):** $A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}$ is a power. Its exponent $nt$ is a product of two letters.",
            "**Solving equations with squares:** $x^2=25$ gives $x=\\pm5$, and the quadratic formula has a $\\sqrt{b^2-4ac}$ in it.",
            "**Geometry formulas (Unit 4):** volumes and surface areas use squares, cubes and square roots, such as the radius in $V=\\dfrac43\\pi r^3$.",
            "**Rational and radical equations:** clearing a root means raising both sides to a power, and rational exponents write the same idea in exponent form.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Exponent", "$a^n$ means $n$ copies of $a$ multiplied together", "$3^4=81$"],
      ["Product rule", "Same base: add exponents. $a^m\\cdot a^n=a^{m+n}$", "$2^3\\cdot2^4=2^7$"],
      ["Quotient rule", "Same base: subtract exponents. $\\dfrac{a^m}{a^n}=a^{m-n}$", "$\\dfrac{3^5}{3^2}=3^3$"],
      ["Power of a power", "Multiply exponents. $(a^m)^n=a^{mn}$", "$(2^3)^2=2^6$"],
      ["Power of a product or quotient", "Exponent goes on every factor: $(ab)^n=a^nb^n$, $\\left(\\dfrac ab\\right)^n=\\dfrac{a^n}{b^n}$", "$(2x)^3=8x^3$"],
      ["Zero and negative exponents", "$a^0=1$ and $a^{-n}=\\dfrac{1}{a^n}$ (base not 0)", "$5^0=1$, $2^{-3}=\\dfrac18$"],
      ["Square and cube roots", "A root undoes a power. $\\sqrt{x^2}=|x|$. The radical sign gives the principal (positive) root.", "$\\sqrt{25}=5$, $\\sqrt[3]{-8}=-2$"],
      ["Simplify a radical", "Pull out the largest perfect square: $\\sqrt{ab}=\\sqrt a\\sqrt b$", "$\\sqrt{50}=5\\sqrt2$"],
      ["Rationalize", "Multiply top and bottom by the root in the denominator", "$\\dfrac{3}{\\sqrt5}=\\dfrac{3\\sqrt5}{5}$"],
      ["Rational exponents", "$a^{m/n}=\\left(\\sqrt[n]{a}\\right)^m$: bottom is the root, top is the power", "$8^{2/3}=4$"],
    ],
    caption: "Every rule needs the base to be a non-zero number where it divides or uses a negative exponent, and a non-negative number under an even root.",
  },
  practice: ["f.exponent-rules.simplify", "f.exponent-rules.evaluate", "f.exponent-rules.equivalent-form", "f.radicals.simplify", "f.radicals.rationalize"],
};
