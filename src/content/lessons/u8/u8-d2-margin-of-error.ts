import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u8-d2-margin-of-error",
  objectives: [
    "I can explain margin of error as the natural variability of sample statistics, not as a mistake.",
    "I can estimate a margin of error from how much sample statistics vary.",
    "I can write a confidence interval as (estimate $-$ ME, estimate $+$ ME) and interpret it as a statement about the TRUE population value.",
    "I can estimate ME with $1/\\sqrt{n}$ and compute it with $2\\sqrt{\\hat{p}(1-\\hat{p})/n}$, and describe how sample size changes it.",
    "I can state the conditions that must hold for a margin of error to mean anything.",
  ],
  intuition:
    "If you flip a fair coin 20 times you will rarely get exactly 10 heads, and a second set of 20 flips will give a different answer. That natural wobble from sample to sample is what margin of error measures. A poll that reports 69% plus or minus 3.8% is not admitting a mistake. It is saying the true percent probably sits inside a window around the sample's 69%, and the window shrinks when more people are surveyed.",
  vocabulary: [
    { term: "Sampling variability", definition: "Different random samples from the same population give different statistics. This is normal." },
    { term: "Margin of error (ME)", definition: "How far a sample statistic can be expected to land from the true population value (about 95% of the time) because of random sampling. It is natural variability, not a mistake." },
    { term: "Confidence interval", definition: "A range of plausible values for the population parameter: (estimate $-$ ME, estimate $+$ ME)." },
    { term: "Sample proportion $\\hat{p}$", definition: "The fraction of the sample with the trait, $\\hat{p}=x/n$. It is a statistic that estimates the population proportion $p$." },
    { term: "Confidence level", definition: "How often intervals built this way capture the true value. We use about 95%, which is why the multiplier 2 appears." },
    { term: "Conditions", definition: "A random sample, and a sample large enough to have at least 10 successes and 10 failures. Without them the ME formulas do not apply." },
  ],
  formulaIds: [
    "u8.sample-proportion",
    "u8.margin-of-error-quick",
    "u8.margin-of-error-formula",
    "u8.confidence-interval-proportion",
    "u8.sample-size-for-margin",
  ],
  sections: [
    {
      id: "variability",
      title: "Samples wobble",
      body:
        "A fair coin has a population proportion of heads of 0.5. But a sample of 20 flips is a small slice, so its proportion bounces around 0.5. Repeat the 20 flips again and again and you get a spread of sample proportions.\n\nRun the simulator below with a few different sample sizes. Watch how the spread changes.",
      visual: { kind: "margin-of-error-simulator", props: { p: 0.5, n: 20 }, caption: "Each dot is the proportion from one random sample. Try changing n." },
    },
    {
      id: "estimate-me",
      title: "Estimating the margin of error from variation",
      body:
        "Here are 30 real simulated samples, each 20 flips of a fair coin, plotted as the proportion of heads. The mean of the 30 proportions is about 0.47, close to the true 0.5, and almost all of them land within 0.22 of 0.5. That reach, about 0.2, is the margin of error for samples of size 20.\n\nSo a single sample of 20 flips gives you the true proportion only to within about $\\pm 0.2$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "stat",
          chart: "dot",
          data: [0.35, 0.55, 0.6, 0.7, 0.55, 0.5, 0.55, 0.5, 0.25, 0.4, 0.5, 0.6, 0.65, 0.45, 0.3, 0.45, 0.35, 0.35, 0.55, 0.65, 0.4, 0.5, 0.5, 0.35, 0.4, 0.4, 0.45, 0.55, 0.4, 0.45],
          xLabel: "Sample proportion of heads (20 flips)",
          caption: "29 of the 30 sample proportions are between 0.28 and 0.72, which is 0.5 plus or minus 0.22.",
        },
      },
      callout: { tone: "teacher", text: "In class the margin of error is called natural variability. \"Not all errors are bad\": it is expected, not a blunder." },
    },
    {
      id: "interval",
      title: "Writing a confidence interval",
      body:
        "A **confidence interval** is the estimate plus and minus the margin of error:\n\n$$(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})$$\n\nA poll of 1,003 adults found 69% rated the economy good, with ME 3.8%. The interval is $(69-3.8,\\ 69+3.8)=(65.2\\%,\\ 72.8\\%)$.\n\nRead it as: *the TRUE percent of all adults who rate the economy good is probably between 65.2% and 72.8%*. It is a statement about one population percent, not about how people are split.",
      callout: { tone: "warning", text: "Do not say \"65.2% to 72.8% of people agree.\" The 69% already says how many in the sample agreed. The interval says where the TRUE percent probably is." },
    },
    {
      id: "formulas",
      title: "Computing the margin of error",
      body:
        "When the sample is random, there are two ways to get ME for a proportion at about 95% confidence.\n\n- **Quick estimate:** $\\text{ME}\\approx\\dfrac{1}{\\sqrt{n}}$. It only needs the sample size.\n- **With the sample result:** $\\text{ME}=2\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{n}}$.\n\nExample: $n=1003$ gives $1/\\sqrt{1003}\\approx 3.2\\%$, and with $\\hat{p}=0.69$ the formula gives about 2.9%. Both are in the same ballpark.",
      callout: { tone: "tip", text: "The quick estimate is the largest ME, matching $\\hat{p}=0.5$. The formula gives a smaller ME when $\\hat{p}$ is far from 0.5." },
    },
    {
      id: "sample-size",
      title: "Sample size and margin of error",
      body:
        "Because $n$ is under a square root, you need FOUR times as many people to cut the margin of error in HALF. Going from 400 to 1,600 people halves ME from 5% to 2.5%.\n\nTo plan a poll, flip the quick estimate around: $n\\ge 1/\\text{ME}^2$, and always round UP.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Sample size $n$", "Quick ME $1/\\sqrt{n}$"],
          rows: [
            ["100", "10%"],
            ["400", "5%"],
            ["900", "about 3.3%"],
            ["1,600", "2.5%"],
            ["2,500", "2%"],
          ],
          caption: "Diminishing returns: each halving of ME costs four times the people.",
        },
      },
    },
    {
      id: "conditions",
      title: "What margin of error does NOT cover",
      body:
        "Margin of error only describes random sampling variation, and it assumes two conditions:\n\n- The sample is **random** (or at least behaves like one).\n- The sample is **large enough**: at least 10 successes and 10 failures ($n\\hat{p}\\ge 10$ and $n(1-\\hat{p})\\ge 10$).\n\nIt says nothing about bias. A voluntary online poll of 5,000 people can have a tiny ME and still be far off the truth.",
      callout: { tone: "warning", text: "A smaller ME means a more precise estimate, not a more accurate one. Bias is about accuracy." },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Write and interpret a confidence interval",
      difficulty: 1,
      problem: "A poll of 850 randomly selected voters finds that 58% support a library bond. The margin of error is 3.4%. Write the confidence interval and interpret it. Name the population, the sample, the statistic and the parameter.",
      steps: [
        { text: "The population is all voters. The sample is the 850 polled voters. The statistic is 58%. The parameter is the true percent of all voters who support the bond." },
        { text: "Subtract and add the margin of error to the statistic.", math: "58-3.4=54.6,\\qquad 58+3.4=61.4" },
        { text: "Write the interval as (low, high).", math: "(54.6\\%,\\ 61.4\\%)" },
        { text: "Interpret it about the TRUE percent. The whole interval is above 50%, so a majority probably supports the bond (assuming the sample was random)." },
      ],
      answer: "(54.6%, 61.4%). The true percent of all voters who support the bond is probably between 54.6% and 61.4%.",
    },
    {
      id: "e2",
      title: "Quick margin of error and a claim",
      difficulty: 2,
      problem: "A random survey of 625 students finds that 47% plan to attend the dance. Use ME $\\approx 1/\\sqrt{n}$ to build an interval. Can the committee say fewer than half of all students plan to attend?",
      steps: [
        { text: "Estimate the margin of error.", math: "\\text{ME}\\approx\\frac{1}{\\sqrt{625}}=\\frac{1}{25}=0.04=4\\%" },
        { text: "Build the interval around 47%.", math: "(47-4,\\ 47+4)=(43\\%,\\ 51\\%)" },
        { text: "Check the claim \"fewer than half.\" The interval includes 50% (even goes to 51%), so the true percent could be above or below half." },
      ],
      answer: "ME is about 4%, the interval is (43%, 51%), and no: the data do not support claiming fewer than half.",
    },
    {
      id: "e3",
      title: "Margin of error with the formula",
      difficulty: 3,
      problem: "In a random sample of 500 residents, 312 support a recycling plan. Check the conditions, then find $\\hat{p}$, the margin of error $2\\sqrt{\\hat{p}(1-\\hat{p})/n}$, and the 95% confidence interval.",
      steps: [
        { text: "Conditions: the sample is random, there are 312 successes and 500 - 312 = 188 failures, both at least 10.", math: "312\\ge 10,\\quad 188\\ge 10" },
        { text: "Find the sample proportion.", math: "\\hat{p}=\\frac{312}{500}=0.624" },
        { text: "Substitute into the formula, using $1-\\hat{p}=0.376$.", math: "\\text{ME}=2\\sqrt{\\frac{0.624(0.376)}{500}}=2\\sqrt{0.000469}\\approx 0.0433" },
        { text: "Build the interval.", math: "0.624\\pm 0.0433\\ \\to\\ (0.581,\\ 0.667)" },
        { text: "As percents: ME is about 4.3%, interval (58.1%, 66.7%)." },
      ],
      answer: "$\\hat{p}=62.4\\%$, ME $\\approx 4.3\\%$, interval $(58.1\\%,\\ 66.7\\%)$.",
    },
    {
      id: "e4",
      title: "Planning a poll",
      difficulty: 4,
      problem: "A pollster wants a margin of error of at most 2%. (a) How many people should she survey if she has no prior guess for the proportion? (b) She believes about 30% have the trait. How many does the formula require then? (c) How does this compare to a poll with ME 4%?",
      steps: [
        { text: "With no prior guess, use the worst case $n\\ge 1/\\text{ME}^2$ with ME $=0.02$.", math: "n\\ge\\frac{1}{0.02^2}=\\frac{1}{0.0004}=2500" },
        { text: "With $\\hat{p}=0.3$ use $n\\ge \\dfrac{4\\hat{p}(1-\\hat{p})}{\\text{ME}^2}$. This comes from setting $2\\sqrt{\\hat{p}(1-\\hat{p})/n}\\le\\text{ME}$ and solving for $n$.", math: "n\\ge\\frac{4(0.3)(0.7)}{0.02^2}=\\frac{0.84}{0.0004}=2100" },
        { text: "For ME $=4\\%$ the quick formula gives $1/0.04^2=625$ people. Halving ME to 2% needed 2500, which is four times as many.", math: "\\frac{2500}{625}=4" },
        { text: "Always round up to the next whole person (here the values were already whole numbers)." },
      ],
      answer: "(a) 2500 people. (b) 2100 people. (c) Halving the margin of error from 4% to 2% requires 4 times the sample size (625 to 2500).",
    },
  ],
  checkpoints: [
    {
      id: "c1",
      afterSection: "formulas",
      question: {
        prompt: "A random poll surveys 400 people. Use $\\text{ME}\\approx 1/\\sqrt{n}$. What is the margin of error as a percent?",
        answer: { kind: "numeric", value: 5, unit: "%", tolerance: 0.01 },
        answerDisplay: "5\\%",
        inputHint: "Enter a percent, like 3%",
        hints: ["Take the square root of 400 first.", "Then take the reciprocal."],
        solution: [
          { text: "Apply the quick estimate.", math: "\\frac{1}{\\sqrt{400}}=\\frac{1}{20}=0.05" },
          { text: "Convert to a percent.", math: "5\\%" },
        ],
        distractors: [{ value: "20", misconception: "margin-of-error", feedback: "20 is the square root of n, not the margin of error. Take the reciprocal: 1/20." }],
      },
    },
    {
      id: "c2",
      afterSection: "interval",
      question: {
        prompt: "A poll reports that 42% of a random sample prefer Brand A, with a margin of error of 3%. Which statement is the correct interpretation?",
        answer: {
          kind: "choice",
          correct: "true",
          options: [
            { id: "true", label: "The true percent of all customers who prefer Brand A is probably between 39% and 45%." },
            { id: "people", label: "Between 39% and 45% of the people in the sample prefer Brand A.", misconception: "margin-of-error", feedback: "In the sample exactly 42% prefer Brand A. The interval is about the whole population." },
            { id: "mistake", label: "The pollster made a 3% mistake.", misconception: "margin-of-error", feedback: "Margin of error is natural variability from sampling, not a mistake." },
            { id: "all", label: "Exactly 42% of all customers prefer Brand A.", misconception: "margin-of-error", feedback: "42% is the sample's value. The population percent can differ by about the margin of error." },
          ],
        },
        answerDisplay: "(39\\%,\\ 45\\%)",
        hints: ["Compute 42 minus 3 and 42 plus 3.", "The interval is a statement about the TRUE value for the whole population."],
        solution: [
          { text: "Build the interval.", math: "(42-3,\\ 42+3)=(39\\%,\\ 45\\%)" },
          { text: "It describes the true population percent, not the sample and not a mistake." },
        ],
      },
    },
    { id: "c3", afterSection: "sample-size", question: { templateId: "u8.margin-of-error.effect", difficulty: 2 } },
    { id: "c4", afterSection: "sample-size", question: { templateId: "u8.confidence-interval.build", difficulty: 2 } },
    { id: "c5", afterSection: "conditions", question: { templateId: "u8.confidence-interval.conditions", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "\"A margin of error of 3.8% means the poll made a mistake.\"",
      why: "Margin of error is the natural variability between a sample statistic and the true value. It is expected whenever you sample.",
      fix: "Think \"window of plausible values,\" not \"error\" in the sense of a blunder.",
      id: "margin-of-error",
    },
    {
      mistake: "Reading 69% $\\pm$ 3.8% as \"between 65.2% and 72.8% of people agree.\"",
      why: "The interval is about the single TRUE population percent. In the sample, 69% agreed.",
      fix: "Say \"the true percent is probably between 65.2% and 72.8%.\"",
      id: "margin-of-error",
    },
    {
      mistake: "Thinking a bigger sample makes the margin of error bigger, or that a bigger ME means a better poll.",
      why: "$\\text{ME}\\approx 1/\\sqrt{n}$ shrinks as $n$ grows. A small ME means a precise estimate.",
      fix: "Remember that quadrupling the sample size halves the margin of error.",
      id: "margin-of-error",
    },
    {
      mistake: "Believing a small margin of error guarantees the poll is accurate.",
      why: "ME covers only random sampling variation. It cannot detect bias such as voluntary response, under-coverage or leading questions.",
      fix: "Check how the sample was chosen before trusting any interval.",
      id: "bias-type",
    },
    {
      mistake: "Using $1/\\sqrt{n}$ or the formula on a very small sample, or with fewer than 10 successes or failures.",
      why: "The formulas need a large enough sample for the sample proportions to behave in a predictable way.",
      fix: "Check $n\\hat{p}\\ge 10$ and $n(1-\\hat{p})\\ge 10$ before using the formulas.",
      id: "formula-confusion",
    },
    {
      mistake: "Putting $\\hat{p}$ in as a percent (62.4) inside the formula or forgetting the square root.",
      why: "The formula needs a decimal $\\hat{p}$ and the whole fraction under one square root.",
      fix: "Convert to a decimal first, then compute $\\hat{p}(1-\\hat{p})/n$, take the root, and then multiply by 2.",
      id: "formula-confusion",
    },
  ],
  practice: {
    templateIds: [
      "u8.margin-of-error.estimate",
      "u8.margin-of-error.formula",
      "u8.margin-of-error.sample-size",
      "u8.margin-of-error.effect",
      "u8.confidence-interval.build",
      "u8.confidence-interval.formula",
      "u8.confidence-interval.interpret",
      "u8.confidence-interval.decision",
      "u8.confidence-interval.conditions",
      "u8.population-sample.statistic",
    ],
  },
  mastery: {
    templateIds: [
      "u8.margin-of-error.estimate",
      "u8.margin-of-error.formula",
      "u8.margin-of-error.effect",
      "u8.confidence-interval.build",
      "u8.confidence-interval.interpret",
      "u8.confidence-interval.conditions",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "This is an NCDPI \"Develop Understanding\" task titled \"Not All Errors Are Bad.\" Students flip a coin 20 times (virtually), find the proportion of heads, repeat five times and pool the class results on a dot plot from 0.25 to 0.75 by 0.05. They draw a vertical line at the expected proportion 0.5, compare the mean of the sample proportions to 0.5 and estimate the variation. Margin of error is described as the natural variability between sample statistics and the population parameter. The Barnum's animal-cracker problem asks for a population mean with a margin of error estimated from a dot plot of 28 sample boxes. The poll problem (69% of 1003, ME 3.8%) asks you to name the population and sample, say statistic vs parameter, write the interval as (lower, upper) and explain it in a sentence. Mr. Gloade writes the interval as an estimate plus or minus MOE in the form (lower, upper), and uses \"population of interest\" and \"sample statistic vs population parameter.\" The unit's online course lists this day as \"Confidence Intervals and Margin of Error (Deltamath Only).\"",
  supplemental: [
    {
      title: "Computing margin of error: 1/√n and 2√(p̂(1−p̂)/n)",
      body:
        "The class task estimates ME from dot plots and a given poll value. Here we also compute it. For a random sample, ME $\\approx 1/\\sqrt{n}$ is the quick worst-case estimate, and $2\\sqrt{\\hat{p}(1-\\hat{p})/n}$ is the sharper version once you know $\\hat{p}$. We also use $n\\ge 1/\\text{ME}^2$ to plan sample sizes and the conditions (random, 10 successes and 10 failures).",
      reason: "The NC Math 3 standards (S-IC.4) ask you to estimate a population proportion and its margin of error, and the practice and test questions use these formulas.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 8, Margin of error; Rule flashcard and Formula sheet “Rough margin of error”",
      issue: "The guide gives $\\text{margin}\\approx\\dfrac{1}{\\sqrt{n}}$ and \"population size barely matters\" without conditions.",
      correction: "$\\dfrac{1}{\\sqrt n}$ is the $\\hat p=0.5$ case of the 95% margin $2\\sqrt{\\dfrac{\\hat p(1-\\hat p)}{n}}$, so it overestimates when $\\hat p$ is far from $0.5$. It needs a random sample, population about $10$ times the sample, and at least about $10$ successes and failures. It does not account for bias.",
    },
    {
      source: "Your study guide — Unit 8, Margin of error",
      issue: "The guide says $60\\%\\pm4\\%$ means \"likely 56% to 64%\", with no confidence level.",
      correction: "This matches Mr. Gloade's wording. Optional sharpening: we are about $95\\%$ confident the true population proportion is between $56\\%$ and $64\\%$, and a biased method can miss the truth however small the margin.",
    },
    {
      source: "Your study guide — Unit 8, Margin of error",
      issue: "The guide says if two intervals overlap, the groups \"may not truly differ\".",
      correction: "If the intervals overlap, the data do not clearly show a difference. Intervals that do not overlap are strong evidence of one.",
    },
    {
      source: "Your study guide — Unit 8, Margin of error; flashcard and Formula sheet",
      issue: "The guide's margin-of-error shortcut $\\dfrac{1}{\\sqrt n}$ is not what Mr. Gloade teaches.",
      correction: "In class, margin of error $=2\\times SD$ of the simulated results, and the interval is mean $\\pm$ margin. Treat $\\dfrac{1}{\\sqrt n}$ as an optional shortcut.",
    },
    {
      source: "Margin of Error doc (Day 2 task), Q9 poll and Barnum's problems",
      issue: "The task estimates ME from the range of sample statistics and states the poll interval 69% $\\pm$ 3.8% without a confidence level or the random-sample condition. It also repeats the number 9 for two questions.",
      correction: "State the level (about 95%) and the random-sample and large-sample conditions. Margin of error assumes both, and it never accounts for bias. Number the second Q9 as 10 and the poll as 11.",
    },
    {
      source: "Margin of Error doc, poll question (69% of 1003, ME 3.8%)",
      issue: "At 95% confidence the margin of error for $\\hat{p}=0.69$ and $n=1003$ is about 2.9% (the quick $1/\\sqrt{n}$ gives 3.2%), not 3.8%.",
      correction: "Use the 3.8% as given for the class task. The published value is probably larger because real polls adjust for weighting and design. Do not expect the formula to reproduce it exactly.",
    },
  ],
};
