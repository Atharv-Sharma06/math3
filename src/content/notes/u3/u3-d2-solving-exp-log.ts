import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u3-d2-solving-exp-log",
  unitId: "u3",
  title: "Exponents and Logarithms (Solving)",
  subtitle: "How to get a variable out of an exponent, and how to get one out of a log.",
  bigIdea:
    "When the unknown is stuck in an **exponent**, you reach it with a **logarithm**. When the unknown is stuck inside a **logarithm**, you reach it by rewriting the log as an exponent. Either way you first get the exponential or log piece alone, then switch forms, then finish with ordinary algebra. Log equations also need a final check, because a log can only be taken of a positive number.",
  before: ["f-exponents-roots", "f-solving-equations", "f-quadratics", "f-exponential-growth", "u3-d1-exp-log-inverses"],
  videos: [
    {
      youtubeId: "oVUJMVR1JpA",
      title: "Solving Exponential Equations With Different Bases Using Logarithms - Algebra",
      seconds: 652,
      why: "Solving exponential equations whose sides cannot be written with the same base, using logarithms. Watch it with **Solving exponential equations, step by step**.",
    },
    {
      youtubeId: "fnhFneOz6n8",
      title: "Solving Logarithmic Equations",
      seconds: 1527,
      why: "Solving equations that have a logarithm in them. It goes with **Solving logarithmic equations and checking**. It is long, so use the notes first and the video for extra practice.",
    },
    {
      youtubeId: "FFm-zaFW_X4",
      title: "Change of Base Formula - Logarithms",
      seconds: 159,
      why: "A short video on the change of base formula. It goes with **Change of base: any other base on a calculator**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this topic is and why you care",
      blocks: [
        {
          type: "text",
          text: "In an ordinary equation such as $x+3=10$, you undo the plus 3 by subtracting 3. This topic is about two kinds of equations where the unknown is in a harder place:\n\n- **An exponential equation**, such as $7^x=14$. The unknown $x$ is in the exponent.\n- **A logarithmic equation**, such as $\\log_5(2x+3)=2$. The unknown is inside a logarithm.\n\nThese equations answer real questions: how many years until money doubles, how long until a population reaches a number, or how strong an earthquake was.",
        },
        {
          type: "term",
          term: "Exponent",
          meaning: "The small raised number that tells you how many times to multiply a number by itself.",
          example: "$2^3=2\\times2\\times2=8$. The exponent is 3.",
        },
        {
          type: "term",
          term: "Base",
          meaning: "The number that gets multiplied by itself. In $2^3$ the base is 2.",
        },
        {
          type: "term",
          term: "Exponential equation",
          meaning: "An equation where the unknown is in the exponent.",
          example: "$7^x=14$.",
        },
        {
          type: "term",
          term: "Logarithm (log)",
          meaning: "The exponent you need. $\\log_b x$ asks: \"what power of $b$ gives $x$?\" The small $b$ is the base of the log.",
          example: "$\\log_2 8=3$, because $2^3=8$.",
        },
        {
          type: "term",
          term: "Argument",
          meaning: "The number or expression inside a log. In $\\log_5(2x+3)$ the argument is $2x+3$.",
        },
        {
          type: "term",
          term: "Logarithmic equation",
          meaning: "An equation where the unknown is in the argument (or the base) of a log.",
          example: "$\\log_5(2x+3)=2$.",
        },
        {
          type: "term",
          term: "Variable (unknown)",
          meaning: "A letter, such as $x$, that stands for a number we do not know yet. Solving means finding that number.",
        },
        {
          type: "term",
          term: "Inverse operations",
          meaning: "Two operations that cancel each other. Adding 3 and subtracting 3 are inverses. Multiplying by 2 and dividing by 2 are inverses.",
        },
        {
          type: "term",
          term: "Common log",
          meaning: "A log with base 10. When you see $\\log$ with no small number, it means base 10.",
          example: "$\\log 1000=3$, because $10^3=1000$.",
        },
        {
          type: "term",
          term: "Natural log ($\\ln$)",
          meaning: "A log with base $e$. The number $e$ is a constant, about $2.71828$, that appears in growth and decay. Your calculator has an $\\ln$ key and an $e^x$ key.",
          example: "$\\ln(e^2)=2$, because $e^2$ is $e$ raised to 2.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "The plan never changes. **Isolate** (get the exponential or log piece alone), **rewrite** (switch between exponent form and log form), **solve** (ordinary algebra), and for logs **check**.",
        },
      ],
    },
    {
      id: "the-picture",
      title: "The picture: solving means finding where two things meet",
      blocks: [
        {
          type: "text",
          text: "A picture first. The graph of $y=5^x+2$ is a curve that climbs faster and faster. Solving $5^x+2=30$ means asking: at what $x$ does the curve reach the height $y=30$? The red line is $y=30$ and the green dot is where they meet.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-1, 4],
              y: [-2, 35],
              curves: [{ kind: "fn", expr: "5^x+2", domain: [-1, 2.3], tone: "accent", label: "y = 5^x + 2" }],
              hlines: [{ y: 30, tone: "danger", label: "y = 30" }],
              points: [{ x: 2.0704, y: 30, label: "x ≈ 2.07", tone: "success" }],
              step: 5,
              caption: "Solving $5^x+2=30$ asks where the curve meets $y=30$. Algebra: $5^x=28$, so $x=\\log_5 28\\approx2.07$.",
            },
            caption: "Solving $5^x+2=30$ asks where the curve meets $y=30$. Algebra: $5^x=28$, so $x=\\log_5 28\\approx2.07$.",
          },
        },
        {
          type: "list",
          items: [
            "$5^2=25$ and $5^3=125$. The answer 28 is a little above 25, so $x$ should be a little above 2. The graph agrees.",
            "The curve **never goes below the height 2** and never touches it. So an equation like $5^x+2=1$ has no solution.",
            "A log is the **reverse** of the exponential, so it is the tool that reads the $x$ off the height.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does a log help? A plain operation such as subtracting undoes adding. An exponent has no plain-arithmetic undo, so mathematicians invented one: the log. Raising to a power and taking the log of the same base cancel each other, just as adding 3 and subtracting 3 cancel.",
        },
      ],
    },
    {
      id: "the-rules",
      title: "The rules, one at a time",
      blocks: [
        {
          type: "text",
          text: "Four rules do all the work. Each one is shown with its conditions, because the conditions are what the check at the end depends on.",
        },
      ],
      subsections: [
        {
          id: "log-definition",
          title: "Rule 1: exponent form and log form say the same thing",
          blocks: [
            {
              type: "equation",
              name: "Definition of a logarithm",
              latex: "b^{y}=x \\iff \\log_b x = y",
              inWords: "b to the power y equals x exactly when the log base b of x equals y.",
              symbols: [
                { symbol: "b", meaning: "the base. It is the base of the power and also the base of the log. It stays the base when you switch forms." },
                { symbol: "y", meaning: "the exponent. It is also the value of the log." },
                { symbol: "x", meaning: "the result of the power. It is also the argument of the log." },
                { symbol: "\\iff", meaning: "\"if and only if\": the two statements are true together or false together. They are two ways to write one fact." },
                { symbol: "\\log_b x", meaning: "the log base $b$ of $x$: the power of $b$ that gives $x$." },
              ],
              use: "Use it to move a variable out of an exponent, or out of a log. Conditions: $b>0$, $b\\neq1$ and $x>0$.",
              example: "$3^4=81$ becomes $\\log_3 81=4$. And $\\log_5 25=2$ becomes $5^2=25$.",
              formulaId: "u3.log-definition",
            },
            {
              type: "table",
              headers: ["Exponent form", "Log form", "What moved"],
              rows: [
                ["$2^3=8$", "$\\log_2 8=3$", "The base 2 stays the base. The exponent 3 becomes the answer of the log."],
                ["$10^2=100$", "$\\log 100=2$", "Base 10 is not written in $\\log$."],
                ["$e^1=e$", "$\\ln e=1$", "Base $e$ is written $\\ln$."],
                ["$7^x=14$", "$x=\\log_7 14$", "The unknown exponent $x$ is now alone."],
              ],
              caption: "The base is always the base. Read the log form as: \"the power of the base that gives the argument\".",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not move the base. In $\\log_b x=y$ the power is $b^y=x$, never $y^b=x$.",
            },
          ],
        },
        {
          id: "log-identities",
          title: "Rule 2: a log and a power of the same base cancel",
          blocks: [
            {
              type: "equation",
              name: "Inverse identities for exponentials and logs",
              latex: "\\log_b(b^{x})=x,\\qquad b^{\\log_b x}=x,\\qquad \\log_b 1=0,\\qquad \\log_b b=1",
              inWords: "A log undoes a power of its own base. A power undoes a log of its own base. The log of 1 is 0 for any base. The log of the base itself is 1.",
              symbols: [
                { symbol: "b", meaning: "the base. It must be the same number in the log and in the power, with $b>0$ and $b\\neq1$." },
                { symbol: "x", meaning: "any number in the first identity. In the second identity it must be positive." },
                { symbol: "b^{\\log_b x}", meaning: "the base $b$ raised to the power $\\log_b x$." },
                { symbol: "\\log_b 1=0", meaning: "$b^0=1$ for every base, so the power that gives 1 is 0." },
                { symbol: "\\log_b b=1", meaning: "$b^1=b$, so the power that gives $b$ is 1." },
              ],
              use: "Use $\\ln(e^x)=x$ to clear an $e$ when you take $\\ln$ of both sides. Use $\\log_b 1=0$ when an exponential equals 1. The bases must match.",
              example: "$\\ln(e^{0.45})=0.45$. And $\\log_7 1=0$ because $7^0=1$.",
              formulaId: "u3.log-identities",
            },
          ],
        },
        {
          id: "power-rule",
          title: "Rule 3: the power rule brings an exponent down",
          blocks: [
            {
              type: "text",
              text: "Suppose you take the log of both sides of $7^x=14$. The left side becomes $\\log(7^x)$, which still has $x$ in the exponent. The power rule moves it to the front.",
            },
            {
              type: "equation",
              name: "Power rule for logarithms",
              latex: "\\log_b\\!\\left(M^{p}\\right)=p\\,\\log_b M",
              inWords: "The log of a number raised to a power equals the power times the log of the number.",
              symbols: [
                { symbol: "\\log_b", meaning: "the log with base $b$, with $b>0$ and $b\\neq1$." },
                { symbol: "M", meaning: "the number or expression inside the log. It must be positive." },
                { symbol: "p", meaning: "the exponent on $M$. It can be a number or an expression with $x$ in it." },
              ],
              use: "Use it after you take a log of both sides. The exponent applies to the whole argument.",
              example: "$\\log(7^x)=x\\log 7$. And $\\log(5^3)=3\\log 5=3(0.69897)=2.0969$, which is $\\log 125$.",
              formulaId: "u3.power-rule",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does the power rule work? $M^3=M\\cdot M\\cdot M$, and a log turns multiplying into adding ($\\log(a\\cdot b)=\\log a+\\log b$, a rule you will meet in the next topic). So $\\log(M\\cdot M\\cdot M)=\\log M+\\log M+\\log M=3\\log M$. The same idea works for any exponent.",
            },
          ],
        },
        {
          id: "change-of-base",
          title: "Rule 4: change of base: any other base on a calculator",
          blocks: [
            {
              type: "text",
              text: "A calculator has only two log keys: $\\log$ (base 10) and $\\ln$ (base $e$). To get a value such as $\\log_7 14$ you divide two calculator logs.",
            },
            {
              type: "equation",
              name: "Change-of-base formula",
              latex: "\\log_b a=\\frac{\\log a}{\\log b}=\\frac{\\ln a}{\\ln b}",
              inWords: "The log base b of a equals the log of a divided by the log of b. You may use $\\log$ on both lines or $\\ln$ on both lines.",
              symbols: [
                { symbol: "a", meaning: "the argument, the number you take the log of. It must be positive." },
                { symbol: "b", meaning: "the original base, with $b>0$ and $b\\neq1$. If $b=1$ the bottom would be $\\log 1=0$ and you cannot divide by 0." },
                { symbol: "\\log,\\ \\ln", meaning: "the calculator logs. Use the same one on the top and the bottom." },
                { symbol: "\\dfrac{\\log a}{\\log b}", meaning: "a fraction. The argument is on **top** and the old base on the **bottom**." },
              ],
              use: "Use it to evaluate a log of any base, or to finish $b^x=a$ after writing $x=\\log_b a$.",
              example: "$\\log_3 27=\\dfrac{\\log 27}{\\log 3}=\\dfrac{1.43136}{0.47712}=3$. Check: $3^3=27$.",
              formulaId: "u3.change-of-base",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does it work? Let $y=\\log_b a$. Then $b^y=a$. Take $\\log$ of both sides and use the power rule: $y\\log b=\\log a$. Divide by $\\log b$: $y=\\dfrac{\\log a}{\\log b}$. The same three steps solve any exponential equation.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "A flipped fraction is the classic error. $\\log_2 8=\\dfrac{\\log 8}{\\log 2}=\\dfrac{0.90309}{0.30103}=3$. The flip gives $\\dfrac{\\log 2}{\\log 8}=\\dfrac13$, which answers a different question. On a calculator type log(8)/log(2) with every parenthesis.",
            },
          ],
        },
      ],
    },
    {
      id: "calculator-logs",
      title: "Reading logs on a calculator",
      blocks: [
        {
          type: "list",
          items: [
            "A **power of ten** has a whole-number log: $\\log 1000=3$, $\\log 100=2$, $\\log 10=1$, $\\log 1=0$.",
            "A number **between** two powers of ten has a log between the exponents. $100<350<1000$, so $\\log 350$ is between 2 and 3. The calculator gives $\\log 350\\approx2.54407$.",
            "A number **between 0 and 1** has a negative log. $\\log 0.5\\approx-0.30103$, because $10^{-0.30103}\\approx0.5$.",
            "A log of **zero or a negative number** does not exist, because no power of a positive base gives 0 or a negative number.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Keep every digit your calculator shows until the last step, then round once. Rounding a log like $\\log 7\\approx0.85$ early can change the final answer. For $\\log_7 14$ it gives $1.15/0.85\\approx1.353$ instead of $1.356$.",
        },
        {
          type: "try",
          prompt: "Evaluate $\\log_3 20$ to the nearest hundredth. Between which two whole numbers should it fall?",
          hint: "Use change of base with the argument on top. Also compare with $3^2=9$ and $3^3=27$.",
          answer: "$\\log_3 20=\\dfrac{\\log 20}{\\log 3}=\\dfrac{1.30103}{0.47712}\\approx2.73$. It falls between 2 and 3 because 20 is between $3^2=9$ and $3^3=27$.",
        },
      ],
    },
    {
      id: "solve-exponential",
      title: "Solving exponential equations, step by step",
      blocks: [
        {
          type: "term",
          term: "Isolate",
          meaning: "Get one piece alone on one side of the equals sign, by using inverse operations on both sides.",
          example: "In $3\\cdot5^x+2=47$, the piece $5^x$ is stuck with a $3$ that multiplies it and a $2$ that is added. Isolating means removing both so that $5^x$ stands alone.",
        },
        {
          type: "term",
          term: "Coefficient and constant",
          meaning: "A **coefficient** is a number that multiplies a piece, like the 3 in $3\\cdot5^x$. A **constant** is a plain number added or subtracted, like the 2 in $3\\cdot5^x+2$.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Isolate** the exponential: undo adding or subtracting first, then undo multiplying or dividing, until the form is $b^{\\text{(exponent)}}=\\text{number}$.",
            "**Rewrite** in log form with the definition: $b^{y}=x$ becomes $y=\\log_b x$.",
            "Use **change of base** if the base is not 10 or $e$, to get a decimal.",
            "**Solve** the remaining equation for the variable, then round only at the end.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Isolate first. In $4\\cdot7^x-6=50$ you cannot write $x=\\log_7(50)-6$. The 6 and the 4 are attached to the exponential, so add 6 and divide by 4 first. Only then does $7^x=14$ become $x=\\log_7 14$.",
        },
        {
          type: "example",
          title: "Base 10 with a linear exponent",
          problem: "Solve $10^{2x-1}=350$. Round to the nearest thousandth.",
          steps: [
            { text: "The exponential is already alone and the base is 10. Rewrite in log form. The exponent $2x-1$ becomes the value of the log.", math: "2x-1=\\log 350" },
            { text: "Evaluate the log with your calculator. Keep all digits.", math: "\\log 350\\approx2.54407" },
            { text: "Add 1 to both sides to start undoing the minus 1.", math: "2x=2.54407+1=3.54407" },
            { text: "Divide both sides by 2 to undo the multiplying by 2.", math: "x=\\dfrac{3.54407}{2}\\approx1.772" },
            { text: "Check by plugging back in: the exponent is $2(1.772)-1=2.544$, and $10^{2.544}\\approx350$.", math: "10^{2.544}\\approx350\\ \\checkmark" },
          ],
          answer: "$x\\approx1.772$",
        },
        {
          type: "example",
          title: "An unlike base with a coefficient and a constant",
          problem: "Solve $3\\cdot5^{x}+2=47$. Round to the nearest thousandth.",
          steps: [
            { text: "Subtract 2 from both sides. The 2 is added to the exponential, so it comes off first.", math: "3\\cdot5^x=45" },
            { text: "Divide both sides by 3. The 3 multiplies the exponential, so it comes off second.", math: "5^x=15" },
            { text: "Rewrite in log form. The base 5 stays the base.", math: "x=\\log_5 15" },
            { text: "Use change of base: argument 15 on top, base 5 on the bottom.", math: "x=\\dfrac{\\log 15}{\\log 5}=\\dfrac{1.17609}{0.69897}\\approx1.683" },
            { text: "Sanity check: $5^1=5$ and $5^2=25$, and 15 is between them, so $x$ should be between 1 and 2.", math: "1<1.683<2\\ \\checkmark" },
          ],
          answer: "$x\\approx1.683$",
        },
        {
          type: "example",
          title: "Mr. Gloade's example with 7",
          problem: "Solve $4\\cdot7^{x}-6=50$. Round to the nearest thousandth.",
          steps: [
            { text: "Add 6 to both sides to remove the minus 6.", math: "4\\cdot7^x=56" },
            { text: "Divide both sides by 4 to remove the coefficient.", math: "7^x=14" },
            { text: "Rewrite in log form.", math: "x=\\log_7 14" },
            { text: "Change of base. Keep all digits until the end.", math: "x=\\dfrac{\\log 14}{\\log 7}=\\dfrac{1.14613}{0.84510}\\approx1.356" },
            { text: "Sanity check: 14 is between $7^1=7$ and $7^2=49$.", math: "1<1.356<2\\ \\checkmark" },
          ],
          answer: "$x\\approx1.356$",
        },
        {
          type: "try",
          prompt: "Solve $6^x=50$ to the nearest hundredth.",
          hint: "Rewrite as $x=\\log_6 50$, then change base.",
          answer: "$x=\\dfrac{\\log 50}{\\log 6}=\\dfrac{1.69897}{0.77815}\\approx2.18$. Check: $6^2=36$ and $6^3=216$, so $x$ is between 2 and 3.",
        },
        {
          type: "try",
          prompt: "Solve $2\\cdot3^{x}+1=19$. This one comes out exact.",
          hint: "Subtract 1, divide by 2, then ask what power of 3 gives the result.",
          answer: "Subtract 1: $2\\cdot3^x=18$. Divide by 2: $3^x=9$. Since $3^2=9$, $x=2$.",
        },
      ],
      subsections: [
        {
          id: "special-cases",
          title: "Special cases: no solution, two solutions, base e",
          blocks: [
            {
              type: "table",
              headers: ["Situation", "What to do", "Example and result"],
              rows: [
                ["The exponential equals zero or a negative number", "Write **no solution**. A positive base to any real power is positive.", "$3^x+5=2$ gives $3^x=-3$. No solution."],
                ["The exponential equals 1", "Use $\\log_b 1=0$: the exponent must be 0. A squared exponent gives two answers.", "$4^{x^2-9}=1$ gives $x^2-9=0$, so $x=\\pm3$."],
                ["The base is $e$", "Take $\\ln$ of both sides. $\\ln$ undoes $e$.", "$e^{x-2}=9$ gives $x-2=\\ln 9$, so $x=2+\\ln9\\approx4.197$."],
              ],
              caption: "$\\pm3$ means \"plus 3 or minus 3\". Both work because $(3)^2=9$ and $(-3)^2=9$.",
            },
            {
              type: "example",
              title: "Base e: the natural log",
              problem: "Solve $e^{x-2}=9$. Round to the nearest thousandth.",
              steps: [
                { text: "The exponential is alone and the base is $e$. Take $\\ln$ of both sides, because $\\ln$ is the log with base $e$.", math: "\\ln\\left(e^{x-2}\\right)=\\ln 9" },
                { text: "$\\ln$ and $e$ cancel (Rule 2), so the left side becomes the exponent alone.", math: "x-2=\\ln 9" },
                { text: "Evaluate $\\ln 9\\approx2.19722$ with the calculator.", math: "x-2\\approx2.19722" },
                { text: "Add 2 to both sides.", math: "x\\approx4.197" },
                { text: "Check: $e^{4.197-2}=e^{2.197}\\approx9$.", math: "e^{2.197}\\approx9\\ \\checkmark" },
              ],
              answer: "$x=2+\\ln 9\\approx4.197$",
            },
            {
              type: "example",
              title: "A squared exponent equal to 1",
              problem: "Solve $4^{x^2-9}=1$.",
              steps: [
                { text: "Rewrite in log form. The log of 1 is 0 for every base, so the exponent must be 0.", math: "x^2-9=\\log_4 1=0" },
                { text: "Add 9 to both sides.", math: "x^2=9" },
                { text: "Take the square root of both sides. A square has two roots, a positive and a negative.", math: "x=3\\ \\text{or}\\ x=-3" },
                { text: "Check one: $3^2-9=0$ and $4^0=1$. For $-3$: $(-3)^2-9=0$ and $4^0=1$.", math: "4^0=1\\ \\checkmark" },
              ],
              answer: "$x=3$ or $x=-3$",
            },
            {
              type: "try",
              prompt: "How many real solutions does $2^x=-8$ have?",
              hint: "Can a positive base raised to any real power ever be negative?",
              answer: "None. $2^x$ is always positive, so it can never equal $-8$. Writing $x=\\log_2(-8)$ is not allowed because a log needs a positive argument.",
            },
          ],
        },
      ],
    },
    {
      id: "solve-log",
      title: "Solving logarithmic equations and checking",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Isolate** the log: undo adding or subtracting, then undo multiplying or dividing, until the form is $\\log_b(\\text{argument})=\\text{number}$.",
            "**Rewrite** in exponential form with the definition: $\\log_b x=y$ becomes $b^y=x$.",
            "**Solve** the equation you get. It may be linear or quadratic.",
            "**CHECK YOUR ANSWERS** in the original equation. The argument must be positive, and a base must be positive and not 1.",
          ],
        },
        {
          type: "example",
          title: "A log with a linear argument",
          problem: "Solve $\\log_5(2x+3)=2$.",
          steps: [
            { text: "The log is already alone. Rewrite in exponential form: base 5, exponent 2, result equals the argument.", math: "2x+3=5^2" },
            { text: "Work out $5^2=5\\times5=25$.", math: "2x+3=25" },
            { text: "Subtract 3 from both sides.", math: "2x=22" },
            { text: "Divide both sides by 2.", math: "x=11" },
            { text: "Check in the original. The argument is $2(11)+3=25$, which is positive, and $\\log_5 25=2$ because $5^2=25$.", math: "\\log_5 25=2\\ \\checkmark" },
          ],
          answer: "$x=11$",
        },
        {
          type: "example",
          title: "A coefficient and a constant around the log",
          problem: "Solve $3\\log_2(5-2x)+4=13$.",
          steps: [
            { text: "Subtract 4 from both sides. The 4 is added to the log term.", math: "3\\log_2(5-2x)=9" },
            { text: "Divide both sides by 3. Now the log is alone.", math: "\\log_2(5-2x)=3" },
            { text: "Rewrite in exponential form. $2^3=2\\times2\\times2=8$.", math: "5-2x=8" },
            { text: "Subtract 5 from both sides.", math: "-2x=3" },
            { text: "Divide both sides by $-2$. Dividing by a negative number flips the sign of the right side.", math: "x=-\\dfrac32=-1.5" },
            { text: "Check: the argument is $5-2(-1.5)=5+3=8>0$. Then $3\\log_2 8+4=3(3)+4=13$.", math: "3(3)+4=13\\ \\checkmark" },
          ],
          answer: "$x=-1.5$. A negative $x$ is fine here because the argument $8$ is positive.",
        },
        {
          type: "try",
          prompt: "Solve $\\log_4(3x-2)=3$ and check.",
          hint: "Rewrite as $3x-2=4^3$.",
          answer: "$3x-2=64$, so $3x=66$ and $x=22$. Check: $3(22)-2=64>0$ and $\\log_4 64=3$ because $4^3=64$.",
        },
        {
          type: "try",
          prompt: "Solve $\\ln(x+1)=3$. Give the exact answer and a decimal to the nearest thousandth.",
          hint: "$\\ln$ has base $e$, so $\\ln(x+1)=3$ means $x+1=e^3$.",
          answer: "$x+1=e^3$, so $x=e^3-1\\approx20.0855-1=19.086$. Check: $x+1=20.0855>0$.",
        },
      ],
      subsections: [
        {
          id: "extraneous",
          title: "Extraneous solutions: variable bases and quadratics",
          blocks: [
            {
              type: "term",
              term: "Quadratic equation and factoring",
              meaning: "A **quadratic equation** has $x^2$ in it, such as $x^2-3x-10=0$, and can have two answers. **Factoring** rewrites it as two brackets multiplied, such as $(x-5)(x+2)=0$. A product is 0 only when one bracket is 0, so $x-5=0$ or $x+2=0$.",
            },
            {
              type: "term",
              term: "Extraneous solution",
              meaning: "A value that comes out of correct algebra but fails in the **original** equation, for example because it makes a log argument or a log base negative.",
            },
            {
              type: "text",
              text: "Rewriting a log can turn the equation into a quadratic, which has up to two roots. Rewriting also drops the conditions on the log, so one root may not survive the check. Two conditions to test on every candidate:\n\n- **Argument:** the expression inside the log must be greater than 0.\n- **Base:** a base must be greater than 0 and not equal to 1.",
            },
            {
              type: "example",
              title: "A variable base and a rejected root",
              problem: "Solve $\\log_x(3x+10)=2$ and check your answers.",
              steps: [
                { text: "The log is alone. Rewrite in exponential form: base $x$, exponent 2, result equals the argument.", math: "x^2=3x+10" },
                { text: "Move everything to one side so the other side is 0. Subtract $3x$ and 10.", math: "x^2-3x-10=0" },
                { text: "Factor. Two numbers that multiply to $-10$ and add to $-3$ are $-5$ and $2$, because $(-5)(2)=-10$ and $-5+2=-3$.", math: "(x-5)(x+2)=0" },
                { text: "Set each factor to 0. The candidates are $x=5$ and $x=-2$.", math: "x=5\\ \\text{or}\\ x=-2" },
                { text: "Check $x=-2$ in the original. The base of the log would be $-2$, which is negative, so it is not allowed. Reject it.", math: "x=-2\\ \\times" },
                { text: "Check $x=5$. The base 5 is valid. The argument is $3(5)+10=25>0$, and $\\log_5 25=2$.", math: "\\log_5 25=2\\ \\checkmark" },
              ],
              answer: "$x=5$ only. The root $x=-2$ is extraneous.",
            },
            {
              type: "example",
              title: "A quadratic argument where both roots work",
              problem: "Solve $\\log_3(x^2+6x)=3$ and check both roots.",
              steps: [
                { text: "Rewrite in exponential form. $3^3=3\\times3\\times3=27$.", math: "x^2+6x=27" },
                { text: "Subtract 27 from both sides so one side is 0.", math: "x^2+6x-27=0" },
                { text: "Factor. Two numbers that multiply to $-27$ and add to $6$ are $9$ and $-3$.", math: "(x+9)(x-3)=0" },
                { text: "Test $x=3$. The argument is $9+18=27>0$ and $\\log_3 27=3$.", math: "\\log_3 27=3\\ \\checkmark" },
                { text: "Test $x=-9$. The argument is $(-9)^2+6(-9)=81-54=27>0$, and $\\log_3 27=3$. The root is negative but the argument is positive, so it is valid.", math: "\\log_3 27=3\\ \\checkmark" },
              ],
              answer: "$x=3$ or $x=-9$. Both are valid.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "A negative answer is not automatically extraneous. What must be positive is the **argument**, and the **base** if it contains $x$. Substitute into the original equation each time, and do not judge by the sign of $x$ alone.",
            },
            {
              type: "try",
              prompt: "Solve $\\log_x(x+6)=2$ and check.",
              hint: "Rewrite as $x^2=x+6$, move everything to one side and factor. Then test the base.",
              answer: "$x^2-x-6=0$, so $(x-3)(x+2)=0$ and the candidates are $3$ and $-2$. The base $-2$ is negative, so reject it. For $x=3$: $\\log_3 9=2$. So $x=3$ only.",
            },
          ],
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
            ["Writing $x=\\log_7(50)-6$ for $4\\cdot7^x-6=50$", "The 6 and the 4 belong to the exponential's side. Rewriting before isolating attaches them in the wrong place.", "Add 6, divide by 4, then write $7^x=14$ and $x=\\log_7 14$."],
            ["Computing $\\log_2 100$ as $\\dfrac{\\log 2}{\\log 100}$", "The argument goes on top and the base on the bottom.", "Write the fraction first: $\\dfrac{\\log 100}{\\log 2}=6.644$. Type log(100)/log(2)."],
            ["Keeping $x=-2$ in $\\log_x(3x+10)=2$ because it solved the quadratic", "A base must be positive. The algebra after rewriting forgets that.", "Check every answer in the original equation."],
            ["Claiming $2^x=-8$ or $10^x=0$ has a solution", "$b^x>0$ for every real $x$ when $b>0$.", "After isolating, ask whether the other side is positive."],
            ["Rejecting a negative $x$ automatically", "Only a non-positive argument or an invalid base is the problem.", "Test the argument. $\\log_3(x^2+6x)=3$ keeps $x=-9$."],
            ["Rounding the logs early", "Dividing two rounded logs can change the answer in the second decimal place.", "Keep all digits and round only the final answer."],
            ["Using $\\log$ with $e^{(\\ldots)}$", "$\\ln$ is the exact undo for $e$. The base-10 $\\log$ does not cancel it.", "Use $\\ln$ to undo $e$ and $\\log$ to undo 10."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Rounding: follow the instruction on the problem. Mr. Gloade's notes keep three decimal places and his Day 2 homework asks for the nearest hundredth. With no instruction, use three decimals.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade's answer key for $\\log_x(2x+8)=2$ writes the line after $x^2=2x+8$ as $x^2-2x+8=0$. The correct line is $x^2-2x-8=0$. The factoring $(x-4)(x+2)$ that follows is right, and $x=-2$ is rejected because a base cannot be negative.",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on Mr. Gloade's tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            "**Evaluating a log** with a calculator: a common log, a natural log, or another base by change of base. Know that $\\log_b a=\\dfrac{\\log a}{\\log b}$.",
            "**Choosing the right form:** you may be asked which expression equals the answer, for example $\\log_5 40$ versus $\\dfrac{\\log 40}{\\log 5}$.",
            "**Exponential equations:** isolate first, rewrite, change base, and round as asked.",
            "**Does it have a solution?** If the isolated exponential equals zero or a negative number, the answer is none.",
            "**Log equations with a check:** a variable base or a quadratic argument. Expect one root to be rejected, or both to be valid.",
            "**Show the check.** Mr. Gloade writes CHECK YOUR ANSWERS as the last step and checks with change of base, for example $\\log(27)/\\log(3)=3$.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "On a calculator put parentheses around the whole top and the whole bottom: log(14)/log(7). Many wrong answers come from typing the division without them.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or form", "How to use it"],
    rows: [
      ["Exponent form and log form", "$b^y=x \\iff \\log_b x=y$", "The base stays the base. Use it to move the unknown out of an exponent or out of a log."],
      ["Common and natural logs", "$\\log$ is base 10, $\\ln$ is base $e$", "$\\ln$ undoes $e^{(\\ldots)}$ and $\\log$ undoes $10^{(\\ldots)}$."],
      ["Cancelling and special values", "$\\log_b(b^x)=x$, $\\log_b 1=0$, $\\log_b b=1$", "Bases must match. An exponential equal to 1 has exponent 0."],
      ["Change of base", "$\\log_b a=\\dfrac{\\log a}{\\log b}$", "Argument on top, base on the bottom. Same calculator log on both lines."],
      ["Power rule", "$\\log_b(M^p)=p\\log_b M$", "Take a log of both sides to bring a variable exponent down."],
      ["Exponential equations", "Isolate, rewrite, change base, solve", "Remove the constant, then the coefficient, then write $x=\\log_b(\\text{number})$. Positive result only."],
      ["Logarithmic equations", "Isolate, rewrite, solve, check", "Rewrite as $b^y=\\text{argument}$. Reject anything that makes an argument or base invalid."],
      ["Extraneous solutions", "Argument $>0$, base $>0$ and $\\neq1$", "Check in the original equation. A negative $x$ can still be valid."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u3.log-evaluate.calculator",
    "u3.log-evaluate.between",
    "u3.change-of-base.choose-form",
    "u3.change-of-base.evaluate",
    "u3.change-of-base.chain",
    "u3.solve-exp.isolate",
    "u3.solve-exp.squared-exponent",
    "u3.solve-exp.exists-or-not",
    "u3.solve-exp.unlike-bases",
    "u3.solve-log.single-log",
    "u3.solve-log.extraneous",
    "u3.solve-log.variable-base",
    "u3.solve-log.quadratic-argument",
    "u3.solve-log.natural",
  ],
};
