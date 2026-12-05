import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u3-d1-exp-log-inverses",
  unitId: "u3",
  title: "Exponential and Logarithmic Equations (Inverses)",
  subtitle: "A logarithm is an exponent, and it is the way to undo a power.",
  bigIdea:
    "A **logarithm** (log) is the exponent you need: $\\log_2 8=3$ because three 2s multiplied together make 8. Writing the same fact as a power or as a log lets you move a variable out of an exponent. Because a power and a log undo each other, they are **inverse functions**, and that is how you find the inverse of an exponential or a logarithmic function.",
  before: ["f-numbers", "f-exponents-roots", "f-solving-equations", "f-functions", "f-exponential-growth", "u1-d6-inverses-algebraic"],
  videos: [
    {
      youtubeId: "ihkYZOwPetM",
      title: "How To Find The Inverse of Exponential Functions",
      seconds: 881,
      why: "Shows how to find the inverse of an exponential function. Watch it with **Finding an inverse: swap, isolate, rewrite**. It works best after you can switch between power form and log form, so read **Rewriting between power form and log form** first.",
    },
    {
      youtubeId: "f0C1KL7GkqY",
      title: "Writing Logarithmic Equations In Exponential Form",
      seconds: 187,
      why: "A short video on writing a log equation as a power equation. It goes with **Rewriting between power form and log form**.",
    },
    {
      youtubeId: "hNsvGz7JPJQ",
      title: "Inverse of Logarithmic Functions - PreCalculus",
      seconds: 782,
      why: "Shows how to find the inverse of a logarithmic function. It goes with the log examples in **Finding an inverse: swap, isolate, rewrite**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a logarithm is and why you care",
      blocks: [
        {
          type: "text",
          text: "How many 2s must you multiply together to reach 8? Count: $2\\cdot2=4$, then $4\\cdot2=8$. That uses three 2s in all: $2\\cdot2\\cdot2=8$, so the answer is 3. Now ask the same question for 16,384. Counting by hand takes a long time (the 2s are multiplied 14 times). The answer is 14, because $2^{14}=16384$. A **logarithm** is the tool that finds that count for you.",
        },
        {
          type: "list",
          items: [
            "A **power** (like $2^3$) answers: what do I get if I multiply three 2s together? The answer is 8.",
            "A **logarithm** answers the question backwards: how many 2s must I multiply together to get 8? The answer is 3.",
            "So a log is an **exponent in disguise**. Whenever you see a log, ask: **which power gives this number?**",
            "You need this in Math 3 to solve equations where the unknown is in an exponent, to find inverse functions, and later for interest, growth and decay problems.",
          ],
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Power (exponential form)",
          meaning: "A number written with a small raised number. $b^{y}$ means $y$ copies of $b$ multiplied together (when $y$ is a whole number; other exponents are explained below).",
          example: "$2^3=2\\cdot2\\cdot2=8$.",
        },
        {
          type: "term",
          term: "Base",
          meaning: "The number that is repeated in the multiplication. In $2^3$ the base is 2. In log form the base is written as a small number below the word log, as in $\\log_2$.",
        },
        {
          type: "term",
          term: "Exponent",
          meaning: "The small raised number. It counts how many copies of the base are multiplied together. In $2^3$ the exponent is 3.",
        },
        {
          type: "term",
          term: "Logarithm (log)",
          meaning: "The exponent you must put on the base to get a given number. $\\log_b x$ is read \"log base $b$ of $x$\". It asks: $b$ to what power is $x$?",
          example: "$\\log_2 8=3$ because $2^3=8$.",
        },
        {
          type: "term",
          term: "Argument",
          meaning: "The number you take the log of. In $\\log_2 8$ the argument is 8. The argument must be **positive**.",
        },
        {
          type: "term",
          term: "Common log ($\\log$)",
          meaning: "A log with no base written means base 10. $\\log 1000=3$ because $10^3=1000$.",
        },
        {
          type: "term",
          term: "Natural log ($\\ln$)",
          meaning: "A log whose base is the number $e$. The number $e$ is a constant, about $2.718$, that appears in growth problems. $\\ln x$ asks: $e$ to what power is $x$?",
          example: "$\\ln(e^{5})=5$.",
        },
        {
          type: "term",
          term: "Function",
          meaning: "A rule that gives exactly one output for each input. $f(x)=2^x$ is read \"$f$ of $x$\" and means: the output when the input is $x$.",
          example: "$f(3)=2^3=8$.",
        },
        {
          type: "term",
          term: "Inverse function",
          meaning: "A function that undoes another one. If $f$ turns an input into an output, the inverse $f^{-1}$ turns that output back into the input. The small $-1$ is a label, **not** a power, so $f^{-1}(x)$ does not mean $\\frac{1}{f(x)}$.",
        },
        {
          type: "term",
          term: "Domain and range",
          meaning: "The **domain** is the set of all allowed inputs ($x$ values). The **range** is the set of all outputs ($y$ values).",
        },
        {
          type: "term",
          term: "Asymptote",
          meaning: "A line that a graph gets closer and closer to as $x$ or $y$ gets very large or very close to a value. The graphs of $b^x$ and $\\log_b x$ never touch their asymptotes.",
        },
        {
          type: "term",
          term: "Interval notation",
          meaning: "A short way to write a set of numbers. $(3,\\infty)$ means all numbers greater than 3. A parenthesis means the end number is **not** included. A square bracket, as in $[3,\\infty)$, means it is included. The symbol $\\infty$ (infinity) means the numbers go on without end, and it always gets a parenthesis.",
        },
      ],
    },
    {
      id: "rewriting",
      title: "Rewriting between power form and log form",
      blocks: [
        {
          type: "text",
          text: "A power and a log can say exactly the same fact. The rule below is the most important one in this topic, because it lets you move a variable out of an exponent.",
        },
        {
          type: "equation",
          name: "Definition of a logarithm (power form and log form)",
          latex: "b^{y}=x \\iff \\log_b x = y",
          inWords: "b to the power y equals x exactly when the log base b of x equals y.",
          symbols: [
            { symbol: "b", meaning: "the base. It stays the base when you switch forms. It must be positive and not equal to 1." },
            { symbol: "y", meaning: "the exponent. In log form it is the value of the log, the answer." },
            { symbol: "x", meaning: "the result of the power. In log form it is the argument. It must be positive." },
            { symbol: "\\iff", meaning: "\"if and only if\". It means the two statements are equivalent: each one is true exactly when the other is true, so you can go either way." },
            { symbol: "\\log_b", meaning: "the logarithm with base $b$. The small $b$ is the base, not a multiplier." },
          ],
          use: "Use it to turn a power equation into a log equation, to turn a log equation into a power equation, and to evaluate a log by asking \"$b$ to what power is $x$?\". Conditions: $b>0$, $b\\ne1$, $x>0$.",
          example: "$2^{5}=32$ becomes $\\log_2 32=5$. Check the other way: $\\log_2 32=5$ says $2^5=32$, and $2\\cdot2\\cdot2\\cdot2\\cdot2=32$.",
          formulaId: "u3.log-definition",
        },
        {
          type: "text",
          text: "Mr. Gloade teaches it with a curved arrow. Start at the base and go around the equals sign. The base stays the base, the exponent becomes the answer of the log, and the result of the power goes inside the log. Read the rows of this table left to right, then right to left. In every row the base is the same on both sides.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Power form", "Log form", "Read as"],
              rows: [
                ["$2^{5}=32$", "$\\log_2 32=5$", "2 to the 5th is 32"],
                ["$10^{-3}=0.001$", "$\\log 0.001=-3$", "10 to the -3 is 0.001"],
                ["$7^{0}=1$", "$\\log_7 1=0$", "any base to the 0 is 1"],
                ["$9^{1/2}=3$", "$\\log_9 3=\\tfrac12$", "9 to the 1/2 is 3"],
              ],
            },
            caption: "Same fact, two ways to write it. The base (2, 10, 7, 9) never moves.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not move the base. In $\\log_b x=y$ the base of the log is the base of the power: $b^y=x$. Writing $y^b=x$ is wrong. Quick check: the number **inside** the log is always the **answer** of the power.",
        },
        {
          type: "visual",
          visual: { kind: "log-meaning", props: { base: 2 }, caption: "Change the number and watch how many copies of the base are multiplied. That count is the log." },
        },
      ],
      subsections: [
        {
          id: "negative-exponents",
          title: "Negative and fractional exponents",
          blocks: [
            {
              type: "text",
              text: "Some answers are not whole numbers. You need two facts from the exponent rules.\n\n- A **negative exponent** means \"one over\": $2^{-3}=\\dfrac{1}{2^3}=\\dfrac18$.\n- A **fractional exponent** means a root: $8^{1/3}$ is the number that, when three copies of it are multiplied together, gives 8. It is the cube root of 8, which is 2. And $9^{1/2}$ is the square root of 9, which is 3.",
            },
            {
              type: "text",
              text: "So $\\log_2\\dfrac18=-3$ because $2^{-3}=\\dfrac18$, and $\\log_8 2=\\dfrac13$ because $8^{1/3}=2$.",
            },
          ],
        },
        {
          id: "special-values",
          title: "Three facts that save time",
          blocks: [
            {
              type: "list",
              items: [
                "$\\log_b 1=0$ for every base, because $b^0=1$.",
                "$\\log_b b=1$ for every base, because $b^1=b$.",
                "A log is **negative only when the argument is between 0 and 1** (for a base bigger than 1). It is **positive** when the argument is bigger than 1. Mr. Gloade's margin note says \"decimals and fractions mean negative numbers\". That is only true for numbers **between 0 and 1**: $\\log 20.5\\approx1.31$ is positive, and $\\log\\frac12<0$.",
              ],
            },
            {
              type: "table",
              headers: ["Argument $x$", "$\\dfrac18$", "$\\dfrac14$", "$\\dfrac12$", "1", "2", "4", "8"],
              rows: [["$\\log_2 x$", "$-3$", "$-2$", "$-1$", "0", "1", "2", "3"]],
              caption: "Each time $x$ doubles, $\\log_2 x$ goes up by 1. Left of 1 the log is negative.",
            },
          ],
        },
      ],
    },
    {
      id: "inverse-idea",
      title: "The picture: powers and logs undo each other",
      blocks: [
        {
          type: "text",
          text: "Picture a machine. Put in 3, and the machine $2^x$ gives out $2^3=8$. Put that 8 into the machine $\\log_2 x$, and 3 comes back out. Each machine undoes the other. That is what **inverse functions** are. Written as rules:",
        },
        {
          type: "equation",
          name: "Inverse identities for powers and logs",
          latex: "\\log_b(b^{x})=x,\\qquad b^{\\log_b x}=x,\\qquad \\log_b 1=0,\\qquad \\log_b b=1",
          inWords: "A log base b of b to the x gives back x. Raising b to the log base b of x gives back x. The log of 1 is 0. The log of the base is 1.",
          symbols: [
            { symbol: "b", meaning: "the base, with $b>0$ and $b\\ne1$. It must be the same number in the log and in the power." },
            { symbol: "x", meaning: "any real number in the first identity. In the second it must be positive, because a log needs a positive argument." },
            { symbol: "b^{\\log_b x}", meaning: "a power whose exponent is a log. The exponent $\\log_b x$ is \"the power that gives $x$\", so raising $b$ to it gives $x$." },
          ],
          use: "Use it to simplify. For base $e$ the same identities read $\\ln(e^{x})=x$ and $e^{\\ln x}=x$. The bases must match: $\\log_2(3^x)$ does **not** simplify to $x$.",
          example: "$\\log_3(3^{x+4})=x+4$, and $7^{\\log_7 20}=20$. With numbers: $\\log_2(2^5)=\\log_2 32=5$.",
          formulaId: "u3.log-identities",
        },
        {
          type: "text",
          text: "On a graph, each point of $y=2^x$ has a partner with the $x$ and $y$ values swapped. The point $(3,8)$ is on $y=2^x$ because $2^3=8$. The point $(8,3)$ is on $y=\\log_2 x$ because $\\log_2 8=3$. Swapping the coordinates of every point is a **reflection** (a mirror image) across the line $y=x$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-4, 9],
              y: [-4, 9],
              curves: [
                { kind: "fn", expr: "2^x", domain: [-4, 3.2], tone: "accent", label: "2^x" },
                { kind: "fn", expr: "ln(x)/ln(2)", domain: [0.06, 9], tone: "secondary", label: "log2 x" },
                { kind: "fn", expr: "x", tone: "muted", dashed: true },
              ],
              hlines: [{ y: 0, tone: "muted" }],
              vlines: [{ x: 0, tone: "muted" }],
              caption: "$y=2^x$, its inverse $y=\\log_2 x$, and the mirror line $y=x$. The point $(3,8)$ swaps to $(8,3)$.",
            },
            caption: "The two curves are mirror images across the dashed line $y=x$.",
          },
        },
        {
          type: "visual",
          visual: { kind: "exp-log-explorer", props: { mode: "both" }, caption: "Move the base and compare the power with its mirror image. Watch the horizontal asymptote turn into a vertical one." },
        },
        {
          type: "callout",
          tone: "why",
          text: "Why do the domain and range swap? An inverse takes the outputs of $f$ as its **inputs**. So the allowed inputs of $f^{-1}$ are the outputs of $f$ (the range), and the outputs of $f^{-1}$ are the inputs of $f$ (the domain). A horizontal asymptote $y=k$ of $f$ turns into the vertical asymptote $x=k$ of $f^{-1}$ for the same reason: the roles of $x$ and $y$ trade places.",
        },
        {
          type: "try",
          prompt: "Simplify $\\log_5(5^{x-2})$ and $e^{\\ln 9}$.",
          hint: "A log undoes a power of its own base, and $e^{\\square}$ undoes $\\ln$.",
          answer: "$\\log_5(5^{x-2})=x-2$ and $e^{\\ln 9}=9$.",
        },
      ],
    },
    {
      id: "graphs-and-domains",
      title: "The graphs: what each shape looks like",
      blocks: [
        {
          type: "table",
          headers: ["Feature", "Power function $y=b^x$ (with $b>1$)", "Log function $y=\\log_b x$ (with $b>1$)"],
          rows: [
            ["Domain (allowed $x$)", "All real numbers", "$x>0$, that is $(0,\\infty)$"],
            ["Range (outputs $y$)", "$y>0$, that is $(0,\\infty)$", "All real numbers"],
            ["Asymptote", "Horizontal, $y=0$ (on the left)", "Vertical, $x=0$ (the $y$-axis)"],
            ["Passes through", "$(0,1)$ and $(1,b)$", "$(1,0)$ and $(b,1)$"],
            ["Shape", "Rises, slowly at first and then steeply", "Rises, steeply at first and then slowly"],
          ],
          caption: "Every entry in the right column is the swapped version of the left column.",
        },
        {
          type: "text",
          text: "The same shapes appear with base 10 ($y=\\log x$, which rises slowly and has the $y$-axis as a vertical asymptote) and with base $e$ ($y=e^x$ and $y=\\ln x$). Bigger bases rise faster, but the features in the table stay the same.",
        },
        {
          type: "text",
          text: "When the graph is moved or stretched, two equations tell you the features. First the power function with shifts.",
        },
        {
          type: "equation",
          name: "Exponential graph features",
          latex: "y=a\\,b^{\\,x-h}+k",
          inWords: "y equals a times b to the power x minus h, plus k.",
          symbols: [
            { symbol: "a", meaning: "the vertical stretch. If $a$ is negative the graph flips upside down. $a$ cannot be 0." },
            { symbol: "b", meaning: "the base, also called the growth factor. $b>1$ means the graph rises. $0<b<1$ means it falls. Also $b>0$ and $b\\ne1$." },
            { symbol: "h", meaning: "the horizontal shift. $x-1$ moves the graph 1 unit **right**." },
            { symbol: "k", meaning: "the vertical shift. It is also the height of the horizontal asymptote, $y=k$." },
          ],
          use: "Use it to sketch or read an exponential graph. The domain is all reals. The range is $(k,\\infty)$ if $a>0$, or $(-\\infty,k)$ if $a<0$. The $y$-intercept (where the graph crosses the $y$-axis, at $x=0$) is $a\\,b^{-h}+k$.",
          example: "$y=2\\cdot3^{x-1}-4$: the asymptote is $y=-4$ and the range is $(-4,\\infty)$. At $x=1$, $y=2\\cdot3^{0}-4=2-4=-2$. At $x=0$, $y=2\\cdot3^{-1}-4=\\tfrac23-4=-\\tfrac{10}{3}$.",
          formulaId: "u3.exp-graph-features",
        },
        {
          type: "text",
          text: "Because you can only take the log of a positive number, the domain of a log function comes from the inside of the log.",
        },
        {
          type: "equation",
          name: "Log domain and vertical asymptote",
          latex: "y=a\\log_b(cx-d)+k:\\quad cx-d>0,\\quad x=\\tfrac{d}{c}\\text{ is the vertical asymptote}",
          inWords: "For y equals a times log base b of c x minus d, plus k, the inside c x minus d must be greater than 0, and the vertical asymptote is x equals d over c.",
          symbols: [
            { symbol: "cx-d", meaning: "the argument of the log (the inside). It must be positive." },
            { symbol: "c,\\ d", meaning: "numbers: $c$ multiplies $x$ ($c\\ne0$) and $d$ is subtracted. Solve $cx-d>0$ for $x$." },
            { symbol: "a", meaning: "vertical stretch, and a flip if negative." },
            { symbol: "k", meaning: "the vertical shift. It does **not** move the vertical asymptote." },
            { symbol: "x=\\tfrac dc", meaning: "the vertical line where the inside equals 0. The graph gets close to it but never touches it." },
          ],
          use: "Set the inside $>0$ and solve. If $c$ is negative, dividing by $c$ flips the inequality sign, so the domain is $(-\\infty,\\tfrac dc)$. The range of a log function is all real numbers.",
          example: "$y=\\log_5(7-x)+1$: the inside must satisfy $7-x>0$. Subtract 7: $-x>-7$. Divide by $-1$ and flip the sign: $x<7$. The domain is $(-\\infty,7)$ and the asymptote is $x=7$.",
          formulaId: "u3.log-domain",
        },
        {
          type: "try",
          prompt: "Find the domain and the vertical asymptote of $y=\\log(3x-7)$.",
          hint: "Set $3x-7>0$ and solve for $x$.",
          answer: "$3x-7>0$ gives $3x>7$, so $x>\\tfrac73$. The domain is $\\left(\\tfrac73,\\infty\\right)$ and the vertical asymptote is $x=\\tfrac73$.",
        },
      ],
    },
    {
      id: "finding-inverse",
      title: "Finding an inverse: swap, isolate, rewrite",
      blocks: [
        {
          type: "text",
          text: "To find the inverse of a power function or a log function, follow the same plan every time.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Replace $f(x)$ with $y$.",
            "**Swap** $x$ and $y$. This is the \"undo\" step: inputs and outputs trade places.",
            "**Isolate the power (or the log)** by adding, subtracting, multiplying or dividing. Do not take logs of both sides yet. If you take a log while a coefficient or constant is still there, the log lands on the whole sum, not on the power.",
            "**Rewrite** in the other form using $b^y=x\\iff\\log_b x=y$. The base stays the base.",
            "Solve the remaining small equation for $y$, and write $f^{-1}(x)$.",
            "State the domain and range of $f$ and of $f^{-1}$ (they swap). A quick sketch is a good check.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Undo the outside operations in reverse order. The last operation done to the power is the first one you undo. If $f$ multiplies by 2 and then subtracts 4, undo by adding 4 first and dividing by 2 second.",
        },
        {
          type: "visual",
          visual: { kind: "inverse-visualizer", props: { preset: "exp" }, caption: "The inverse of an exponential function is a logarithm. Compare a point with its swapped partner." },
        },
        {
          type: "text",
          text: "The two general results below show the pattern. Do not memorize them. Use them to check your work.",
        },
        {
          type: "equation",
          name: "Inverse of an exponential function",
          latex: "f(x)=a\\,b^{\\,x-h}+k \\;\\Longrightarrow\\; f^{-1}(x)=\\log_b\\!\\left(\\frac{x-k}{a}\\right)+h",
          inWords: "If f of x is a times b to the x minus h, plus k, then the inverse is the log base b of the quantity x minus k over a, plus h.",
          symbols: [
            { symbol: "a", meaning: "the number multiplying the power (not 0)." },
            { symbol: "b", meaning: "the base, with $b>0$ and $b\\ne1$. It becomes the base of the log." },
            { symbol: "h", meaning: "the shift in the exponent. It is added at the end of the inverse." },
            { symbol: "k", meaning: "the constant added to the power. It is subtracted first in the inverse, and it is the asymptote $y=k$ of $f$." },
            { symbol: "f^{-1}", meaning: "the inverse function of $f$ (the $-1$ is a label, not a power)." },
          ],
          use: "Check the swap, isolate, rewrite method. The domain of $f$ is all reals and the range is $(k,\\infty)$ if $a>0$ ($(-\\infty,k)$ if $a<0$). The inverse swaps these.",
          example: "$f(x)=2\\cdot3^{x+1}-4$ has $a=2$, $b=3$, $h=-1$, $k=-4$. So $f^{-1}(x)=\\log_3\\!\\left(\\frac{x-(-4)}{2}\\right)+(-1)=\\log_3\\!\\left(\\frac{x+4}{2}\\right)-1$.",
          formulaId: "u3.inverse-exponential",
        },
        {
          type: "equation",
          name: "Inverse of a logarithmic function",
          latex: "f(x)=a\\log_b(x-h)+k \\;\\Longrightarrow\\; f^{-1}(x)=b^{\\,(x-k)/a}+h",
          inWords: "If f of x is a times log base b of x minus h, plus k, then the inverse is b raised to the power x minus k, all over a, plus h.",
          symbols: [
            { symbol: "a", meaning: "the number multiplying the log (not 0). It divides the **whole** $x-k$ in the inverse, so the whole fraction is the exponent." },
            { symbol: "b", meaning: "the base, with $b>0$ and $b\\ne1$. It becomes the base of the power." },
            { symbol: "h", meaning: "the shift inside the log. It is the vertical asymptote $x=h$ of $f$ and is added at the end of the inverse." },
            { symbol: "k", meaning: "the constant added to the log. It is subtracted first." },
            { symbol: "(x-k)/a", meaning: "the full exponent of the base in the inverse." },
          ],
          use: "Check the method for log functions. The domain of $f$ is $(h,\\infty)$ and the range is all reals. For $f^{-1}$ the domain is all reals and the range is $(h,\\infty)$. If the inside of the log is squared, $f$ is not one-to-one (see the last section).",
          example: "$g(x)=4-2\\log_3(x+5)=-2\\log_3(x+5)+4$ has $a=-2$, $b=3$, $h=-5$, $k=4$. So $g^{-1}(x)=3^{(x-4)/(-2)}-5=3^{(4-x)/2}-5$.",
          formulaId: "u3.inverse-log",
        },
        {
          type: "text",
          text: "Here are four worked examples, easy to hard.",
        },
        {
          type: "example",
          title: "Evaluate logs by asking \"what power?\"",
          problem: "Evaluate $\\log_3 81$, $\\log_2\\tfrac18$, $\\log_9 3$ and $\\log 0.001$.",
          steps: [
            { text: "Turn the first log into a question about its base: 3 to what power is 81?", math: "3^{?}=81" },
            { text: "Multiply 3 repeatedly: $3,\\ 9,\\ 27,\\ 81$. That is four 3s multiplied together, so the exponent is 4.", math: "3^4=81\\;\\Rightarrow\\;\\log_3 81=4" },
            { text: "For $\\log_2\\tfrac18$, a fraction less than 1 needs a negative exponent. Since $2^3=8$, we have $2^{-3}=\\tfrac18$.", math: "2^{-3}=\\tfrac18\\;\\Rightarrow\\;\\log_2\\tfrac18=-3" },
            { text: "For $\\log_9 3$, the answer 3 is smaller than the base 9, so the exponent is a fraction, a root. The square root of 9 is 3.", math: "9^{1/2}=3\\;\\Rightarrow\\;\\log_9 3=\\tfrac12" },
            { text: "$\\log 0.001$ has no base written, so the base is 10. Write 0.001 as $\\tfrac{1}{1000}=\\tfrac{1}{10^3}=10^{-3}$.", math: "10^{-3}=0.001\\;\\Rightarrow\\;\\log 0.001=-3" },
          ],
          answer: "$\\log_3 81=4,\\quad \\log_2\\tfrac18=-3,\\quad \\log_9 3=\\tfrac12,\\quad \\log 0.001=-3$",
        },
        {
          type: "example",
          title: "Inverse of an exponential function",
          problem: "Find $f^{-1}(x)$ for $f(x)=2\\cdot3^{x+1}-4$. Give the domain and range of $f$ and of $f^{-1}$.",
          steps: [
            { text: "Write $y$ for $f(x)$ and swap $x$ and $y$. The swap is the undo step.", math: "x=2\\cdot3^{y+1}-4" },
            { text: "Isolate the power. The last operation done to the power was subtracting 4, so add 4 to both sides first.", math: "x+4=2\\cdot3^{y+1}" },
            { text: "The power is multiplied by 2, so divide both sides by 2.", math: "\\dfrac{x+4}{2}=3^{y+1}" },
            { text: "Rewrite in log form with $b^{y}=x\\iff\\log_b x=y$. The base 3 stays the base, and the exponent $y+1$ is the value of the log.", math: "y+1=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)" },
            { text: "Subtract 1 from both sides to get $y$ alone.", math: "f^{-1}(x)=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)-1" },
            { text: "The power $3^{x+1}$ is always positive, so $2\\cdot3^{x+1}$ is above 0 and $f$ is above $-4$. The asymptote is $y=-4$. Swap domain and range for the inverse.", math: "f:\\ D=(-\\infty,\\infty),\\ R=(-4,\\infty);\\quad f^{-1}:\\ D=(-4,\\infty),\\ R=(-\\infty,\\infty)" },
            { text: "Check with a point. $f(0)=2\\cdot3^{1}-4=2$. Then $f^{-1}(2)=\\log_3\\frac{6}{2}-1=\\log_3 3-1=1-1=0$, which is the input we started with.", math: "f^{-1}(f(0))=0\\ \\checkmark" },
          ],
          answer: "$f^{-1}(x)=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)-1$. $f$: domain $(-\\infty,\\infty)$, range $(-4,\\infty)$. $f^{-1}$: domain $(-4,\\infty)$, range $(-\\infty,\\infty)$.",
        },
        {
          type: "example",
          title: "Inverse of a log with a flip",
          problem: "Find $g^{-1}(x)$ for $g(x)=4-2\\log_3(x+5)$. Give the domain and range of $g$ and $g^{-1}$.",
          steps: [
            { text: "Swap $x$ and $y$.", math: "x=4-2\\log_3(y+5)" },
            { text: "Isolate the log. Subtract 4 from both sides. Keep the minus sign on the log.", math: "x-4=-2\\log_3(y+5)" },
            { text: "Divide both sides by $-2$. Dividing by a negative turns $x-4$ into $\\frac{x-4}{-2}$, which is the same as $\\frac{4-x}{2}$.", math: "\\dfrac{4-x}{2}=\\log_3(y+5)" },
            { text: "Rewrite as a power with base 3. The whole fraction is the exponent.", math: "y+5=3^{(4-x)/2}" },
            { text: "Subtract 5 from both sides.", math: "g^{-1}(x)=3^{(4-x)/2}-5" },
            { text: "The log needs $x+5>0$, so $x>-5$. The range of a log function is all reals. Swap them for the inverse.", math: "g:\\ D=(-5,\\infty),\\ R=\\mathbb{R};\\quad g^{-1}:\\ D=\\mathbb{R},\\ R=(-5,\\infty)" },
            { text: "Check: $g(4)=4-2\\log_3 9=4-2(2)=0$. Then $g^{-1}(0)=3^{(4-0)/2}-5=3^2-5=9-5=4$.", math: "g^{-1}(g(4))=4\\ \\checkmark" },
          ],
          answer: "$g^{-1}(x)=3^{(4-x)/2}-5$. $g$: domain $(-5,\\infty)$, range $\\mathbb{R}$. $g^{-1}$: domain $\\mathbb{R}$, range $(-5,\\infty)$. ($\\mathbb{R}$ means all real numbers.)",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-8, 8],
              y: [-8, 8],
              curves: [
                { kind: "fn", expr: "2*3^(x+1)-4", domain: [-8, 1.2], tone: "accent", label: "f" },
                { kind: "fn", expr: "ln((x+4)/2)/ln(3)-1", domain: [-3.99, 8], tone: "secondary", label: "f inverse" },
                { kind: "fn", expr: "x", tone: "muted", dashed: true },
              ],
              hlines: [{ y: -4, tone: "muted" }],
              vlines: [{ x: -4, tone: "muted" }],
              caption: "$f(x)=2\\cdot3^{x+1}-4$ and its inverse, mirrored over $y=x$. The asymptote $y=-4$ becomes $x=-4$.",
            },
            caption: "The example's function and its inverse. Domain and range swap, and so do the asymptotes.",
          },
        },
        {
          type: "example",
          title: "Other inverses on the worksheet: linear and radical",
          problem: "Find the inverse of $m(x)=2x+6$ and of $v(x)=\\sqrt{x-3}+4$. For $v$, use the domain and range of $v$ to state the domain and range of $v^{-1}$.",
          steps: [
            { text: "The method is the same. For $m$, swap $x$ and $y$.", math: "x=2y+6" },
            { text: "Subtract 6, then divide by 2.", math: "m^{-1}(x)=\\dfrac{x-6}{2}" },
            { text: "For $v$, swap $x$ and $y$.", math: "x=\\sqrt{y-3}+4" },
            { text: "Subtract 4 to isolate the square root.", math: "x-4=\\sqrt{y-3}" },
            { text: "Square both sides to remove the root, then add 3.", math: "v^{-1}(x)=(x-4)^2+3" },
            { text: "A square root is never negative, so $\\sqrt{x-3}\\ge0$ and the range of $v$ is $[4,\\infty)$. The domain of $v$ is $x-3\\ge0$, so $[3,\\infty)$. Swap them for the inverse. Square brackets are used because 3 and 4 are reached.", math: "v:\\ D=[3,\\infty),\\ R=[4,\\infty);\\quad v^{-1}:\\ D=[4,\\infty),\\ R=[3,\\infty)" },
            { text: "Check: $v(7)=\\sqrt4+4=6$, and $v^{-1}(6)=(6-4)^2+3=7$.", math: "v^{-1}(v(7))=7\\ \\checkmark" },
          ],
          answer: "$m^{-1}(x)=\\dfrac{x-6}{2}$. $v^{-1}(x)=(x-4)^2+3$ with domain $[4,\\infty)$ and range $[3,\\infty)$. The domain must be limited to $x\\ge4$, because $(x-4)^2+3$ alone is not one-to-one.",
        },
        {
          type: "try",
          prompt: "Find the inverse of $f(x)=5^{x}+3$. Give the domain of $f^{-1}$.",
          hint: "Swap, subtract 3 to isolate the power, then rewrite with base 5.",
          answer: "Swap: $x=5^y+3$. Subtract 3: $x-3=5^y$. Rewrite: $y=\\log_5(x-3)$. So $f^{-1}(x)=\\log_5(x-3)$. The range of $f$ is $(3,\\infty)$, so the domain of $f^{-1}$ is $(3,\\infty)$. Check: $x-3>0$ gives $x>3$.",
        },
        {
          type: "try",
          prompt: "Find the inverse of $h(x)=2\\log(x-1)+3$ (base 10). Check it with the input $x=11$.",
          hint: "Subtract 3, divide by 2, then rewrite as a power of 10, then add 1.",
          answer: "Swap: $x=2\\log(y-1)+3$. Subtract 3: $x-3=2\\log(y-1)$. Divide by 2: $\\tfrac{x-3}{2}=\\log(y-1)$. Rewrite: $y-1=10^{(x-3)/2}$. So $h^{-1}(x)=10^{(x-3)/2}+1$. Check: $h(11)=2\\log 10+3=2+3=5$ and $h^{-1}(5)=10^{1}+1=11$.",
        },
      ],
    },
    {
      id: "not-one-to-one",
      title: "When the inverse is not a function",
      blocks: [
        {
          type: "text",
          text: "An inverse is only a function if each output comes from **one** input. A function with that property is called **one-to-one**. You can test it on a graph with the **horizontal line test**: if any horizontal line crosses the graph twice, the function is not one-to-one.",
        },
        {
          type: "list",
          items: [
            "$y=b^x$ and $y=\\log_b x$ pass the test, so their inverses are functions.",
            "A squared expression such as $x^2$ fails the test: $3^2=9$ and $(-3)^2=9$ share the output 9.",
            "So if a squared expression sits inside a log, the inverse needs a **plus-or-minus** sign, unless you **restrict the domain** (allow only some inputs) of the original.",
          ],
        },
        {
          type: "example",
          title: "A log of a squared expression",
          problem: "Find the inverse of $p(x)=\\log_2(x^2-4)$. Is it a function? Fix it by restricting the domain of $p$.",
          steps: [
            { text: "Swap $x$ and $y$. The log is already isolated, so rewrite in power form with base 2.", math: "x=\\log_2(y^2-4)\\;\\Rightarrow\\;2^x=y^2-4" },
            { text: "Add 4 to both sides to isolate $y^2$.", math: "y^2=2^x+4" },
            { text: "Take the square root of both sides. A square root has two answers, a positive and a negative, so write $\\pm$.", math: "y=\\pm\\sqrt{2^x+4}" },
            { text: "One input gives two outputs, so this inverse is **not a function**. This matches the original: $p(3)=\\log_2 5$ and $p(-3)=\\log_2(9-4)=\\log_2 5$ also, so $p$ fails the horizontal line test.", math: "p(3)=p(-3)=\\log_2 5" },
            { text: "Restrict $p$ to $x>2$. Now $p$ is one-to-one. The outputs of $p$ are all reals, and the inverse keeps only the positive root.", math: "p^{-1}(x)=\\sqrt{2^x+4},\\quad D=\\mathbb{R},\\ R=(2,\\infty)" },
            { text: "Check: $p(3)=\\log_2 5$. Then $p^{-1}(\\log_2 5)=\\sqrt{2^{\\log_2 5}+4}=\\sqrt{5+4}=\\sqrt9=3$.", math: "p^{-1}(p(3))=3\\ \\checkmark" },
          ],
          answer: "Without a restriction the inverse is the relation $y=\\pm\\sqrt{2^x+4}$, which is not a function. With $x>2$: $p^{-1}(x)=\\sqrt{2^x+4}$, domain $\\mathbb{R}$, range $(2,\\infty)$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does the inverse need to be a function? A function gives exactly one output per input. Swapping $x$ and $y$ reverses the roles, so the inverse is a function only when the original never repeats an output.",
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
            ["Reading $\\log_2 8$ as \"2 times 8\" or as 4", "A log is an exponent, not a product or a quotient.", "Translate: $2^{?}=8$, so the answer is 3."],
            ["Moving the base: $\\log_b x=y$ to $y^b=x$", "The base of the log is the base of the power.", "Write $b^y=x$. The inside of the log is the answer of the power."],
            ["Taking a log of both sides before clearing the constant and coefficient", "The log would apply to the whole sum, not only the power.", "Isolate the power first, then rewrite."],
            ["Forgetting to divide the **whole** side by the coefficient", "In $\\tfrac{4-x}{2}=\\log_3(y+5)$ the whole fraction is the exponent.", "Put the entire quotient in the exponent, with parentheses."],
            ["Keeping the same domain and range for the inverse", "Inputs and outputs trade places.", "Write $D_f$ and $R_f$, then swap."],
            ["Saying a log of any decimal is negative", "Only an argument between 0 and 1 gives a negative log.", "Compare the argument with 1. $\\log 20.5>0$."],
            ["Ignoring the minus branch for $\\log_2(x^2-4)$", "A squared expression is not one-to-one.", "Write $\\pm$, or restrict the domain."],
            ["Writing $f^{-1}(x)=\\dfrac{1}{f(x)}$", "The $-1$ means inverse function, not a reciprocal.", "Use the swap, isolate, rewrite steps."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "A log needs a **positive** argument and a base that is positive and not 1. $\\log_2(-4)$ and $\\log_2 0$ do not exist. If you solve an equation that contains a log, put each answer back into the original to check it.",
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
            "**Rewriting:** switch between $b^y=x$ and $\\log_b x=y$, including fraction and negative exponents.",
            "**Evaluating:** find a log without a calculator by asking what power of the base gives the number.",
            "**Finding an inverse:** swap, isolate, rewrite. Mr. Gloade's worksheet mixes linear, radical, quadratic, exponential and log functions, with bases 10, 2, 5 and 6.",
            "**Domain and range:** state both for $f$ and $f^{-1}$ in interval notation, with a parenthesis at an asymptote value.",
            "**Is the inverse a function?** Look for a squared expression, then use $\\pm$ or restrict the domain.",
            "**Graphs:** know where the asymptote is and that the inverse's graph is the mirror image across $y=x$.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Check any inverse in under a minute. Pick an input, find $f(\\text{input})$, then put that output into your $f^{-1}$. You must get the input back.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "How to use it"],
    rows: [
      ["What a log is", "$\\log_b x=y$ means $b^y=x$", "Ask: $b$ to what power is $x$? Base stays the base."],
      ["Special logs", "$\\log$ is base 10, $\\ln$ is base $e$", "$\\log_b 1=0$ and $\\log_b b=1$."],
      ["Sign of a log", "Negative only if $0<x<1$ (base $>1$)", "Compare the argument with 1."],
      ["Inverse identities", "$\\log_b(b^x)=x$ and $b^{\\log_b x}=x$", "Works only when the bases match; second needs $x>0$."],
      ["Graph features", "$y=ab^{x-h}+k$: asymptote $y=k$. Log: inside $>0$, asymptote $x=\\tfrac dc$", "Exponential domain is all reals. Log range is all reals."],
      ["Inverse method", "Swap, isolate, rewrite, solve for $y$", "Undo outside operations in reverse order. Never log both sides first."],
      ["Domain and range", "$D_{f^{-1}}=R_f$ and $R_{f^{-1}}=D_f$", "A horizontal asymptote becomes a vertical one. Use a parenthesis at it."],
      ["Not one-to-one", "Squared expression gives $\\pm$", "Restrict the domain to get an inverse function."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u3.exp-log-convert.choose-form",
    "u3.exp-log-convert.match",
    "u3.exp-log-convert.missing-value",
    "u3.log-evaluate.exact",
    "u3.log-evaluate.between",
    "u3.exp-log-inverse.inverse-exp",
    "u3.exp-log-inverse.inverse-log",
    "u3.exp-log-inverse.domain-range",
    "u3.exp-log-inverse.cancel",
    "u3.exp-graphs.transformations",
    "u3.exp-graphs.features",
    "u3.log-graphs.inverse-point",
  ],
};
