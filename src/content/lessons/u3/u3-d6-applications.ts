import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d6-applications",
  objectives: [
    "I can choose the correct model: continuous, compound, growth or decay by percent, or half-life.",
    "I can use logarithmic scales (pH and Richter magnitude) in both directions: evaluate the log and solve for the input.",
    "I can write a half-life function $y=y_0(\\tfrac12)^{x/h}$ and use it to find an amount and a time.",
    "I can model appreciation and depreciation with $y=y_0(1\\pm r)^t$ and solve for the time to reach a target.",
    "I can round to the precision the problem requests (nearest tenth, hundredth, thousandth or \"do not round\").",
  ],
  intuition:
    "Real quantities that change by the same percent, or the same factor, each period follow an exponential model. When you need to know WHEN a quantity reaches a target, you are solving for an exponent, and that takes a log. Some scales, like pH and earthquake magnitude, are logarithmic on purpose: each step up multiplies the underlying quantity, so a modest number covers a huge range.",
  vocabulary: [
    { term: "Appreciation / depreciation", definition: "Growth or loss in value by a fixed percent per period, modeled by $y=y_0(1\\pm r)^t$." },
    { term: "Half-life", definition: "The time for an amount to fall to half. The model is $y=y_0(\\tfrac12)^{x/h}$ where $h$ is the half-life." },
    { term: "pH", definition: "A log scale for acidity: $\\mathrm{pH}=-\\log[H^+]$. Below 7 is acidic, 7 is neutral, above 7 is basic (for water at room temperature)." },
    { term: "Richter magnitude", definition: "A log scale for earthquake size. In class: $R=2.784+0.682\\log E$." },
    { term: "init", definition: "The class notation for the starting value $y_0$ (or $P$)." },
  ],
  formulaIds: [
    "u3.compound-interest",
    "u3.continuous-interest",
    "u3.growth-decay-model",
    "u3.half-life",
    "u3.ph-scale",
    "u3.richter-scale",
    "u3.power-rule",
  ],
  sections: [
    {
      id: "pick-model",
      title: "Pick the model from the wording",
      body:
        "Mr. Gloade's reference strip puts all five exponential models side by side. The key words choose the model: \"compounded continuously\", \"other compounds\", \"increasing or decreasing by a percent\", and \"half-life\".\n\nWrite the model first, plug in the known values, then decide whether you are solving for an amount (evaluate) or a time (use logs).",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Key words", "Model"],
          rows: [
            ["compounded continuously", "$A=Pe^{rt}$"],
            ["compounded monthly, quarterly, daily...", "$A=P\\left(1+\\tfrac rn\\right)^{nt}$"],
            ["appreciates or depreciates by $r$ per year", "$y=y_0(1\\pm r)^t$"],
            ["half-life of $h$", "$y=y_0\\left(\\tfrac12\\right)^{x/h}$"],
          ],
        },
        caption: "Choose the row before you touch a calculator.",
      },
    },
    {
      id: "log-scales",
      title: "Log scales: pH and Richter magnitude",
      body:
        "For pH, $\\mathrm{pH}=-\\log[H^+]$. A concentration like $3.2\\times10^{-5}$ is tiny, and its negative log is a pH of about 4.49. The minus sign matters: without it the pH comes out negative. To go backwards, $[H^+]=10^{-\\mathrm{pH}}$, so $10^{-2.5}$, not $10^{2.5}$.\n\nThe Richter model $R=2.784+0.682\\log E$ works the same way. To find $E$, subtract 2.784, divide by 0.682, then raise 10 to that power.",
    },
    {
      id: "half-life",
      title: "Half-life: halving every h units",
      body:
        "Every $h$ days the amount is cut in half, so after $x$ days it has been halved $x/h$ times: $y=y_0\\left(\\tfrac12\\right)^{x/h}$. The half-life belongs in the **denominator** of the exponent.\n\nTo find a time to a target, divide by $y_0$ and take a log: $\\left(\\tfrac12\\right)^{x/h}=\\dfrac{y}{y_0}$ gives $x=h\\cdot\\dfrac{\\ln(y/y_0)}{\\ln(1/2)}$.",
      visual: { kind: "growth-decay-explorer", caption: "Try a half-life and watch the curve level off toward zero." },
    },
    {
      id: "percent-models",
      title: "Appreciation and depreciation",
      body:
        "A 20% yearly loss multiplies the value by $1-0.20=0.80$ each year: $y=y_0(0.80)^t$. A 1.25% yearly gain multiplies by $1.0125$. Use $(1-r)$ for decay and $(1+r)$ for growth, with $r$ as a decimal.\n\nTo find when a value reaches a target, divide by $y_0$ and solve the exponential: $(0.8)^t=\\dfrac{\\text{target}}{y_0}$ gives $t=\\dfrac{\\ln(\\text{target}/y_0)}{\\ln0.8}$. Both logs are negative, so the time is positive.",
      callout: { tone: "teacher", text: "Mr. Gloade specifies the rounding in bold on each part (nearest 0.1, 0.001, 0.01, or \"do not round\"). Read it before you type your answer." },
    },
    {
      id: "time-target",
      title: "Solving for time: one routine for every model",
      body:
        "1. Divide by the starting value so the exponential stands alone.\n2. Take $\\ln$ of both sides and use $\\ln(M^p)=p\\ln M$.\n3. Divide by the log of the base factor.\n\nFor half-life the base factor is $\\tfrac12$. For depreciation it is $1-r$. Keep the calculator's full precision until the last line.",
    },
  ],
  examples: [
    {
      id: "e1-depreciation",
      title: "Value after depreciation",
      difficulty: 1,
      problem: "A car worth \\$18,000 loses 15% of its value each year. What is it worth after 4 years?",
      steps: [
        { text: "Depreciation means the factor is $1-r$. With $r=0.15$ the factor is $0.85$.", math: "y=18000(1-0.15)^{t}" },
        { text: "Substitute $t=4$.", math: "y=18000(0.85)^4" },
        { text: "Evaluate: $(0.85)^4=0.52200625$.", math: "y\\approx18000(0.522006)=9396.11" },
      ],
      answer: "About $\\$9{,}396.11$",
    },
    {
      id: "e2-ph",
      title: "pH in both directions",
      difficulty: 2,
      problem: "(a) A drink has $[H^+]=3.2\\times10^{-5}$ mol/L. Find its pH. Is it acidic or basic? (b) What concentration has pH 8.3?",
      steps: [
        { text: "(a) Use $\\mathrm{pH}=-\\log[H^+]$ and keep the minus sign.", math: "\\mathrm{pH}=-\\log(3.2\\times10^{-5})" },
        { text: "Evaluate on the calculator, then compare to 7.", math: "\\mathrm{pH}\\approx4.49\\;<\\;7\\ \\Rightarrow\\ \\text{acidic}" },
        { text: "(b) Solve $\\mathrm{pH}=-\\log[H^+]$ for the concentration: rewrite as an exponential.", math: "[H^+]=10^{-\\mathrm{pH}}=10^{-8.3}" },
        { text: "Evaluate. A pH above 7 should be a very small concentration, which matches.", math: "[H^+]\\approx5.01\\times10^{-9}\\text{ mol/L}" },
      ],
      answer: "(a) pH $\\approx4.49$ (acidic). (b) $[H^+]\\approx5.01\\times10^{-9}$ mol/L.",
    },
    {
      id: "e3-half-life",
      title: "Half-life: amount and time",
      difficulty: 3,
      problem: "An 80 g sample of an isotope has a half-life of 12 days. (a) Write the function. (b) How much remains after 30 days? (c) When will 25 g remain? Round to the nearest hundredth.",
      steps: [
        { text: "(a) The half-life 12 goes in the denominator of the exponent.", math: "y=80\\left(\\tfrac12\\right)^{x/12}" },
        { text: "(b) Substitute $x=30$. The exponent is $30/12=2.5$.", math: "y=80(0.5)^{2.5}\\approx14.14\\text{ g}" },
        { text: "(c) Set $y=25$ and divide by 80 to isolate the power.", math: "25=80(0.5)^{x/12}\\;\\Rightarrow\\;0.3125=(0.5)^{x/12}" },
        { text: "Take $\\ln$ of both sides and use the power rule.", math: "\\ln0.3125=\\dfrac{x}{12}\\ln0.5" },
        { text: "Solve for $x$. Both logs are negative, so $x$ is positive.", math: "x=12\\cdot\\dfrac{\\ln0.3125}{\\ln0.5}\\approx20.14\\text{ days}" },
        { text: "Check: after 12 days (one half-life) 40 g remain and after 24 days 20 g remain, so 25 g should occur between 12 and 24 days.", math: "12<20.14<24\\ \\checkmark" },
      ],
      answer: "$y=80(\\tfrac12)^{x/12}$; about $14.14$ g after 30 days; 25 g remains after about $20.14$ days.",
    },
    {
      id: "e4-richter",
      title: "Richter model: invert the log",
      difficulty: 4,
      problem: "Use $R=2.784+0.682\\log E$. (a) Find $R$ if $E=2000$. (b) Find $E$ for a magnitude $R=5.9$ quake. Do not round $E$ until the end.",
      steps: [
        { text: "(a) Substitute $E=2000$. $\\log2000\\approx3.3010$.", math: "R=2.784+0.682(3.3010)\\approx5.04" },
        { text: "(b) Substitute $R=5.9$ and subtract 2.784 first.", math: "5.9=2.784+0.682\\log E\\;\\Rightarrow\\;3.116=0.682\\log E" },
        { text: "Divide by 0.682 to isolate the log.", math: "\\log E=\\dfrac{3.116}{0.682}\\approx4.5689" },
        { text: "Rewrite in exponential form with base 10.", math: "E=10^{4.5689}" },
        { text: "Evaluate with the unrounded exponent.", math: "E\\approx37{,}061" },
      ],
      answer: "(a) $R\\approx5.04$. (b) $E\\approx37{,}061$ (in the units of the model).",
    },
    {
      id: "e5-appreciation",
      title: "Appreciation: time to reach a target",
      difficulty: 5,
      problem: "A classic car worth \\$2,400,000 appreciates 1.25% per year. (a) Its value in 5 years. (b) How many years until it is worth \\$3,200,000?",
      steps: [
        { text: "Appreciation uses the factor $1+r=1.0125$.", math: "y=2{,}400{,}000(1.0125)^{t}" },
        { text: "(a) Substitute $t=5$.", math: "y=2{,}400{,}000(1.0125)^5\\approx2{,}553{,}797" },
        { text: "(b) Set $y=3{,}200{,}000$ and divide by the starting value. The ratio simplifies to $\\tfrac43$.", math: "1.0125^{t}=\\dfrac{3{,}200{,}000}{2{,}400{,}000}=\\dfrac43" },
        { text: "Take $\\ln$ and use the power rule.", math: "t\\ln1.0125=\\ln\\tfrac43" },
        { text: "Divide.", math: "t=\\dfrac{\\ln(4/3)}{\\ln1.0125}\\approx23.16\\text{ years}" },
        { text: "Check: $1.0125^{23.16}\\approx1.333$, which matches $\\tfrac43$.", math: "1.0125^{23.16}\\approx1.3333\\ \\checkmark" },
      ],
      answer: "(a) About $\\$2{,}553{,}797$. (b) About $23.16$ years.",
    },
  ],
  checkpoints: [
    { id: "cp-setup", afterSection: "pick-model", question: { templateId: "u3.exp-applications.set-up", difficulty: 2 } },
    { id: "cp-ph", afterSection: "log-scales", question: { templateId: "u3.exp-applications.ph-scale", difficulty: 2 } },
    {
      id: "cp-half-life-static",
      afterSection: "half-life",
      question: {
        prompt: "A sample has a half-life of 10 days. What fraction of the sample is left after 30 days?",
        answer: { kind: "numeric", value: 0.125, exact: "1/8", lowestTerms: true },
        answerDisplay: "\\tfrac18",
        hints: ["How many half-lives is 30 days?", "Halve the sample once per half-life."],
        solution: [
          { text: "$30/10=3$ half-lives.", math: "x/h=3" },
          { text: "Halve three times.", math: "\\left(\\tfrac12\\right)^3=\\tfrac18" },
        ],
        inputHint: "A fraction or decimal",
      },
    },
    { id: "cp-growth", afterSection: "percent-models", question: { templateId: "u3.growth-decay.write-model", difficulty: 2 } },
    { id: "cp-target", afterSection: "time-target", question: { templateId: "u3.exp-applications.time-to-target", difficulty: 3 } },
    { id: "cp-richter", afterSection: "time-target", question: { templateId: "u3.exp-applications.richter", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Using $1+r$ for depreciation, or entering a 20% loss as a factor of $0.2$ (or 20).",
      why: "Losing 20% leaves 80%, so the factor is $1-0.20=0.80$. A factor of 0.2 would mean losing 80%.",
      fix: "Ask what fraction is left each period, then write that as the factor.",
      id: "formula-confusion",
    },
    {
      mistake: "Writing the half-life model as $y_0(\\tfrac12)^{h x}$ or $(\\tfrac12)^{h}$.",
      why: "$x/h$ counts how many half-lives have passed. A larger half-life should slow decay, so $h$ must be in the denominator.",
      fix: "Sanity check: when $x=h$ the amount should be exactly half of $y_0$.",
      id: "formula-confusion",
    },
    {
      mistake: "Forgetting the negative sign in $\\mathrm{pH}=-\\log[H^+]$ and getting a negative pH.",
      why: "$[H^+]$ is far less than 1, so its log is negative. The minus sign makes the pH positive.",
      fix: "Predict the sign: a typical pH is between 0 and 14.",
      id: "sign-error",
    },
    {
      mistake: "Solving $\\mathrm{pH}=2.5$ as $[H^+]=10^{2.5}$.",
      why: "$\\mathrm{pH}=-\\log[H^+]$, so $\\log[H^+]=-2.5$ and $[H^+]=10^{-2.5}\\approx0.0032$.",
      fix: "Isolate the log with its sign, then rewrite in exponential form.",
      id: "sign-error",
    },
    {
      mistake: "Rounding the exponent $(R-2.784)/0.682$ to 4.6 before raising 10 to it.",
      why: "A small change in the exponent of a power of 10 changes the answer by a large factor.",
      fix: "Carry the full calculator value into $10^{(\\ldots)}$ and round only the final $E$.",
      id: "rounding",
    },
  ],
  practice: {
    templateIds: [
      "u3.growth-decay.classify-table",
      "u3.growth-decay.read-model",
      "u3.growth-decay.write-model",
      "u3.growth-decay.evaluate",
      "u3.continuous-growth.choose-model",
      "u3.exp-applications.set-up",
      "u3.exp-applications.time-to-target",
      "u3.exp-applications.ph-scale",
      "u3.exp-applications.richter",
      "u3.exp-applications.when-equal",
      "u3.log-evaluate.calculator",
      "u3.solve-exp.isolate",
      "u3.solve-log.natural",
    ],
  },
  mastery: {
    templateIds: [
      "u3.growth-decay.evaluate",
      "u3.exp-applications.set-up",
      "u3.exp-applications.time-to-target",
      "u3.exp-applications.ph-scale",
      "u3.exp-applications.richter",
    ],
    count: 5,
    difficulties: [3],
  },
  teacherNotes:
    "Mr. Gloade's \"Exponential Formulas\" strip lists four models: Compounded Continuously $A=Pe^{rt}$, Other Compounds $A=P(1+\\tfrac rn)^{nt}$, Increasing/Decreasing (Appreciation/Depreciation) $y=\\text{init}(1\\pm r)^t$, and Half Life $y=\\text{init}(\\tfrac12)^{x/\\text{halflife}}$. He uses \"init\" for the starting value and writes the rate as $(1\\pm r)$ with $r$ a decimal.\n\nThe examples include a household base with a very small hydrogen-ion concentration (pH about 9), a soft drink at pH about 2.5, the Richter model $R=2.784+0.682\\log E$ in both directions (the energy comes out near $7\\times10^9$ GJ for a very large magnitude, do not round), a half-life isotope sample under 100 g with a half-life of about 53 days, a used car at 20% depreciation (value after 5 and 15 years and time to reach 55% of its price), and a classic car at 1.25% appreciation. He interprets pH against 7: acid below, base above.",
  supplemental: [
    {
      title: "Choosing linear, quadratic or exponential from a table",
      body: "First check that the $x$-values go up by the same step. Then compare the outputs.\n\n- Constant **first differences** (add the same amount each step): linear.\n- Constant **ratios** (multiply by the same factor each step): exponential.\n- Constant **second differences** (the differences change by a constant): quadratic.\n\nExample: $x=0,1,2,3$ with $y=3,6,12,24$. Differences are $3,6,12$ (not constant), but each ratio is $2$. So $y=3\\cdot2^x$. For $y=1,3,7,13$ the differences are $2,4,6$ and the second differences are both $2$: quadratic. If the $x$-values are not equally spaced, compare slopes or ratios per unit of $x$ instead.",
      reason: "In your study guide; not in Mr. Gloade's notes",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Skills You Need All Year, “Picking the right model from a table”",
      issue: "The difference and ratio tests are given without saying the $x$-values must be equally spaced.",
      correction: "Check that $x$ goes up by the same step first. Constant first differences mean linear, constant ratios mean exponential, constant second differences mean quadratic, all for equally spaced $x$.",
    },
    {
      source: "Day 6 Exp Word Problems Guided Notes.pdf (file title \"Compounded Interest Notes\"), no key posted",
      issue: "The file is labeled \"Compounded Interest Notes\" but covers applications (pH, Richter, half-life, depreciation and appreciation), and no answer key is posted.",
      correction: "Treat it as the applications notes. Verify every answer by substituting back into the model, and use the rounding instruction printed on each part.",
    },
  ],
};
