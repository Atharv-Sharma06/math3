import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u3-d5-compound-interest",
  unitId: "u3",
  title: "Compound Interest",
  subtitle: "How money grows when the interest it earns also earns interest.",
  bigIdea:
    "**Compound interest** is interest that is paid on the money you started with and also on the interest you already earned. Because each step of growth is bigger than the one before, a balance grows faster and faster. Two formulas, one for interest added on a schedule and one for interest added at every instant, let you find the final amount, and logarithms let you find how long it takes.",
  before: ["f-exponents-roots", "f-exponential-growth", "u3-d1-exp-log-inverses", "u3-d2-solving-exp-log"],
  videos: [
    {
      youtubeId: "P182Abv3fOk",
      title: "Compound Interest Formula Explained, Investment, Monthly & Continuously, Word Problems, Algebra",
      seconds: 1326,
      why: "The compound interest formula for interest added on a schedule (for example monthly) and continuously, with word problems. Watch it with **The two formulas** and **Method: find the final amount**.",
    },
    {
      youtubeId: "Ln97Hd7AiDc",
      title: "Interest Compounded Continuously",
      seconds: 332,
      why: "A short look at continuous compounding, the $A=Pe^{rt}$ formula. Goes with **The continuous formula**.",
    },
    {
      youtubeId: "k4LLdFFLRmQ",
      title: "Compound Interest & Population Growth Word Problems - Logarithms",
      seconds: 818,
      why: "Word problems that use logarithms to find the time, for money and for population growth. Goes with **Method: solve for time with logarithms** and **Beyond money**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What compound interest is and why you care",
      blocks: [
        {
          type: "text",
          text: "When you put money in a bank account, the bank pays you for letting it use your money. That payment is called interest. When you borrow money, you pay interest to the lender. Savings accounts, loans, credit cards and retirement funds all use the same idea, so the formulas in these notes are used in real life.",
        },
        {
          type: "term",
          term: "Percent",
          meaning: "A way to write a part of 100. **8%** means 8 out of every 100, so 8% of \\$1,000 is $\\tfrac{8}{100}\\times1000=80$. As a decimal, 8% is $0.08$.",
        },
        {
          type: "term",
          term: "Exponent (power)",
          meaning: "A small raised number that says how many times to multiply a number by itself. $1.08^2$ means $1.08\\times1.08$, and $1.08^3$ means $1.08\\times1.08\\times1.08$.",
          example: "$2^3=2\\times2\\times2=8$.",
        },
        {
          type: "term",
          term: "Interest",
          meaning: "Money paid for the use of money. It is usually stated as a percent of the amount per year.",
          example: "A bank pays 8% a year on \\$1,000. After one year the interest is 8% of \\$1,000, which is \\$80.",
        },
        {
          type: "term",
          term: "Principal",
          meaning: "The money you start with. It is the amount you deposit or borrow at the beginning.",
          example: "You deposit \\$1,000. The principal is \\$1,000.",
        },
        {
          type: "term",
          term: "Compound interest",
          meaning: "Interest that is calculated on the principal **and** on all the interest already added.",
          example: "In year 2 the 8% is taken of \\$1,080, not of \\$1,000.",
        },
        {
          type: "term",
          term: "Simple interest",
          meaning: "Interest that is calculated on the principal only. It never earns interest on itself.",
          example: "With simple interest at 8% on \\$1,000, you earn \\$80 every year, always.",
        },
      ],
      subsections: [
        {
          id: "simple-vs-compound",
          title: "Simple versus compound, side by side",
          blocks: [
            {
              type: "text",
              text: "Follow \\$1,000 at 8% a year. Each step is one multiplication or addition, so you can check every number.\n\n- **Year 1, both kinds:** 8% of 1,000 is $0.08\\times1000=80$. The balance is $1000+80=1080$.\n- **Year 2, simple:** the interest is still 8% of the principal, $80$. The balance is $1080+80=1160$.\n- **Year 2, compound:** the interest is 8% of the new balance, $0.08\\times1080=86.40$. The balance is $1080+86.40=1166.40$.",
            },
            {
              type: "table",
              headers: ["Feature", "Simple interest", "Compound interest"],
              rows: [
                ["Interest is calculated on", "The principal only", "The principal plus earlier interest"],
                ["Year 2 interest on \\$1,000 at 8%", "\\$80.00", "\\$86.40"],
                ["Balance after 2 years", "\\$1,160.00", "\\$1,166.40"],
                ["Interest each year", "The same every year", "Larger every year"],
                ["Growth pattern", "Adds the same dollar amount each year (straight-line growth)", "Multiplies by the same number each year (exponential growth: the steps keep getting bigger)"],
              ],
              caption: "The extra \\$6.40 is interest earned on the \\$80 of interest from year 1: $0.08\\times80=6.40$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Compound interest is **exponential growth** (growth by repeated multiplication) because each year the balance is **multiplied** by the same number. At 8% a year that number is $1+0.08=1.08$. After 2 years you have multiplied twice: $1000\\times1.08\\times1.08=1166.40$. Repeated multiplication by the same number is exactly what an exponent writes: $1000\\times1.08^2$.",
            },
          ],
        },
      ],
    },
    {
      id: "the-words",
      title: "The words and letters you need",
      blocks: [
        {
          type: "text",
          text: "Every compound-interest problem gives you some of these five quantities and asks for another. Learn what each letter means before you use a formula.",
        },
        {
          type: "term",
          term: "Accumulated amount ($A$)",
          meaning: "The money you end with: the principal plus all the interest. Many books call it the future value.",
        },
        {
          type: "term",
          term: "Principal ($P$)",
          meaning: "The money you start with.",
        },
        {
          type: "term",
          term: "Annual interest rate ($r$)",
          meaning: "The yearly interest, written as a **decimal** in formulas. A percent means \"out of 100\", so you divide by 100 to change a percent into a decimal.",
          example: "6% means $6\\div100=0.06$. And 4.5% is $4.5\\div100=0.045$.",
        },
        {
          type: "term",
          term: "Time ($t$)",
          meaning: "How long the money grows, measured in **years**. If a problem gives months, divide by 12 to get years.",
          example: "18 months is $18\\div12=1.5$ years.",
        },
        {
          type: "term",
          term: "Compounding period",
          meaning: "The length of time between two moments when interest is added to the balance.",
        },
        {
          type: "term",
          term: "Compounding periods per year ($n$)",
          meaning: "How many times in one year interest is added. The word in the problem tells you the number.",
        },
        {
          type: "table",
          headers: ["The problem says", "Interest is added", "$n$"],
          rows: [
            ["Annually", "Once a year", "1"],
            ["Semiannually", "Every 6 months", "2"],
            ["Quarterly", "Every 3 months", "4"],
            ["Monthly", "Every month", "12"],
            ["Weekly", "Every week", "52"],
            ["Daily", "Every day", "365"],
            ["Continuously", "At every instant", "No $n$ (a different formula)"],
          ],
          caption: "Mr. Gloade's table of $n$. Semi means half, so semiannual is twice a year. Quarterly comes from a quarter of a year.",
        },
        {
          type: "term",
          term: "Continuous compounding",
          meaning: "Interest added at every instant, so the number of additions is not counted at all. It uses the number $e$ and has its own formula.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Percent to decimal is the most common slip. Write $r=0.06$ for 6%, never $r=6$. Using 6 would mean 600% interest.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: more frequent compounding, a little more money",
      blocks: [
        {
          type: "text",
          text: "If the bank adds interest more often, each small piece of interest starts earning interest sooner. So the final balance is a little larger. The table shows \\$1,000 at 8% for 4 years under each schedule. Every value comes from the formulas later in these notes.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Compounding", "Amount after 4 years"],
              rows: [
                ["Annually", "\\$1,360.49"],
                ["Semiannually", "\\$1,368.57"],
                ["Quarterly", "\\$1,372.79"],
                ["Monthly", "\\$1,375.67"],
                ["Weekly", "\\$1,376.79"],
                ["Daily", "\\$1,377.08"],
                ["Continuously", "\\$1,377.13"],
              ],
              caption: "\\$1,000 at 8% for 4 years. The gain from each step up gets smaller.",
            },
            caption: "\\$1,000 at 8% for 4 years. The gain from each step up gets smaller.",
          },
        },
        {
          type: "visual",
          visual: {
            kind: "compound-interest-explorer",
            caption: "Change the compounding frequency and the time. Notice how little changes once compounding is already frequent.",
          },
        },
        {
          type: "list",
          items: [
            "Annual to semiannual adds \\$8.08. Daily to continuous adds only \\$0.05.",
            "**More frequent compounding always gives at least as much money**, but the gain shrinks each time.",
            "**Continuous compounding is the ceiling.** No schedule, however frequent, can beat it.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "Why is there a ceiling? Splitting the year into more pieces gives each piece a smaller interest rate ($r/n$), so the extra benefit of one more split shrinks. The totals approach a limit instead of growing without end. That limit is the continuous formula, and it is where the number $e$ comes from.",
        },
      ],
      subsections: [
        {
          id: "apy",
          title: "One number to compare accounts: effective annual yield",
          blocks: [
            {
              type: "text",
              text: "Two accounts can quote the same rate but compound differently. The **effective annual yield** (also called APY) is the single yearly rate that gives the same growth in one year. Take 6% compounded monthly: one month earns $0.06/12=0.005$, so after 12 months the balance is multiplied by $1.005^{12}\\approx1.06168$. That is a yield of **6.168%**. For 6% compounded continuously, $e^{0.06}\\approx1.06184$, a yield of **6.184%**. The higher yield is the better account.",
            },
          ],
        },
        {
          id: "where-e-comes-from",
          title: "Where $e$ comes from",
          blocks: [
            {
              type: "term",
              term: "The number $e$",
              meaning: "A constant, about $2.71828$, that never ends and never repeats. It is the limit of $\\left(1+\\tfrac1n\\right)^n$ as $n$ gets huge. Your calculator has an $e^x$ key and an $\\ln$ key that is its inverse.",
            },
            {
              type: "text",
              text: "Imagine 100% interest on \\$1 for one year, compounded $n$ times. The final amount is $\\left(1+\\tfrac1n\\right)^n$. Here is how it settles:",
            },
            {
              type: "table",
              headers: ["$n$ (times per year)", "$\\left(1+\\tfrac1n\\right)^n$"],
              rows: [
                ["1", "2"],
                ["10", "2.5937"],
                ["100", "2.7048"],
                ["1,000", "2.7169"],
                ["1,000,000", "2.71828"],
              ],
              caption: "The values settle toward $e\\approx2.71828$ and never pass it.",
            },
          ],
        },
      ],
    },
    {
      id: "the-formulas",
      title: "The two formulas, one at a time",
      blocks: [
        {
          type: "text",
          text: "Pick the formula from the compounding word in the problem. Words like \"quarterly\", \"monthly\" or \"daily\" mean the first. The word \"continuously\" means the second.",
        },
      ],
      subsections: [
        {
          id: "growth-factor",
          title: "Building the first formula from a single step",
          blocks: [
            {
              type: "text",
              text: "Say the yearly rate is $r$ and interest is added $n$ times a year. Then:\n\n1. Each compounding period earns $r/n$ of the balance. (Dividing by $n$ splits the yearly rate into $n$ equal shares.)\n2. So each period the balance is multiplied by $1+\\dfrac rn$. (The 1 keeps the money you already have. The $\\dfrac rn$ is the new interest.)\n3. In $t$ years there are $n\\cdot t$ periods. (Periods per year times years.)\n4. Multiplying by $1+\\dfrac rn$ a total of $nt$ times is the power $\\left(1+\\dfrac rn\\right)^{nt}$.",
            },
            {
              type: "equation",
              name: "Compound interest formula (\"other compounds\")",
              latex: "A=P\\left(1+\\frac{r}{n}\\right)^{nt}",
              inWords: "The final amount equals the principal times the quantity one plus the rate divided by n, all raised to the power n times t.",
              symbols: [
                { symbol: "A", meaning: "the accumulated amount: the money you end with, in dollars." },
                { symbol: "P", meaning: "the principal: the money you start with, in dollars." },
                { symbol: "r", meaning: "the annual interest rate as a decimal. 6% is $0.06$." },
                { symbol: "n", meaning: "the number of compounding periods per year: 1, 2, 4, 12, 52 or 365." },
                { symbol: "t", meaning: "the time in years." },
                { symbol: "\\dfrac{r}{n}", meaning: "the interest rate for one compounding period. It is the yearly rate divided by $n$." },
                { symbol: "1+\\dfrac{r}{n}", meaning: "the growth factor for one period: it multiplies the old balance to give the new balance." },
                { symbol: "nt", meaning: "$n$ times $t$, the total number of compounding periods. The exponent says how many times the factor is multiplied in." },
              ],
              use: "Use when interest is added on a schedule (annually, quarterly, monthly, daily and so on). Write $r$ as a decimal and $t$ in years. Do **not** round $1+\\tfrac rn$ before you raise it to the power.",
              example: "\\$1,000 at 8% compounded annually for 2 years: $n=1$, so $A=1000\\left(1+\\tfrac{0.08}{1}\\right)^{1\\cdot2}=1000(1.08)^2=1000(1.1664)=1166.40$. This matches the year-by-year work above.",
              formulaId: "u3.compound-interest",
            },
            {
              type: "callout",
              tone: "warning",
              text: "The exponent is $n\\cdot t$, not $t$. For 8 years compounded quarterly, the exponent is $4\\cdot8=32$. Using 8 would count only 8 periods instead of 32.",
            },
          ],
        },
        {
          id: "continuous-formula",
          title: "The continuous formula",
          blocks: [
            {
              type: "text",
              text: "If $n$ gets so large that interest is added at every instant, the formula $\\left(1+\\tfrac rn\\right)^{nt}$ settles to a simpler one that does not contain $n$. That is the connection to $e$ from the previous section.",
            },
            {
              type: "equation",
              name: "Continuous compounding formula",
              latex: "A=Pe^{rt}",
              inWords: "The final amount equals the principal times e raised to the power r times t.",
              symbols: [
                { symbol: "A", meaning: "the accumulated amount, in dollars." },
                { symbol: "P", meaning: "the principal, in dollars." },
                { symbol: "e", meaning: "Euler's number, a constant about $2.71828$. Use the $e^x$ key on a calculator." },
                { symbol: "r", meaning: "the annual rate as a decimal." },
                { symbol: "t", meaning: "the time in years." },
                { symbol: "rt", meaning: "the rate times the time. It is the whole exponent. There is no $n$." },
              ],
              use: "Use only when the problem says \"compounded continuously\". It also works as a general growth model for populations and other quantities that grow smoothly.",
              example: "\\$1,000 at 8% for 4 years: $rt=0.08\\times4=0.32$. Then $A=1000e^{0.32}=1000(1.37713)\\approx1377.13$. This is the last row of the picture table.",
              formulaId: "u3.continuous-interest",
            },
          ],
        },
        {
          id: "which-formula",
          title: "Which formula do I use?",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "\"Other compounds\"", "\"Compounded continuously\""],
              rows: [
                ["Formula", "$A=P\\left(1+\\dfrac rn\\right)^{nt}$", "$A=Pe^{rt}$"],
                ["Look for the words", "annually, semiannually, quarterly, monthly, weekly, daily", "continuously"],
                ["Uses $n$?", "Yes", "No"],
                ["Exponent", "$nt$", "$rt$"],
                ["Compared with the other", "Slightly less money", "Slightly more money (the ceiling)"],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not use $Pe^{rt}$ for a monthly or daily problem, and do not use $(1+r/n)^{nt}$ for a continuous problem. The two formulas model different situations. Underline the compounding word before you start.",
            },
          ],
        },
      ],
    },
    {
      id: "finding-amount",
      title: "Method: find the final amount",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Underline the compounding word and choose the formula.",
            "List what is given: $P$, $r$ (as a decimal), $t$ (in years) and $n$ (from the table).",
            "Write the formula, then write the substitution before calculating. Mr. Gloade shows the substitution first.",
            "Work out $r/n$ and $nt$ separately so you can see them.",
            "Evaluate with the calculator in one line. Do not round in the middle.",
            "Round only at the end, to the nearest cent (two decimal places).",
          ],
        },
        {
          type: "example",
          title: "Quarterly compounding",
          problem: "\\$2,000 is invested at 6% compounded quarterly for 8 years. Find the amount.",
          steps: [
            { text: "List the parts. \"Quarterly\" means $n=4$. The rate 6% becomes $0.06$.", math: "P=2000,\\; r=0.06,\\; n=4,\\; t=8" },
            { text: "Write the formula and substitute. Quarterly is not continuous, so we use the formula with $n$.", math: "A=2000\\left(1+\\dfrac{0.06}{4}\\right)^{4\\cdot8}" },
            { text: "Simplify the inside: $0.06\\div4=0.015$, so one period earns 1.5%. Simplify the exponent: $4\\times8=32$ periods.", math: "A=2000(1.015)^{32}" },
            { text: "Evaluate in one calculator line. $(1.015)^{32}\\approx1.61032$, so multiply by 2000. Round to the cent.", math: "A\\approx2000(1.61032)=3220.65" },
          ],
          answer: "$A\\approx\\$3{,}220.65$",
        },
        {
          type: "example",
          title: "Continuous compounding",
          problem: "\\$1,500 grows at 4.5% compounded continuously for 10 years. Find the amount.",
          steps: [
            { text: "\"Continuously\" means the $e$ formula, with no $n$.", math: "A=Pe^{rt}" },
            { text: "Substitute $P=1500$, $r=0.045$ (4.5% divided by 100) and $t=10$.", math: "A=1500\\,e^{0.045\\cdot10}" },
            { text: "Multiply the exponent: $0.045\\times10=0.45$.", math: "A=1500\\,e^{0.45}" },
            { text: "Use the $e^x$ key: $e^{0.45}\\approx1.56831$. Multiply by 1500 and round to the cent.", math: "A\\approx1500(1.56831)=2352.47" },
          ],
          answer: "$A\\approx\\$2{,}352.47$",
        },
        {
          type: "try",
          prompt: "\\$500 is invested at 2.5% compounded quarterly for 15 years. Find the amount to the nearest cent.",
          hint: "$n=4$, so the exponent is $4\\cdot15=60$ and $r/n=0.025/4=0.00625$.",
          answer: "$A=500(1.00625)^{60}\\approx\\$726.65$. (Mr. Gloade's posted key shows \\$797.83 for this problem, which does not match the formula, so trust the substitution.)",
        },
        {
          type: "try",
          prompt: "\\$5,000 grows at 6% compounded continuously for 7.5 years. Find the amount to the nearest cent.",
          hint: "The exponent is $rt=0.06\\times7.5$.",
          answer: "The exponent is $rt=0.06\\times7.5=0.45$, so $A=5000e^{0.45}\\approx5000(1.56831)=\\$7{,}841.56$.",
        },
      ],
    },
    {
      id: "solving-for-time",
      title: "Method: solve for time with logarithms",
      blocks: [
        {
          type: "text",
          text: "When the unknown is the time $t$, it sits in an exponent. You cannot reach it with plain algebra. You use a **logarithm**, which is the inverse (undo) of an exponent. Two rules matter: the power rule to bring the exponent down, and for continuous growth the fact that $\\ln$ undoes $e$.",
        },
        {
          type: "term",
          term: "Doubling time",
          meaning: "How long it takes an amount to become twice as big. Doubling means the final amount is $A=2P$. Tripling time is the same idea with $A=3P$.",
        },
        {
          type: "term",
          term: "Logarithm",
          meaning: "The exponent you need. $\\log_b x$ asks: \"what power of $b$ gives $x$?\" So $\\log_2 8=3$ because $2^3=8$.",
        },
        {
          type: "term",
          term: "Natural log ($\\ln$)",
          meaning: "The logarithm with base $e$. $\\ln x$ asks: \"what power of $e$ gives $x$?\" In class, $\\log$ with no base means base 10 and $\\ln$ means base $e$.",
          example: "$\\ln(e^{0.45})=0.45$, because $\\ln$ undoes $e^{\\,\\square}$.",
        },
        {
          type: "equation",
          name: "Power rule for logarithms",
          latex: "\\log_b\\!\\left(M^{p}\\right)=p\\,\\log_b M",
          inWords: "The log of a number raised to a power equals the power times the log of the number.",
          symbols: [
            { symbol: "\\log_b", meaning: "the logarithm with base $b$. The base $b$ must be positive and not equal to 1." },
            { symbol: "M", meaning: "the number or expression inside the log. It must be positive." },
            { symbol: "p", meaning: "the exponent on $M$. It can be any number, or an expression such as $nt$." },
            { symbol: "b", meaning: "the base of the logarithm. $\\ln$ uses base $e$ and $\\log$ uses base 10." },
          ],
          use: "Use it after taking a log of both sides of an equation. It moves a variable exponent down to the front, where you can divide it away. The exponent applies to the whole inside.",
          example: "$\\ln(1.04^{t})=t\\ln1.04$. So $\\ln(2)=t\\ln(1.04)$ gives $t=\\dfrac{\\ln2}{\\ln1.04}=\\dfrac{0.6931}{0.0392}\\approx17.67$.",
          formulaId: "u3.power-rule",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does the power rule work? $M^3=M\\cdot M\\cdot M$, and a log turns multiplication into addition, so $\\log(M\\cdot M\\cdot M)=\\log M+\\log M+\\log M=3\\log M$. The same idea works for any exponent.",
        },
      ],
      subsections: [
        {
          id: "time-formula",
          title: "Time for interest added on a schedule",
          blocks: [
            {
              type: "text",
              text: "Start with $A=P\\left(1+\\tfrac rn\\right)^{nt}$ and solve for $t$:\n\n1. Divide both sides by $P$ to isolate the power: $\\dfrac AP=\\left(1+\\tfrac rn\\right)^{nt}$.\n2. Take $\\ln$ of both sides: $\\ln\\dfrac AP=\\ln\\left(1+\\tfrac rn\\right)^{nt}$.\n3. Use the power rule to bring $nt$ down: $\\ln\\dfrac AP=nt\\,\\ln\\left(1+\\tfrac rn\\right)$.\n4. Divide by everything that multiplies $t$, which is $n\\ln\\left(1+\\tfrac rn\\right)$.",
            },
            {
              type: "equation",
              name: "Solving compound interest for time",
              latex: "t=\\frac{\\ln(A/P)}{n\\,\\ln\\!\\left(1+\\frac{r}{n}\\right)}",
              inWords: "Time equals the natural log of the ratio of final amount to principal, divided by n times the natural log of one plus r over n.",
              symbols: [
                { symbol: "t", meaning: "the time in years that you are solving for." },
                { symbol: "\\ln", meaning: "the natural logarithm (base $e$). The base-10 $\\log$ works too if you use it on top and bottom." },
                { symbol: "A/P", meaning: "the growth ratio: target amount divided by principal. It is 2 for doubling and 3 for tripling." },
                { symbol: "n", meaning: "compounding periods per year." },
                { symbol: "r", meaning: "the annual rate as a decimal." },
                { symbol: "1+\\dfrac rn", meaning: "the growth factor for one period." },
              ],
              use: "Use when a target amount is given and time is unknown. Requires $A/P>0$. Remember that the log expression equals $nt$, so the division by $n$ is part of the answer.",
              example: "Monthly at 3.5%, doubling: $t=\\dfrac{\\ln2}{12\\ln(1+0.035/12)}=\\dfrac{0.69315}{12(0.0029124)}=\\dfrac{0.69315}{0.034949}\\approx19.83$ years.",
              formulaId: "u3.compound-time",
            },
          ],
        },
        {
          id: "continuous-time",
          title: "Time for continuous growth",
          blocks: [
            {
              type: "text",
              text: "For $A=Pe^{rt}$, divide by $P$ to get $\\dfrac AP=e^{rt}$. Take $\\ln$ of both sides. Because $\\ln$ undoes $e$, the right side is just $rt$. No power rule is needed.",
            },
            {
              type: "equation",
              name: "Doubling and target time for continuous growth",
              latex: "t_{2}=\\frac{\\ln 2}{r},\\qquad t=\\frac{\\ln(A/P)}{r}",
              inWords: "The doubling time is the natural log of 2 divided by the rate. For any target, the time is the natural log of the ratio of final amount to principal, divided by the rate.",
              symbols: [
                { symbol: "t_2", meaning: "the doubling time in years. The small 2 is a label, not a power." },
                { symbol: "\\ln 2", meaning: "the natural log of 2, about $0.6931$." },
                { symbol: "r", meaning: "the continuous growth rate as a decimal." },
                { symbol: "t", meaning: "the time to reach a target ratio." },
                { symbol: "A/P", meaning: "the target amount divided by the principal (2 for double, 3 for triple)." },
              ],
              use: "Use only for models of the form $A=Pe^{rt}$. For interest added on a schedule, use the $n\\ln(1+r/n)$ version above.",
              example: "At 3.5%: $t_2=\\dfrac{\\ln2}{0.035}=\\dfrac{0.69315}{0.035}\\approx19.80$ years.",
              formulaId: "u3.continuous-doubling",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Doubling time does not depend on the principal. When you set $A=2P$, the $P$ divides out of both sides. \\$100 and \\$1,000,000 take the same time to double at the same rate.",
            },
          ],
        },
        {
          id: "time-examples",
          title: "Worked examples for time",
          blocks: [
            {
              type: "example",
              title: "Doubling time, continuous and monthly",
              problem: "How long does it take money to double at 3.5% (a) compounded continuously, (b) compounded monthly? Round to the nearest hundredth.",
              steps: [
                { text: "Doubling means $A=2P$. Substitute into the continuous formula and divide both sides by $P$. The principal cancels.", math: "2P=Pe^{0.035t}\\;\\Rightarrow\\;2=e^{0.035t}" },
                { text: "(a) Take $\\ln$ of both sides. $\\ln$ undoes $e$, so the right side becomes $0.035t$.", math: "\\ln2=0.035t" },
                { text: "Divide by 0.035 and calculate: $\\ln2\\approx0.69315$.", math: "t=\\dfrac{\\ln2}{0.035}\\approx19.80" },
                { text: "(b) Monthly means $n=12$ and $r/n=0.035/12\\approx0.0029167$. Write the doubling equation.", math: "2=\\left(1+\\dfrac{0.035}{12}\\right)^{12t}" },
                { text: "Take $\\ln$ of both sides and bring the exponent down with the power rule.", math: "\\ln2=12t\\,\\ln(1.0029167)" },
                { text: "Divide by $12\\ln(1.0029167)$. The 12 is in the denominator because the log expression equals $nt$, not $t$.", math: "t=\\dfrac{\\ln2}{12\\ln(1.0029167)}=\\dfrac{0.69315}{0.034949}\\approx19.83" },
              ],
              answer: "(a) About $19.80$ years. (b) About $19.83$ years. Continuous is slightly faster, as expected.",
            },
            {
              type: "example",
              title: "Comparing six schedules at 4%",
              problem: "How long does money take to double at 4% compounded annually, semiannually, quarterly, monthly, weekly, daily and continuously?",
              steps: [
                { text: "Use the same method each time: $t=\\dfrac{\\ln2}{n\\ln(1+0.04/n)}$. For annual, $n=1$.", math: "t=\\dfrac{\\ln2}{\\ln1.04}=\\dfrac{0.69315}{0.039221}\\approx17.67" },
                { text: "Repeat with the other values of $n$ and keep full calculator precision. Continuous uses $t=\\ln2/r$.", math: "t=\\dfrac{\\ln2}{0.04}=\\dfrac{0.69315}{0.04}\\approx17.33" },
              ],
              answer: "Annual 17.67, semiannual 17.50, quarterly 17.42, monthly 17.36, weekly 17.34, daily 17.33, continuous 17.33 years. The time shrinks as compounding gets more frequent, so continuous reaches the target fastest.",
            },
            {
              type: "try",
              prompt: "How many years does it take money to triple at 5% compounded continuously? Round to the nearest hundredth.",
              hint: "Tripling means $A=3P$, so $A/P=3$. Use $t=\\ln3/r$.",
              answer: "$t=\\dfrac{\\ln3}{0.05}=\\dfrac{1.09861}{0.05}\\approx21.97$ years.",
            },
            {
              type: "try",
              prompt: "How long does it take money to triple at 5% compounded monthly? Round to the nearest hundredth.",
              hint: "Use $t=\\dfrac{\\ln3}{12\\ln(1+0.05/12)}$ and do not forget the 12.",
              answer: "$t=\\dfrac{1.09861}{12(0.0041580)}=\\dfrac{1.09861}{0.049897}\\approx22.02$ years.",
            },
          ],
        },
      ],
    },
    {
      id: "solving-principal-rate",
      title: "Method: solve for the principal or the rate",
      blocks: [
        {
          type: "text",
          text: "These two need no logarithms. The principal is a multiplier, so you divide by the growth factor. The rate sits inside a power, so you undo the power with a root.",
        },
        {
          type: "term",
          term: "Root",
          meaning: "The undo of a power. The $k$-th root of a number is the same as raising it to the power $\\tfrac1k$. So $1.4^{1/60}$ is the 60th root of 1.4.",
        },
        {
          type: "equation",
          name: "Solving compound interest for principal or rate",
          latex: "P=\\frac{A}{\\left(1+\\frac{r}{n}\\right)^{nt}},\\qquad r=n\\left[\\left(\\frac{A}{P}\\right)^{\\frac{1}{nt}}-1\\right]",
          inWords: "The principal equals the final amount divided by the growth factor raised to n times t. The rate equals n times the quantity: the ratio A over P raised to the power one over n t, minus one.",
          symbols: [
            { symbol: "P", meaning: "the principal needed today to reach the target. Also called the present value." },
            { symbol: "A", meaning: "the target amount." },
            { symbol: "r", meaning: "the annual rate as a decimal. Convert to a percent at the very end." },
            { symbol: "n", meaning: "compounding periods per year." },
            { symbol: "t", meaning: "time in years." },
            { symbol: "\\dfrac{1}{nt}", meaning: "the exponent that takes the $nt$-th root. $1/60$ means the 60th root." },
            { symbol: "[\\ \\ ]", meaning: "brackets that group the quantity before multiplying by $n$." },
          ],
          use: "For $P$: divide $A$ by the growth factor. For $r$: divide by $P$, take the $nt$-th root of both sides, subtract 1, then multiply by $n$. Keep full calculator precision until the final rounding.",
          example: "Rate: $r=12\\left[(7000/5000)^{1/60}-1\\right]=12[1.4^{1/60}-1]=12(0.0056236)\\approx0.0675$.",
          formulaId: "u3.compound-principal-rate",
        },
        {
          type: "example",
          title: "Principal needed for a goal",
          problem: "How much must you deposit now at 4% compounded quarterly to have \\$10,000 in 5 years?",
          steps: [
            { text: "Quarterly means $n=4$, so $r/n=0.04/4=0.01$ and $nt=4\\cdot5=20$.", math: "A=P(1.01)^{20}" },
            { text: "Substitute the target $A=10000$.", math: "10000=P(1.01)^{20}" },
            { text: "Divide both sides by $(1.01)^{20}$ to isolate $P$. $(1.01)^{20}\\approx1.22019$.", math: "P=\\dfrac{10000}{1.22019}" },
            { text: "Calculate and round to the cent.", math: "P\\approx8195.44" },
          ],
          answer: "About $\\$8{,}195.44$. Check: $8195.44\\times1.22019\\approx10{,}000$.",
        },
        {
          type: "example",
          title: "Solving for the interest rate",
          problem: "\\$5,000 grows to \\$7,000 in 5 years compounded monthly. Find the annual rate to the nearest 0.01%.",
          steps: [
            { text: "List the parts. Monthly gives $n=12$, so the exponent is $nt=60$.", math: "7000=5000\\left(1+\\dfrac r{12}\\right)^{60}" },
            { text: "Divide both sides by 5000 to isolate the power.", math: "1.4=\\left(1+\\dfrac r{12}\\right)^{60}" },
            { text: "Take the 60th root of both sides. That undoes the exponent 60.", math: "1+\\dfrac r{12}=1.4^{1/60}\\approx1.0056236" },
            { text: "Subtract 1 to isolate $r/12$.", math: "\\dfrac r{12}\\approx0.0056236" },
            { text: "Multiply by 12 to get the yearly rate as a decimal.", math: "r\\approx0.06748" },
            { text: "Convert to a percent and round to 0.01%. Check: $5000(1+0.06748/12)^{60}\\approx7000$.", math: "r\\approx6.75\\%" },
          ],
          answer: "$r\\approx6.75\\%$ per year.",
        },
        {
          type: "example",
          title: "Principal needed with continuous compounding",
          problem: "How much must you deposit now at 4.5% compounded continuously to have \\$5,000 after 7.5 years?",
          steps: [
            { text: "\"Continuously\" means $A=Pe^{rt}$. The exponent is $rt=0.045\\times7.5=0.3375$.", math: "5000=P\\,e^{0.3375}" },
            { text: "$P$ is multiplied by $e^{0.3375}$, so divide both sides by it. Use the $e^x$ key: $e^{0.3375}\\approx1.40144$.", math: "P=\\dfrac{5000}{e^{0.3375}}=\\dfrac{5000}{1.40144}" },
            { text: "Calculate and round to the cent.", math: "P\\approx3567.76" },
          ],
          answer: "About $\\$3{,}567.76$. Check: $3567.76\\times1.40144\\approx5000$.",
        },
        {
          type: "try",
          prompt: "How much must you deposit now at 5% compounded monthly to have \\$8,000 in 10 years? Give the deposit to the nearest cent.",
          hint: "$r/n=0.05/12$ and $nt=120$. Divide \\$8,000 by the growth factor.",
          answer: "$P=\\dfrac{8000}{(1+0.05/12)^{120}}=\\dfrac{8000}{1.64701}\\approx\\$4{,}857.29$. Check: $4857.29\\times1.64701\\approx8000$.",
        },
      ],
    },
    {
      id: "growth-model",
      title: "Beyond money: $Pe^{rt}$ as a growth model",
      blocks: [
        {
          type: "text",
          text: "The continuous formula describes any quantity that grows smoothly by a fixed percent, such as a population. Scientists often write it as $A=A_0e^{kt}$. Here $A_0$ (read \"A naught\") is the starting amount at $t=0$, and $k$ is the continuous growth rate. If $k$ is negative, the quantity shrinks. When you know two measurements, you can find $k$.",
        },
        {
          type: "equation",
          name: "Continuous growth rate from two data points",
          latex: "k=\\frac{\\ln(A_2/A_1)}{t_2-t_1},\\qquad A(t)=A_1e^{k(t-t_1)}",
          inWords: "The growth rate is the natural log of the later amount over the earlier amount, divided by the elapsed time. Then the amount at time t is the first amount times e raised to k times the time since the first measurement.",
          symbols: [
            { symbol: "k", meaning: "the continuous growth rate per time unit (a decay rate if negative)." },
            { symbol: "A_1", meaning: "the amount at the first time $t_1$. The small 1 is a label." },
            { symbol: "A_2", meaning: "the amount at the second time $t_2$." },
            { symbol: "t_1,\\ t_2", meaning: "the two measurement times." },
            { symbol: "t_2-t_1", meaning: "the time that passed between the two measurements." },
            { symbol: "A(t)", meaning: "function notation: the amount at time $t$. It is read \"A of t\", not $A$ times $t$." },
          ],
          use: "Use when a quantity follows $A_0e^{kt}$ and you know two measurements. Requires $A_1,A_2>0$ and $t_1\\neq t_2$.",
          example: "$A_1=8.4$ at $t_1=0$ and $A_2=10.1$ at $t_2=6$: $k=\\dfrac{\\ln(10.1/8.4)}{6-0}=\\dfrac{0.18430}{6}\\approx0.0307$.",
          formulaId: "u3.continuous-two-point",
        },
        {
          type: "example",
          title: "Population from two data points",
          problem: "A population is 8.4 million at $t=0$ and 10.1 million at $t=6$ years. Assume $A=A_0e^{kt}$. Find $k$ and predict the population at $t=15$.",
          steps: [
            { text: "At $t=0$, $e^0=1$, so $A_0=8.4$. Use the second point to build an equation for $k$.", math: "10.1=8.4\\,e^{6k}" },
            { text: "Divide both sides by 8.4 to isolate the power of $e$.", math: "\\dfrac{10.1}{8.4}=e^{6k}" },
            { text: "Take $\\ln$ of both sides. It undoes $e$.", math: "\\ln\\dfrac{10.1}{8.4}=6k" },
            { text: "Divide by 6. $\\ln(1.20238)\\approx0.18430$.", math: "k=\\dfrac{0.18430}{6}\\approx0.03072" },
            { text: "Predict $t=15$. Use the unrounded $k$ so the error does not grow.", math: "A(15)=8.4\\,e^{0.03072\\cdot15}\\approx13.3" },
          ],
          answer: "$k\\approx0.0307$, a continuous growth rate of about 3.07% per year. The population at $t=15$ is about $13.3$ million.",
        },
        {
          type: "try",
          prompt: "A city has 50,000 people at $t=0$ and 62,000 people at $t=5$ years. Find $k$ to 4 decimal places.",
          hint: "Divide the later amount by the earlier amount first: $62000/50000=1.24$.",
          answer: "$k=\\dfrac{\\ln1.24}{5}=\\dfrac{0.21511}{5}\\approx0.0430$.",
        },
      ],
    },
    {
      id: "log-rules-extra",
      title: "More log rules you may meet",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade's time problems use only the power rule. The standard also includes two more rules for logs of the same base. They let you split one log into several (**expand**) or join several into one (**condense**).",
        },
        {
          type: "equation",
          name: "Product rule for logarithms",
          latex: "\\log_b(MN)=\\log_b M+\\log_b N",
          inWords: "The log of a product equals the sum of the logs.",
          symbols: [
            { symbol: "M,\\ N", meaning: "positive numbers or expressions being multiplied." },
            { symbol: "b", meaning: "the base. It is the same on every log, with $b>0$ and $b\\neq1$." },
            { symbol: "MN", meaning: "$M$ times $N$." },
          ],
          use: "Expand a log of a product into a sum, or condense a sum of same-base logs. There is no rule for $\\log(M+N)$.",
          example: "$\\log_2(4\\cdot8)=\\log_24+\\log_28=2+3=5$, and $\\log_232=5$.",
          formulaId: "u3.product-rule",
        },
        {
          type: "equation",
          name: "Quotient rule for logarithms",
          latex: "\\log_b\\!\\left(\\frac{M}{N}\\right)=\\log_b M-\\log_b N",
          inWords: "The log of a quotient equals the log of the top minus the log of the bottom.",
          symbols: [
            { symbol: "M", meaning: "the top (numerator), positive." },
            { symbol: "N", meaning: "the bottom (denominator), positive." },
            { symbol: "b", meaning: "the base, the same on each log, with $b>0$ and $b\\neq1$." },
          ],
          use: "Turn a log of a fraction into a difference. The order matters: top minus bottom.",
          example: "$\\log_2\\dfrac{32}{4}=\\log_232-\\log_24=5-2=3$, and $\\log_28=3$.",
          formulaId: "u3.quotient-rule",
        },
        {
          type: "example",
          title: "Solving a log equation by condensing",
          problem: "Solve $\\log_2x+\\log_2(x-6)=4$.",
          steps: [
            { text: "Both logs have base 2, so the product rule joins them.", math: "\\log_2\\big(x(x-6)\\big)=4" },
            { text: "Rewrite as an exponential: $\\log_2 u=4$ means $u=2^4=16$.", math: "x(x-6)=16\\;\\Rightarrow\\;x^2-6x-16=0" },
            { text: "Factor: two numbers that multiply to $-16$ and add to $-6$ are $-8$ and $2$.", math: "(x-8)(x+2)=0\\;\\Rightarrow\\;x=8\\text{ or }x=-2" },
            { text: "Check both in the original equation. $x=8$: $\\log_28+\\log_22=3+1=4$, which is true. $x=-2$ makes $x$ and $x-6$ negative, and you cannot take the log of a negative number.", math: "x=-2\\text{ is extraneous}" },
          ],
          answer: "$x=8$ only.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "You cannot take the log of a negative number or of zero. After you condense and solve, always substitute back. A solution that makes any log argument zero or negative is **extraneous** and must be thrown out.",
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
            ["Writing $r=6$ for 6%", "The formula needs a decimal. $1+6/4=2.5$ would multiply the balance by 2.5 every quarter.", "Divide the percent by 100: $r=0.06$."],
            ["Using $t$ instead of $nt$ as the exponent", "Interest is added $n$ times a year, so after $t$ years there are $nt$ periods.", "Compute $nt$ on its own line first."],
            ["Using the $e$ formula for monthly interest", "The two formulas model different situations.", "Underline the compounding word."],
            ["Forgetting to divide by $n$ when solving for time", "The log expression equals $nt$, not $t$.", "Divide by $n\\ln(1+r/n)$ as the last step."],
            ["Rounding $1+r/n$ early", "A tiny rounding error is multiplied hundreds of times by the exponent.", "Type the whole expression or store the unrounded value."],
            ["Thinking a bigger principal doubles faster", "In $2P=P(\\ldots)$ the $P$ divides out.", "Check that $P$ cancels."],
            ["Using $\\log$ instead of $\\ln$ for $e^{rt}$", "$\\ln$ is the exact inverse of $e^x$. Using $\\log$ breaks the cancellation.", "Use $\\ln$ with $e$. Use the same log type on both sides."],
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: "Round only at the end: money to the nearest cent, rates to the nearest 0.01%, and times to the number of decimals the question asks for (Mr. Gloade's key often uses 3 or 4).",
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
            "**Choosing the model:** the question gives a compounding word and you must pick the correct formula and the correct $n$.",
            "**Computing the amount:** substitute, simplify $r/n$ and $nt$, evaluate once and round to the cent.",
            "**Comparing schedules:** more frequent compounding gives more money, with continuous the largest. The differences are only a few dollars.",
            "**Solving for time:** divide by $P$, take a log, use the power rule, divide by $n\\ln(1+r/n)$. Doubling and tripling do not need $P$.",
            "**Solving for $P$ or $r$:** divide by the growth factor for $P$. Take the $nt$-th root, subtract 1, multiply by $n$ for $r$.",
            "**Growth models:** use two data points to find $k$ in $A_0e^{kt}$, then predict. Mr. Gloade's challenge is a population of Mexico.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "On a calculator, put parentheses around the whole base and the exponent: $2000\\,(1+0.06/4)^{\\wedge}(4\\cdot8)$. Many wrong answers come from typing the exponent without parentheses.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      ["Simple versus compound interest", "Compound interest earns on the principal and on earlier interest", "Compound growth multiplies by the same factor each period (exponential)."],
      ["Scheduled compounding", "$A=P\\left(1+\\dfrac rn\\right)^{nt}$", "Use $r$ as a decimal, $t$ in years, $n$ from the table. Exponent is $nt$."],
      ["Continuous compounding", "$A=Pe^{rt}$", "Use when the problem says \"continuously\". No $n$. Gives the most money."],
      ["Value of $n$", "Annual 1, semiannual 2, quarterly 4, monthly 12, weekly 52, daily 365", "More frequent gives slightly more, with shrinking gains."],
      ["Time (scheduled)", "$t=\\dfrac{\\ln(A/P)}{n\\ln(1+r/n)}$", "Divide by $P$, take $\\ln$, use the power rule, divide by $n\\ln(1+r/n)$."],
      ["Time (continuous)", "$t_2=\\dfrac{\\ln2}{r}$, $t=\\dfrac{\\ln(A/P)}{r}$", "$P$ cancels, so the doubling time is the same for any principal."],
      ["Principal and rate", "$P=\\dfrac{A}{(1+r/n)^{nt}}$, $r=n[(A/P)^{1/(nt)}-1]$", "Divide for $P$. For $r$: root, subtract 1, multiply by $n$."],
      ["Growth model from two points", "$k=\\dfrac{\\ln(A_2/A_1)}{t_2-t_1}$", "Find $k$, then predict with $A_0e^{kt}$. Use the unrounded $k$."],
      ["Log rules", "Power: $\\log_b M^p=p\\log_b M$. Product: sum. Quotient: difference.", "Power rule solves for time. Check for extraneous solutions."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u3.compound-interest.identify-parts",
    "u3.compound-interest.amount",
    "u3.compound-interest.solve-time",
    "u3.compound-interest.principal-or-rate",
    "u3.continuous-growth.choose-model",
    "u3.continuous-growth.amount",
    "u3.continuous-growth.doubling-time",
    "u3.continuous-growth.two-point",
  ],
};
