import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-exponential-growth",
  unitId: "f",
  title: "Exponential Growth and Decay",
  subtitle: "Quantities that multiply by the same factor again and again.",
  bigIdea:
    "Some things change by **adding** the same amount each step. Others change by **multiplying** by the same number each step. The second kind is **exponential**: it can grow very fast (a population, money earning interest) or shrink very fast (a car losing value, a medicine leaving the body). One equation, $y=a\\cdot b^x$, describes all of it, and you need it in Math 3 for exponential functions, compound interest and logarithms.",
  before: ["f-exponents-roots", "f-lines", "f-functions"],
  videos: [
    {
      youtubeId: "e5nwJKUc3bA",
      title: "Exponential Growth and Decay Word Problems & Functions - Algebra & Precalculus",
      seconds: 769,
      why: "Word problems on exponential growth and decay, plus the functions behind them. Watch it after the notes to practice what you learned in **Percent growth and decay** and **Worked examples**.",
    },
    {
      youtubeId: "DASfP8KAyvs",
      title: "How To Graph Exponential Functions",
      seconds: 649,
      why: "Shows how to graph exponential functions. Use it alongside **The picture: graphs of growth and decay**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What exponential change is and why you care",
      blocks: [
        {
          type: "text",
          text: "Think of a rumor. Say each hour, every person who knows it tells one new person. After 1 hour, 2 people know. After 2 hours, 4 know. After 3 hours, 8 know. The number does not go up by the same amount each time. It **doubles** each time, so the jumps get bigger and bigger (+1, +2, +4, ...).",
        },
        {
          type: "list",
          items: [
            "**Exponential growth** is change where a quantity is **multiplied** by the same number every step, and that number is bigger than 1.",
            "**Exponential decay** is the same idea, but the number is between 0 and 1, so the quantity keeps shrinking.",
            "You see it in populations, money with interest, the value of a car, and medicine or radioactive material leaving a body or a sample.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will use it in the compound interest formula $A=P\\left(1+\\dfrac{r}{n}\\right)^{nt}$, in graphs of functions like $f(x)=2^x$, and in logarithms, which are the tool for asking \"how long does it take?\". This page builds the base for all of them.",
        },
      ],
    },
    {
      id: "linear-vs-exponential",
      title: "Adding versus multiplying",
      blocks: [
        {
          type: "term",
          term: "Linear change",
          meaning: "Change where the **same amount is added** each step. The graph is a straight line.",
          example: "You save \\$100 a week. After each week you have \\$100 more than before.",
        },
        {
          type: "term",
          term: "Exponential change",
          meaning: "Change where the quantity is **multiplied by the same factor** each step. A **factor** is just the number you multiply by.",
          example: "A colony of bacteria doubles every hour. After each hour it is $2$ times as big as before.",
        },
        {
          type: "text",
          text: "Compare two plans that both start at 100. Plan A adds 100 each step. Plan B doubles each step. Every number below comes from one operation on the number before it.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Step", "Plan A: add 100", "Plan B: multiply by 2"],
              rows: [
                ["0", "100", "100"],
                ["1", "200", "200"],
                ["2", "300", "400"],
                ["3", "400", "800"],
                ["4", "500", "1600"],
                ["5", "600", "3200"],
              ],
              caption: "Both plans are equal at step 1. After that, doubling pulls far ahead.",
            },
            caption: "Both plans are equal at step 1. After that, doubling pulls far ahead.",
          },
        },
        {
          type: "table",
          headers: ["Feature", "Linear", "Exponential"],
          rows: [
            ["What happens each step", "Add the same amount", "Multiply by the same factor"],
            ["How to tell from a table", "The **differences** between neighbors are equal", "The **ratios** (a value divided by the one before) are equal"],
            ["Example from the table", "$200-100=100$, $300-200=100$", "$\\dfrac{400}{200}=2$, $\\dfrac{800}{400}=2$"],
            ["Graph", "A straight line", "A curve that bends upward (growth) or flattens out (decay)"],
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does multiplying win? Adding 100 always adds the same 100. Doubling adds an amount equal to **everything you already have**. When you have 800, doubling adds 800. So the more you have, the bigger each jump. That is why exponential change feels slow at first and then explodes.",
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Starting value ($a$)",
          meaning: "The amount at the very beginning, when $x=0$. It is also called the **initial value**.",
          example: "A town starts with 5,000 people, so $a=5000$.",
        },
        {
          type: "term",
          term: "Growth or decay factor ($b$)",
          meaning: "The number you multiply by each step. If $b>1$ the quantity grows. If $0<b<1$ it decays (shrinks).",
          example: "Doubling has $b=2$. Cutting in half has $b=\\tfrac12=0.5$.",
        },
        {
          type: "term",
          term: "Percent",
          meaning: "A way to write a part of 100. **8%** means 8 out of 100, which is $8\\div100=0.08$ as a decimal.",
          example: "$25\\%=25\\div100=0.25$.",
        },
        {
          type: "term",
          term: "Rate ($r$)",
          meaning: "The percent change each step, written as a **decimal**. If it grows by 8% each step, $r=0.08$.",
        },
        {
          type: "term",
          term: "Step (period)",
          meaning: "One unit of time at which the change happens: one year, one hour, one day. The variable $x$ counts how many steps have passed.",
        },
        {
          type: "term",
          term: "Function and variable",
          meaning: "A **variable** is a letter that stands for a number. A **function** is a rule that gives exactly one output $y$ for each input $x$. Here $x$ is the number of steps and $y$ is the amount.",
        },
      ],
    },
    {
      id: "the-equation",
      title: "The equation $y=a\\cdot b^x$",
      blocks: [
        {
          type: "text",
          text: "Start with the amount $a$. After one step you multiply by $b$ once. After two steps you multiply by $b$ twice. After $x$ steps you multiply by $b$ a total of $x$ times. An **exponent** is the small raised number that says how many times to multiply a number by itself. For example $2^3$ means $2\\cdot2\\cdot2=8$, and the 3 is the exponent. Repeated multiplication is exactly what an exponent writes.",
        },
        {
          type: "equation",
          name: "Exponential function",
          latex: "y=a\\cdot b^{x}",
          inWords: "The amount y equals the starting value a times the factor b raised to the power x.",
          symbols: [
            { symbol: "y", meaning: "the amount after $x$ steps (the output)." },
            { symbol: "a", meaning: "the starting value, the amount when $x=0$. For growth and decay problems $a>0$." },
            { symbol: "b", meaning: "the growth or decay factor, the number multiplied in each step. It must be positive and not equal to 1." },
            { symbol: "x", meaning: "the number of steps that have passed (the input), such as years or hours." },
            { symbol: "b^{x}", meaning: "$b$ multiplied by itself $x$ times. This is the total multiplier after $x$ steps." },
            { symbol: "\\cdot", meaning: "a dot means multiply." },
          ],
          use: "Use it when a quantity is multiplied by the same factor each step. If $b>1$ it is growth, and if $0<b<1$ it is decay. Do the exponent first, then multiply by $a$.",
          example: "$y=3\\cdot2^x$ at $x=4$: $2^4=2\\cdot2\\cdot2\\cdot2=16$, so $y=3\\cdot16=48$.",
        },
        {
          type: "text",
          text: "Here is $y=3\\cdot2^x$ built one step at a time. The starting value is 3 and the factor is 2.",
        },
        {
          type: "table",
          headers: ["$x$", "Work", "$y$"],
          rows: [
            ["0", "$3\\cdot2^0=3\\cdot1$", "3"],
            ["1", "$3\\cdot2^1=3\\cdot2$", "6"],
            ["2", "$3\\cdot2^2=3\\cdot4$", "12"],
            ["3", "$3\\cdot2^3=3\\cdot8$", "24"],
            ["4", "$3\\cdot2^4=3\\cdot16$", "48"],
          ],
          caption: "Each $y$ is 2 times the one before. The ratio between neighbors is the factor $b$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why is $b^0=1$? At $x=0$ no steps have happened, so nothing has been multiplied in. You still have the starting value, so $y=a\\cdot b^0$ must equal $a$. That only works if $b^0=1$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "$2^x$ does **not** mean $2\\cdot x$. At $x=4$, $2^4=16$ but $2\\cdot4=8$. Also in $3\\cdot2^x$, do the power first: $3\\cdot2^4=3\\cdot16=48$, not $6^4$. The exponent only belongs to the 2.",
        },
      ],
      subsections: [
        {
          id: "factor-from-table",
          title: "Finding the factor from numbers",
          blocks: [
            {
              type: "equation",
              name: "Growth factor from two neighboring values",
              latex: "b=\\frac{y_{\\text{next}}}{y_{\\text{now}}}",
              inWords: "The factor equals the next value divided by the value now.",
              symbols: [
                { symbol: "b", meaning: "the factor you multiply by each step." },
                { symbol: "y_{\\text{now}}", meaning: "the amount at some step. The small word is a label, not a power." },
                { symbol: "y_{\\text{next}}", meaning: "the amount one step later." },
                { symbol: "\\dfrac{\\ }{\\ }", meaning: "a fraction bar means divide the top by the bottom." },
              ],
              use: "Use it on a table of values one step apart. It is the undo of multiplying: if $y_{\\text{now}}\\cdot b=y_{\\text{next}}$, divide both sides by $y_{\\text{now}}$. The value now must not be 0.",
              example: "A table has 12 and then 24. $b=\\dfrac{24}{12}=2$.",
            },
          ],
        },
      ],
    },
    {
      id: "percent-change",
      title: "Percent growth and decay: $b=1+r$ and $b=1-r$",
      blocks: [
        {
          type: "text",
          text: "Most real problems give a **percent**, not a factor. You must change the percent into $b$. Here is the reason. Suppose a price is 500 and it grows 8% in one year.\n\n- The 8% is $0.08\\times500=40$ of new money.\n- The new price is $500+40=540$.\n- Written as one multiplication: $500+0.08\\cdot500=500(1+0.08)=500\\cdot1.08=540$.\n\nSo growing by 8% is the same as multiplying by $1.08$. The 1 stands for the part you keep (100%). The 0.08 is the part you add.",
        },
        {
          type: "equation",
          name: "Factor from a percent rate",
          latex: "b=1+r\\quad(\\text{growth}),\\qquad b=1-r\\quad(\\text{decay})",
          inWords: "For growth the factor is one plus the rate. For decay the factor is one minus the rate.",
          symbols: [
            { symbol: "b", meaning: "the factor multiplied in each step." },
            { symbol: "r", meaning: "the percent change per step as a decimal. 8% is $0.08$." },
            { symbol: "1", meaning: "stands for 100%, the amount you already have." },
            { symbol: "+", meaning: "used when the quantity goes up." },
            { symbol: "-", meaning: "used when the quantity goes down." },
          ],
          use: "Use it to turn \"grows by 8%\" or \"loses 12%\" into a factor. Always change the percent into a decimal first (divide by 100). Reverse it with $r=b-1$ for growth: a factor of $1.05$ means a rate of $0.05$, which is 5%.",
          example: "Grows 8%: $b=1+0.08=1.08$. Loses 12%: $b=1-0.12=0.88$.",
        },
        {
          type: "equation",
          name: "Percent growth and decay model",
          latex: "y=a\\,(1\\pm r)^{x}",
          inWords: "The amount equals the starting value times one plus or minus the rate, all raised to the power x.",
          symbols: [
            { symbol: "y", meaning: "the amount after $x$ steps." },
            { symbol: "a", meaning: "the starting value." },
            { symbol: "r", meaning: "the percent rate per step as a decimal." },
            { symbol: "\\pm", meaning: "read \"plus or minus\". Use plus for growth and minus for decay." },
            { symbol: "1\\pm r", meaning: "the factor $b$ from the rule above." },
            { symbol: "x", meaning: "the number of steps. The step must be the same unit as the rate (a rate per year needs $x$ in years)." },
          ],
          use: "Use it when the problem gives a starting value and a percent change per step. It is $y=a\\cdot b^x$ with $b=1\\pm r$.",
          example: "\\$500 growing 8% a year for 2 years: $y=500(1.08)^2=500(1.1664)=583.20$.",
          formulaId: "u3.growth-decay-model",
        },
        {
          type: "table",
          headers: ["The words", "$r$", "$b$", "Type"],
          rows: [
            ["Grows by 8%", "$0.08$", "$1.08$", "Growth"],
            ["Increases by 150%", "$1.5$", "$2.5$", "Growth"],
            ["Loses 12%", "$0.12$", "$0.88$", "Decay"],
            ["Decreases by 50%", "$0.5$", "$0.5$", "Decay"],
            ["Is multiplied by 3 each step", "not given", "$3$", "Growth"],
          ],
          caption: "A rate over 100% still works: growing 150% means $1+1.5=2.5$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not use $b=0.12$ for a 12% loss. That would mean you keep only 12% of the amount, an 88% loss. A 12% loss means you **keep** $100\\%-12\\%=88\\%$, so $b=1-0.12=0.88$. Also never use $r=8$ for 8%. Write $0.08$.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: graphs of growth and decay",
      blocks: [
        {
          type: "text",
          text: "Look first, then read the rules. The graph shows $y=2^x$ (growth, $b=2$) and $y=0.5^x$ (decay, $b=0.5$). Both have starting value $a=1$, so both pass through the point $(0,1)$.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [-3, 4],
              y: [-1, 9],
              curves: [
                { kind: "fn", expr: "2^x", domain: [-3, 3.1], tone: "accent", label: "y = 2^x (growth)" },
                { kind: "fn", expr: "0.5^x", domain: [-3, 3.1], tone: "danger", label: "y = 0.5^x (decay)" },
              ],
              points: [{ x: 0, y: 1, label: "(0, 1)", tone: "default" }],
              hlines: [{ y: 0, tone: "muted", label: "y = 0" }],
              xLabel: "x",
              yLabel: "y",
              caption: "Growth rises to the right. Decay falls to the right. Both get close to y = 0 on one side but never touch it.",
            },
            caption: "Growth rises to the right. Decay falls to the right. Both get close to y = 0 on one side but never touch it.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "exp-log-explorer",
            props: { mode: "exp" },
            caption: "Move the base $b$ above 1 and then between 0 and 1. Watch the curve switch from growth to decay.",
          },
        },
        {
          type: "text",
          text: "To draw the left side of the graph you need negative exponents. A negative exponent means \"divide instead of multiply\".",
        },
        {
          type: "equation",
          name: "Zero and negative exponents",
          latex: "b^{0}=1,\\qquad b^{-n}=\\frac{1}{b^{n}}",
          inWords: "Any nonzero number to the power 0 is 1. A number to a negative power is 1 divided by that number to the positive power.",
          symbols: [
            { symbol: "b", meaning: "the base. It must not be 0." },
            { symbol: "n", meaning: "a counting number such as 1, 2, 3." },
            { symbol: "-n", meaning: "the negative exponent. The minus sign means \"flip\", not \"make the answer negative\"." },
            { symbol: "\\dfrac{1}{b^{n}}", meaning: "1 divided by $b$ multiplied by itself $n$ times." },
          ],
          use: "Use it to find the value of $y$ before the starting time ($x$ below 0) and to fill in the left side of a table.",
          example: "$2^{-3}=\\dfrac{1}{2^3}=\\dfrac{1}{2\\cdot2\\cdot2}=\\dfrac18=0.125$.",
        },
        {
          type: "table",
          headers: ["$x$", "$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$", "$3$"],
          rows: [
            ["$2^x$", "$\\tfrac18$", "$\\tfrac14$", "$\\tfrac12$", "$1$", "$2$", "$4$", "$8$"],
            ["$0.5^x$", "$8$", "$4$", "$2$", "$1$", "$0.5$", "$0.25$", "$0.125$"],
          ],
          caption: "Each row is a mirror image of the other. For example $0.5^{-3}=\\dfrac{1}{0.5^3}=\\dfrac{1}{0.125}=8$.",
        },
      ],
      subsections: [
        {
          id: "graph-features",
          title: "What every exponential graph has in common",
          blocks: [
            {
              type: "term",
              term: "Horizontal asymptote",
              meaning: "A horizontal line that a graph gets closer and closer to as $x$ goes far to the left or far to the right. (Some graphs do cross their asymptote.) For $y=a\\cdot b^x$ it is the line $y=0$ (the x-axis), and the graph never touches it.",
              example: "In $y=2^x$, going left gives $\\tfrac18,\\tfrac1{16},\\tfrac1{32},\\dots$: tiny positive numbers, never 0.",
            },
            {
              type: "table",
              headers: ["Feature", "Growth ($b>1$)", "Decay ($0<b<1$)"],
              rows: [
                ["Direction", "Rises as you go right", "Falls as you go right"],
                ["Where it flattens", "On the left, toward $y=0$", "On the right, toward $y=0$"],
                ["$y$-intercept (where it crosses the y-axis)", "$(0,a)$", "$(0,a)$"],
                ["Horizontal asymptote", "$y=0$", "$y=0$"],
                ["Domain (every $x$ you are allowed to use)", "All real numbers (any number on the number line)", "All real numbers"],
                ["Range (every $y$ the graph reaches, when $a>0$)", "$y>0$ (only positive numbers)", "$y>0$"],
                ["Example factor", "$b=1.08$ or $b=2$", "$b=0.88$ or $b=0.5$"],
              ],
            },
            {
              type: "callout",
              tone: "remember",
              text: "The graph never reaches 0 and never goes below it when $a>0$. A quantity that is multiplied by a positive number can get tiny, but it never becomes exactly 0 or negative.",
            },
          ],
        },
      ],
    },
    {
      id: "doubling-half-life",
      title: "Doubling time and half-life",
      blocks: [
        {
          type: "text",
          text: "Sometimes the problem does not give a percent. It tells you how long one doubling or one halving takes.",
        },
        {
          type: "term",
          term: "Doubling time",
          meaning: "The time it takes for a growing quantity to become twice as big.",
          example: "A colony doubles every 3 hours, so its doubling time is 3 hours.",
        },
        {
          type: "term",
          term: "Half-life",
          meaning: "The time it takes for a shrinking quantity to fall to half of its amount. Medicines and radioactive materials are described this way.",
          example: "If a substance has a half-life of 12 days, then 80 g becomes 40 g after 12 days and 20 g after 24 days.",
        },
        {
          type: "text",
          text: "The exponent now counts **how many doublings or half-lives have passed**. If 30 days pass and one half-life is 12 days, the count is $30\\div12=2.5$ half-lives.",
        },
        {
          type: "equation",
          name: "Doubling model",
          latex: "y=a\\cdot2^{x/d}",
          inWords: "The amount equals the starting value times 2 to the power x divided by d.",
          symbols: [
            { symbol: "y", meaning: "the amount after time $x$." },
            { symbol: "a", meaning: "the starting amount." },
            { symbol: "2", meaning: "the factor for one doubling." },
            { symbol: "x", meaning: "the elapsed time." },
            { symbol: "d", meaning: "the doubling time, in the **same unit** as $x$." },
            { symbol: "\\dfrac{x}{d}", meaning: "how many doublings have happened. The doubling time goes on the bottom." },
          ],
          use: "Use it when a quantity doubles every fixed time $d$.",
          example: "100 bacteria that double every 3 hours, after 9 hours: $\\dfrac{9}{3}=3$ doublings, so $y=100\\cdot2^3=100\\cdot8=800$.",
        },
        {
          type: "equation",
          name: "Half-life model",
          latex: "y=a\\left(\\tfrac12\\right)^{x/h}",
          inWords: "The amount equals the starting amount times one half to the power x divided by h.",
          symbols: [
            { symbol: "y", meaning: "the amount remaining after time $x$." },
            { symbol: "a", meaning: "the starting amount." },
            { symbol: "\\tfrac12", meaning: "the factor for one half-life: the amount is cut in half." },
            { symbol: "x", meaning: "the elapsed time." },
            { symbol: "h", meaning: "the half-life, in the **same unit** as $x$." },
            { symbol: "\\dfrac{x}{h}", meaning: "how many half-lives have passed. The half-life goes on the bottom." },
          ],
          use: "Use it when a quantity halves every fixed time $h$. The exponent need not be a whole number.",
          example: "80 g with half-life 12 days, after 36 days: $\\dfrac{36}{12}=3$ half-lives, so $y=80\\left(\\tfrac12\\right)^3=80\\cdot\\dfrac18=10$ g.",
          formulaId: "u3.half-life",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Put the half-life or doubling time on the **bottom** of the exponent. If the half-life is 12 days and 36 days pass, the exponent is $36/12=3$, not $12/36$. Check by thinking: 36 days is longer than one half-life, so more than one halving must have happened.",
        },
      ],
    },
    {
      id: "method",
      title: "Method: solve an exponential problem",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Decide if the problem **adds** the same amount (linear) or **multiplies** by the same factor (exponential).",
            "Find the starting value $a$ (the amount at step 0).",
            "Find the factor $b$. From a percent use $b=1\\pm r$. From a doubling or half-life use $2$ or $\\tfrac12$ with the exponent $x/d$ or $x/h$.",
            "Check the unit: $x$ and the step must use the same unit (years with years, days with days).",
            "Write $y=a\\cdot b^x$, then substitute the numbers before you calculate.",
            "Do the exponent first, then multiply by $a$. Round only at the end.",
            "Check: growth should give more than $a$, decay should give less.",
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Doubling bacteria",
          problem: "A colony starts with 100 bacteria and doubles every hour. How many bacteria are there after 5 hours?",
          steps: [
            { text: "Doubling means multiplying by 2 each hour, so $b=2$. The starting value is $a=100$ and the number of steps is $x=5$.", math: "y=100\\cdot2^{5}" },
            { text: "Do the exponent first. Multiply five 2s one at a time: $2\\cdot2=4$, $4\\cdot2=8$, $8\\cdot2=16$, $16\\cdot2=32$.", math: "2^{5}=32" },
            { text: "Now multiply by the starting value.", math: "y=100\\cdot32=3200" },
          ],
          answer: "3,200 bacteria. This matches the last row of the plan table earlier.",
        },
        {
          type: "example",
          title: "Percent growth",
          problem: "A painting is worth \\$500 and gains 8% in value each year. What is it worth after 3 years? Round to the nearest cent.",
          steps: [
            { text: "Change 8% to a decimal by dividing by 100.", math: "r=8\\div100=0.08" },
            { text: "The value goes up, so use the plus sign: $b=1+r$.", math: "b=1+0.08=1.08" },
            { text: "Write the model with $a=500$ and $x=3$.", math: "y=500\\,(1.08)^{3}" },
            { text: "Do the exponent one multiplication at a time: $1.08\\cdot1.08=1.1664$, then $1.1664\\cdot1.08=1.259712$.", math: "1.08^{3}=1.259712" },
            { text: "Multiply by 500 and round to the cent.", math: "y=500\\cdot1.259712=629.856\\approx629.86" },
          ],
          answer: "About $\\$629.86$. It is more than \\$500, as growth should be.",
        },
        {
          type: "example",
          title: "Percent decay",
          problem: "A \\$20,000 car loses 12% of its value each year. What is it worth after 5 years? Round to the nearest cent.",
          steps: [
            { text: "Change 12% to a decimal.", math: "r=12\\div100=0.12" },
            { text: "The value goes down, so use the minus sign. The car keeps 88% of its value each year.", math: "b=1-0.12=0.88" },
            { text: "Write the model with $a=20000$ and $x=5$.", math: "y=20000\\,(0.88)^{5}" },
            { text: "Compute the power one multiplication at a time: $0.88^2=0.7744$, $0.88^3=0.681472$, $0.88^4=0.59969536$, $0.88^5\\approx0.527732$. Keep the unrounded value in a calculator.", math: "0.88^{5}\\approx0.527732" },
            { text: "Multiply by 20000 and round to the cent.", math: "y\\approx20000\\cdot0.527732=10554.64" },
          ],
          answer: "About $\\$10,554.64$. It is less than \\$20,000, as decay should be.",
        },
        {
          type: "example",
          title: "Half-life with a whole number of half-lives",
          problem: "A medicine has a half-life of 5 days. A patient starts with 480 mg. How much is left after 15 days?",
          steps: [
            { text: "Count the half-lives: elapsed time divided by the half-life.", math: "\\dfrac{x}{h}=\\dfrac{15}{5}=3" },
            { text: "Write the model with $a=480$.", math: "y=480\\left(\\tfrac12\\right)^{3}" },
            { text: "Compute the power: $\\left(\\tfrac12\\right)^3=\\tfrac12\\cdot\\tfrac12\\cdot\\tfrac12=\\tfrac18$.", math: "y=480\\cdot\\dfrac18" },
            { text: "Divide 480 by 8.", math: "y=60" },
          ],
          answer: "60 mg. As a check, halve three times: $480\\to240\\to120\\to60$.",
        },
        {
          type: "example",
          title: "Find the equation from two values",
          problem: "An exponential function $y=a\\cdot b^x$ passes through $(0,5)$ and $(3,40)$. Find $a$ and $b$ and write the equation.",
          steps: [
            { text: "At $x=0$ the power is $b^0=1$, so $y=a$. The point $(0,5)$ gives the starting value.", math: "a=5" },
            { text: "Substitute the second point $(3,40)$ into $y=5\\cdot b^x$.", math: "40=5\\cdot b^{3}" },
            { text: "Divide both sides by 5 to get the power alone. This undoes the multiplication by 5.", math: "b^{3}=\\dfrac{40}{5}=8" },
            { text: "Ask which number multiplied by itself three times is 8. That is the cube root of 8, because $2\\cdot2\\cdot2=8$.", math: "b=\\sqrt[3]{8}=2" },
            { text: "Write the equation and check it at $x=3$: $5\\cdot2^3=5\\cdot8=40$.", math: "y=5\\cdot2^{x}" },
          ],
          answer: "$y=5\\cdot2^x$. The factor 2 means it is growth, and the starting value is 5.",
        },
        {
          type: "try",
          prompt: "\\$1,200 is invested and grows 5% each year. How much is there after 4 years? Round to the nearest cent.",
          hint: "The factor is $1+0.05=1.05$. Compute $1.05^4$ first.",
          answer: "$y=1200(1.05)^4=1200(1.21550625)=1458.6075\\approx\\$1,458.61$.",
        },
        {
          type: "try",
          prompt: "A 1,000-gram sample loses 10% of its mass each day. How much is left after 3 days?",
          hint: "The factor is $1-0.10=0.9$. Compute $0.9^3=0.9\\cdot0.9\\cdot0.9$.",
          answer: "$y=1000(0.9)^3=1000(0.729)=729$ g.",
        },
        {
          type: "try",
          prompt: "A substance has a half-life of 12 days. How much of 80 g is left after 36 days?",
          hint: "Count the half-lives first: $36\\div12$.",
          answer: "$\\dfrac{36}{12}=3$ half-lives, so $y=80\\left(\\tfrac12\\right)^3=80\\cdot\\tfrac18=10$ g.",
        },
        {
          type: "try",
          prompt: "Is $y=6(0.9)^x$ growth or decay? What percent does it change each step?",
          hint: "Compare $b$ with 1. Then use $r=1-b$.",
          answer: "Decay, because $b=0.9$ is between 0 and 1. The rate is $1-0.9=0.1$, so it loses 10% each step.",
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
            ["Using $r=8$ for 8%", "The formula needs a decimal. $1+8=9$ would multiply by 9 each step.", "Divide by 100: $r=0.08$."],
            ["Using $b=0.12$ for a 12% loss", "That keeps only 12%, which is an 88% loss.", "Use $b=1-0.12=0.88$."],
            ["Multiplying $a$ by $b$ before the exponent", "$3\\cdot2^4$ is $3\\cdot16=48$, not $6^4=1296$.", "Do the power first."],
            ["Calling it linear because the numbers go up", "Linear adds the same amount. Exponential multiplies by the same factor.", "Check differences and ratios."],
            ["Putting the half-life on top of the exponent", "The exponent counts half-lives, which is time divided by half-life.", "Use $x/h$, with $h$ on the bottom."],
            ["Mixing units", "A rate per year with $x$ in months gives the wrong number of steps.", "Convert $x$ to the same unit as the rate."],
            ["Thinking decay reaches 0", "Multiplying by $b$ between 0 and 1 never gives exactly 0.", "The graph has the horizontal asymptote $y=0$."],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Before you trust an answer, ask if it makes sense. Growth must end above the starting value. Decay must end below it and stay above 0.",
        },
      ],
    },
    {
      id: "math3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Exponential and logarithm functions (Unit 3):** $y=a\\cdot b^x$ is the exponential function. The inverse of an exponential is a logarithm, which is the tool for finding $x$ when you know $y$.",
            "**Solving exponential equations:** problems like \"how long until it doubles?\" put the unknown in the exponent, and logarithms solve them.",
            "**Compound interest:** $A=P\\left(1+\\dfrac rn\\right)^{nt}$ is growth with $a=P$ and a factor $1+\\dfrac rn$ per period.",
            "**Growth and decay models:** the percent and half-life models on this page are used directly, along with the number $e$ for continuous growth.",
            "**Graphing:** you shift and stretch the graph, but the asymptote and the growth versus decay shape stay the same ideas.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or equation", "How to use it"],
    rows: [
      ["Linear versus exponential", "Linear adds the same amount. Exponential multiplies by the same factor.", "Check differences (equal means linear) and ratios (equal means exponential)."],
      ["Exponential function", "$y=a\\cdot b^x$", "$a$ is the starting value, $b$ the factor, $x$ the number of steps. Power first, then multiply."],
      ["Growth versus decay", "$b>1$ is growth, $0<b<1$ is decay", "Compare $b$ with 1."],
      ["Factor from a percent", "$b=1+r$ (growth), $b=1-r$ (decay)", "Change the percent to a decimal first. $y=a(1\\pm r)^x$."],
      ["Factor from a table", "$b=y_{\\text{next}}\\div y_{\\text{now}}$", "Divide neighboring values."],
      ["Graph", "Passes through $(0,a)$. Horizontal asymptote $y=0$.", "Growth rises to the right, decay falls. Never touches the x-axis."],
      ["Zero and negative exponents", "$b^0=1$, $b^{-n}=\\dfrac1{b^n}$", "Fills in the left side of a table. The minus sign means flip."],
      ["Doubling and half-life", "$y=a\\cdot2^{x/d}$ and $y=a\\left(\\tfrac12\\right)^{x/h}$", "Exponent is the number of doublings or half-lives. Time goes on top, period on the bottom."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: ["f.exponent-rules.simplify", "f.exponent-rules.evaluate"],
};
