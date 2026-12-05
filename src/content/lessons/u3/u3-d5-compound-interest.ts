import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d5-compound-interest",
  objectives: [
    "I can identify $A$, $P$, $r$, $t$ and $n$ in the compound-interest formulas $A=P(1+\\tfrac rn)^{nt}$ and $A=Pe^{rt}$.",
    "I can compute the amount for annual, semiannual, quarterly, monthly, weekly, daily and continuous compounding.",
    "I can solve for time with logarithms (including doubling and tripling time) and for principal or rate algebraically.",
    "I can compare compounding frequencies and explain why continuous compounding is the limit.",
    "I can use $A=Pe^{rt}$ as a general growth model and find $k$ from two data points.",
  ],
  intuition:
    "With simple interest you earn on the original deposit only. With compound interest you also earn on the interest you already earned, so the balance grows by a bigger step each period. The more often interest is added, the more often interest earns interest, so the balance grows a little faster. If interest is added at every instant, you get the continuous formula with the number $e$, which is the ceiling no schedule can beat.",
  vocabulary: [
    { term: "Principal ($P$)", definition: "The money you start with." },
    { term: "Accumulated amount ($A$)", definition: "The money you end with, principal plus all interest." },
    { term: "Compounding periods per year ($n$)", definition: "Annually 1, semiannually 2, quarterly 4, monthly 12, weekly 52, daily 365." },
    { term: "Continuous compounding", definition: "Interest added at every instant. The formula is $A=Pe^{rt}$ and there is no $n$." },
    { term: "Doubling time", definition: "The time for an amount to become $2P$. The principal cancels out of the equation, so it is the same for any starting amount." },
  ],
  formulaIds: [
    "u3.compound-interest",
    "u3.continuous-interest",
    "u3.compound-time",
    "u3.compound-principal-rate",
    "u3.continuous-doubling",
    "u3.continuous-two-point",
    "u3.power-rule",
    "u3.product-rule",
    "u3.quotient-rule",
  ],
  sections: [
    {
      id: "interest-on-interest",
      title: "Interest that earns interest",
      body:
        "Put \\$1,000 in an account at 8% per year. After one year you have \\$1,080. In year two the 8% is taken of \\$1,080, not \\$1,000, so you earn \\$86.40 instead of \\$80.\n\nCompounding more often than once a year makes this effect stronger. Play with the explorer to compare how much each schedule gives.",
      visual: { kind: "compound-interest-explorer", caption: "Change the compounding frequency and the time. Notice how little changes once compounding is already frequent." },
    },
    {
      id: "name-the-parts",
      title: "Two formulas and what each letter means",
      body:
        "Class gives two formulas. \"Other compounds\" is $A=P\\left(1+\\dfrac rn\\right)^{nt}$ and \"compounded continuously\" is $A=Pe^{rt}$. In both, $A$ is the amount you end with, $P$ is the principal you start with, $r$ is the rate as a **decimal**, and $t$ is the time in **years**.\n\nThe word in the problem tells you which formula to use: \"quarterly\", \"monthly\" or \"daily\" means the first, and \"continuously\" means the second.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Compounded", "n"],
          rows: [["Annually", "1"], ["Semiannually", "2"], ["Quarterly", "4"], ["Monthly", "12"], ["Weekly", "52"], ["Daily", "365"]],
        },
        caption: "The value of $n$ is how many times per year interest is added.",
      },
      callout: { tone: "warning", text: "Use $r=0.06$ for 6%, never 6. And remember the exponent is $n\\cdot t$, not just $t$." },
    },
    {
      id: "compute-amount",
      title: "Computing the amount",
      body:
        "Write the substitution first, then calculate. For \\$2,000 at 6% compounded quarterly for 8 years: $n=4$, $t=8$, so $nt=32$ and $r/n=0.015$. Then $A=2000(1.015)^{32}\\approx\\$3{,}220.65$.\n\nType it in one line and do not round $1.015$ in the middle. Round the final answer to the nearest cent.",
    },
    {
      id: "frequency-compare",
      title: "More frequent compounding, a little more money",
      body:
        "Here is \\$1,000 at 8% for 4 years under each schedule: annual \\$1,360.49, semiannual \\$1,368.57, quarterly \\$1,372.79, monthly \\$1,375.67, weekly \\$1,376.79, daily \\$1,377.08, continuous \\$1,377.13.\n\nEach step up helps less than the last. Continuous compounding is the limit, so no schedule gives more. For doubling time at 4% the same pattern holds: 17.67 years annually, 17.33 years daily or continuously. The time to double is shortest for continuous.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Compounding", "Amount after 4 years"],
          rows: [
            ["Annually", "\\$1,360.49"],
            ["Quarterly", "\\$1,372.79"],
            ["Monthly", "\\$1,375.67"],
            ["Daily", "\\$1,377.08"],
            ["Continuously", "\\$1,377.13"],
          ],
          caption: "\\$1,000 at 8%. The gap shrinks as the compounding gets more frequent.",
        },
      },
    },
    {
      id: "solve-time",
      title: "Solving for time with logs",
      body:
        "For a time or target problem, divide by $P$ first, then take a log of both sides and use the power rule $\\log(M^p)=p\\log M$ to bring the exponent down. For $1.04^{t}=2$ this gives $t\\ln1.04=\\ln2$, so $t=\\dfrac{\\ln2}{\\ln1.04}\\approx17.67$.\n\nIf the exponent is $nt$, the log expression equals $nt$, so remember to divide by $n$ at the end. For doubling set $A=2P$; the $P$ cancels, so a bigger deposit does not double faster.",
      callout: { tone: "teacher", text: "Mr. Gloade writes the doubling equation for continuous growth as $\\ln_e 2=0.04t$ and rounds times to 3 or 4 decimals in the key." },
    },
    {
      id: "solve-principal-rate",
      title: "Solving for principal or rate",
      body:
        "For the principal, divide $A$ by the growth factor: $P=\\dfrac{A}{(1+r/n)^{nt}}$. This is the money needed today to reach a goal.\n\nFor the rate, no logs are needed. Divide by $P$, take the $nt$-th root of both sides, subtract 1, then multiply by $n$. Convert to a percent at the very end, and round the rate to the nearest 0.01% only then.",
    },
  ],
  examples: [
    {
      id: "e1-quarterly",
      title: "Amount with quarterly compounding",
      difficulty: 1,
      problem: "\\$2,000 is invested at 6% compounded quarterly for 8 years. Find the amount.",
      steps: [
        { text: "Identify the parts: $P=2000$, $r=0.06$, $n=4$ (quarterly), $t=8$." },
        { text: "Write the formula with the substitution first.", math: "A=2000\\left(1+\\dfrac{0.06}{4}\\right)^{4\\cdot8}" },
        { text: "Simplify the inside and the exponent: $0.06/4=0.015$ and $4\\cdot8=32$.", math: "A=2000(1.015)^{32}" },
        { text: "Evaluate in one line and round to the cent.", math: "A\\approx3220.65" },
      ],
      answer: "$A\\approx\\$3{,}220.65$",
    },
    {
      id: "e2-continuous",
      title: "Continuous compounding amount",
      difficulty: 2,
      problem: "\\$1,500 grows at 4.5% compounded continuously for 10 years. Find the amount.",
      steps: [
        { text: "\"Continuously\" means the $e$ formula and no $n$.", math: "A=Pe^{rt}" },
        { text: "Substitute $P=1500$, $r=0.045$, $t=10$. The exponent is $0.045\\cdot10=0.45$.", math: "A=1500\\,e^{0.45}" },
        { text: "Evaluate: $e^{0.45}\\approx1.56831$.", math: "A\\approx1500(1.56831)=2352.47" },
      ],
      answer: "$A\\approx\\$2{,}352.47$",
    },
    {
      id: "e3-doubling",
      title: "Doubling time, continuous and monthly",
      difficulty: 3,
      problem: "How long does it take money to double at 3.5% (a) compounded continuously, (b) compounded monthly?",
      steps: [
        { text: "Double means $A=2P$. The principal cancels, so we can ignore it.", math: "2=e^{0.035t}" },
        { text: "(a) Take $\\ln$ of both sides, using $\\ln e^{u}=u$.", math: "\\ln 2=0.035t\\;\\Rightarrow\\;t=\\dfrac{\\ln2}{0.035}\\approx19.80" },
        { text: "(b) Monthly: $n=12$ and $r/n=0.035/12$.", math: "2=\\left(1+\\dfrac{0.035}{12}\\right)^{12t}" },
        { text: "Take $\\ln$ and bring the exponent down with the power rule.", math: "\\ln2=12t\\,\\ln(1.0029167)" },
        { text: "Divide by $12\\ln(1.0029167)$, which includes the $n$.", math: "t=\\dfrac{\\ln 2}{12\\ln(1.0029167)}\\approx19.83" },
      ],
      answer: "Continuous: about $19.80$ years. Monthly: about $19.83$ years. Continuous is slightly faster.",
    },
    {
      id: "e4-rate",
      title: "Solving for the interest rate",
      difficulty: 4,
      problem: "\\$5,000 grows to \\$7,000 in 5 years compounded monthly. Find the annual rate to the nearest 0.01%.",
      steps: [
        { text: "$P=5000$, $A=7000$, $n=12$, $t=5$, so $nt=60$.", math: "7000=5000\\left(1+\\dfrac r{12}\\right)^{60}" },
        { text: "Divide by 5000.", math: "1.4=\\left(1+\\dfrac r{12}\\right)^{60}" },
        { text: "Take the 60th root of both sides.", math: "1+\\dfrac r{12}=1.4^{1/60}\\approx1.0056236" },
        { text: "Subtract 1 and multiply by 12.", math: "r=12(0.0056236)\\approx0.06748" },
        { text: "Convert to a percent. Check: $5000(1+0.06748/12)^{60}\\approx7000$.", math: "r\\approx6.75\\%" },
      ],
      answer: "$r\\approx6.75\\%$ per year.",
    },
    {
      id: "e5-two-point",
      title: "Growth rate from two data points",
      difficulty: 5,
      problem: "A population is 8.4 million at $t=0$ and 10.1 million at $t=6$ years. Assuming $A=A_0e^{kt}$, find $k$ and predict the population at $t=15$.",
      steps: [
        { text: "$A_0=8.4$ because $t=0$ gives $e^0=1$. Use the second point to find $k$.", math: "10.1=8.4\\,e^{6k}" },
        { text: "Divide by 8.4.", math: "\\dfrac{10.1}{8.4}=e^{6k}" },
        { text: "Take $\\ln$ of both sides, then divide by 6.", math: "6k=\\ln\\dfrac{10.1}{8.4}\\;\\Rightarrow\\;k\\approx0.03072" },
        { text: "Predict $t=15$ using the unrounded $k$.", math: "A(15)=8.4\\,e^{0.03072\\cdot15}\\approx13.3" },
      ],
      answer: "$k\\approx0.0307$ (a continuous growth rate of about 3.07% per year); $A(15)\\approx13.3$ million.",
    },
  ],
  checkpoints: [
    { id: "cp-identify", afterSection: "name-the-parts", question: { templateId: "u3.compound-interest.identify-parts", difficulty: 1 } },
    { id: "cp-amount", afterSection: "compute-amount", question: { templateId: "u3.compound-interest.amount", difficulty: 2 } },
    { id: "cp-model", afterSection: "frequency-compare", question: { templateId: "u3.continuous-growth.choose-model", difficulty: 1 } },
    {
      id: "cp-doubling-static",
      afterSection: "solve-time",
      question: {
        prompt: "How many years does it take money to double at 6% compounded continuously? Round to the nearest hundredth.",
        answer: { kind: "numeric", value: Math.log(2) / 0.06, places: 2 },
        answerDisplay: "11.55",
        hints: ["Set $A=2P$ in $A=Pe^{rt}$ and cancel $P$.", "Take $\\ln$ of both sides and divide by 0.06."],
        solution: [
          { text: "Set up the doubling equation.", math: "2=e^{0.06t}" },
          { text: "Take $\\ln$ and divide.", math: "t=\\dfrac{\\ln2}{0.06}\\approx11.55" },
        ],
        inputHint: "Round to 2 decimal places",
      },
    },
    { id: "cp-time", afterSection: "solve-time", question: { templateId: "u3.compound-interest.solve-time", difficulty: 3 } },
    { id: "cp-pr", afterSection: "solve-principal-rate", question: { templateId: "u3.compound-interest.principal-or-rate", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Writing $r=6$ instead of $r=0.06$ for a 6% rate.",
      why: "The formulas need the rate as a decimal. Using 6 would multiply the balance by $1+6/4=2.5$ every quarter.",
      fix: "Move the decimal two places left before substituting.",
      id: "formula-confusion",
    },
    {
      mistake: "Forgetting to multiply $n\\cdot t$ in the exponent, as in $2000(1.015)^{8}$.",
      why: "Interest is added $n$ times per year, so after $t$ years it has been added $nt$ times.",
      fix: "Compute $nt$ separately before typing it in the calculator.",
      id: "formula-confusion",
    },
    {
      mistake: "Using $A=P(1+r/n)^{nt}$ for a \"compounded continuously\" problem, or $Pe^{rt}$ for a monthly problem.",
      why: "The two formulas model different situations. Continuous compounding has no $n$.",
      fix: "Underline the compounding word in the problem and pick the formula to match.",
      id: "formula-confusion",
    },
    {
      mistake: "When solving $12t\\ln(1.0029167)=\\ln2$, giving the answer as $\\dfrac{\\ln2}{\\ln1.0029167}$ without dividing by 12.",
      why: "The log expression equals $nt$, not $t$.",
      fix: "Divide the whole fraction by $n$ as the last step.",
    },
    {
      mistake: "Rounding $1+\\tfrac rn$ to 1.0008 (or 1.0029) before raising it to a power.",
      why: "Tiny rounding differences are magnified hundreds of times by the exponent and change the cents or the years.",
      fix: "Type the whole expression into the calculator or store the unrounded factor.",
      id: "rounding",
    },
    {
      mistake: "Thinking a larger principal doubles in less time.",
      why: "When you set $A=2P$ the $P$ divides out of both sides, so doubling time depends only on the rate and the compounding.",
      fix: "Check that $P$ cancels before assuming you need its value.",
    },
  ],
  practice: {
    templateIds: [
      "u3.compound-interest.identify-parts",
      "u3.compound-interest.amount",
      "u3.compound-interest.solve-time",
      "u3.compound-interest.principal-or-rate",
      "u3.continuous-growth.choose-model",
      "u3.continuous-growth.amount",
      "u3.continuous-growth.doubling-time",
      "u3.continuous-growth.two-point",
      "u3.growth-decay.evaluate",
      "u3.exp-applications.time-to-target",
      "u3.log-properties.expand",
      "u3.log-properties.condense",
      "u3.log-properties.true-statements",
    ],
  },
  mastery: {
    templateIds: [
      "u3.compound-interest.amount",
      "u3.compound-interest.solve-time",
      "u3.continuous-growth.amount",
      "u3.continuous-growth.doubling-time",
      "u3.exp-applications.time-to-target",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade's strip reads \"Compound Continuously: $A=Pe^{rt}$\" and \"Other Compounds: $A=P(1+\\tfrac rn)^{nt}$\", where $A$ is the amount accumulated, $P$ the principal, $r$ the rate, $t$ the time and $n$ the number of compounds per year, with the n table annually 1 through daily 365. He writes the rate in decimal form, shows the substitution first, and boxes the answer rounded to cents.\n\nFor time problems he divides by $P$, takes a log (change of base or a log of both sides, using the log power rule he calls \"Property 5\") and divides by $n$. Rates are rounded to the nearest 0.01% and times are given to 3 or 4 decimals in the key. The Q3 investigation compares six compounding frequencies for doubling time at 4%, and the challenge is the Mexico population model, using two data points to find a continuous growth rate and predict 2020.",
  supplemental: [
    {
      title: "Logarithm properties: product, quotient and power rules",
      body:
        "Three rules let you combine or split logs of the same base:\n\n- Product: $\\log_b(MN)=\\log_bM+\\log_bN$\n- Quotient: $\\log_b\\dfrac MN=\\log_bM-\\log_bN$\n- Power: $\\log_b(M^p)=p\\log_bM$\n\n**Expand** $\\ln\\dfrac{x^3(x-1)}{y^2}$: $3\\ln x+\\ln(x-1)-2\\ln y$. **Condense** $2\\log_3x+\\log_3(x+1)-\\log_35$: $\\log_3\\dfrac{x^2(x+1)}{5}$.\n\nThere is no rule for $\\log(M+N)$. Solve $\\log_2x+\\log_2(x-6)=4$: condense to $\\log_2\\big(x(x-6)\\big)=4$, so $x^2-6x=16$, and $(x-8)(x+2)=0$. Check: $x=8$ gives $\\log_28+\\log_22=3+1=4$ (valid). $x=-2$ makes the arguments negative, so it is extraneous.",
      reason: "The teacher's notes use only the power rule (as a time-solving tool). Product and quotient rules, expanding and condensing, and extraneous roots after condensing are in the NC standard but not in his unit.",
    },
    {
      title: "Effective annual yield: comparing schedules with one number",
      body:
        "The annual percentage yield (APY) is the single annual rate that would give the same growth as a compounding schedule: $\\text{APY}=\\left(1+\\dfrac rn\\right)^n-1$. For 6% compounded monthly, $(1.005)^{12}-1\\approx6.168\\%$. For 6% compounded continuously, $e^{0.06}-1\\approx6.184\\%$. Higher APY means a better account.",
      reason: "Effective annual yield is a standard application of compound interest that is not in the teacher's materials.",
    },
    {
      title: "Where $e$ comes from",
      body:
        "Imagine 100% interest on \\$1, compounded $n$ times in one year: $(1+\\tfrac1n)^n$. For $n=1$ you get 2. For $n=10$, about 2.5937. For $n=100$, 2.7048. For $n=1000$, 2.7169. For $n=1{,}000{,}000$, 2.71828. The values settle toward a limit, and that limit is $e\\approx2.71828$. Continuous compounding is this limiting process applied to any rate.",
      reason: "The teacher introduces $e$ only as a base and in $A=Pe^{rt}$, with no limit definition. This shows why the formula has $e$.",
    },
  ],
  corrections: [
    {
      source: "Day 5 Compound Interest Notes - Key.pdf, p.1, question 2",
      issue: "The key gives $A=\\$797.83$ for \\$500 at 2.5% compounded quarterly for 15 years.",
      correction: "$500\\left(1+\\tfrac{0.025}{4}\\right)^{60}\\approx\\$726.65$.",
    },
    {
      source: "Day 5 Compound Interest homework.pdf, problem 4 vs. u2d5hwkey.pdf, p.2",
      issue: "The problem says to solve \"graphically, not algebraically\", but the key solves it algebraically with a log of base 1.000961538 and shows no graphical work. Keys for problems 7 to 9 are not provided.",
      correction: "Either solve algebraically as in the key, or graph both sides and find the intersection. The two methods give the same answer, so the key's value can be used as a check. Problems 7 to 9 have no posted key, so check them by substituting back.",
    },
  ],
};
