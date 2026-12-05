import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u8-data-analysis",
  objectives: [
    "I can compute and compare the mean, median, range, IQR and standard deviation of a data set (using 1-Var Stats on the TI-84).",
    "I can choose mean and standard deviation when there are no outliers, and median and IQR when there are.",
    "I can use the 1.5 times IQR fences to decide whether a value is an outlier.",
    "I can use the 68-95 rule to find the interval holding about 68% or 95% of the data values.",
    "I can compare two groups on speed (center) and consistency (spread) and justify each claim with a number.",
  ],
  intuition:
    "To describe a data set, give one number for where the data are centered and one for how spread out they are. An extreme value can drag the mean and the standard deviation toward itself, but it barely moves the median and IQR, so the right pair depends on whether outliers are present. For bell-shaped data, the standard deviation also tells you how much of the data sits within one or two steps of the mean.",
  vocabulary: [
    { term: "Mean", definition: "Add all values, divide by how many there are. Uses every value, so outliers pull on it." },
    { term: "Median", definition: "The middle value of the ordered data. Barely affected by outliers." },
    { term: "Range", definition: "Largest minus smallest value. Very sensitive to one extreme value." },
    { term: "IQR", definition: "$Q_3-Q_1$, the spread of the middle half of the data. Pair it with the median." },
    { term: "Standard deviation", definition: "A typical distance of the data values from the mean. Pair it with the mean. The calculator reports it as $S_x$." },
    { term: "Outlier", definition: "A value far from the rest. A common test is beyond $Q_1-1.5\\,\\text{IQR}$ or $Q_3+1.5\\,\\text{IQR}$." },
    { term: "Categorical vs. quantitative", definition: "Categorical data sort into groups (favorite color). Quantitative data are numbers you can average (height)." },
    { term: "68-95 rule", definition: "For bell-shaped data, about 68% of values lie within 1 standard deviation of the mean and about 95% within 2." },
  ],
  formulaIds: ["u8.mean-range", "u8.iqr-fences", "u8.empirical-rule"],
  sections: [
    {
      id: "pairs",
      title: "Pick the matching center and spread",
      body:
        "Center and spread come in matched pairs. **Mean with standard deviation** works when the data are fairly symmetric with no outliers. **Median with IQR** works when there are outliers or strong skew.\n\nThe mean uses every value, so an extreme value tugs it. The median only cares about the middle, so it stays put.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Situation", "Center", "Spread"],
          rows: [
            ["No outliers, roughly symmetric", "Mean", "Standard deviation"],
            ["Outliers or skewed", "Median", "IQR"],
            ["Quick rough look", "Mean or median", "Range"],
          ],
          caption: "Mr. Gloade's rule: mean and SD with no outliers; median and IQR with outliers.",
        },
      },
      callout: { tone: "tip", text: "On the TI-84: STAT, CALC, 1-Var Stats, ENTER. Read $\\bar{x}$, $S_x$ (sample standard deviation), minX, Q1, Med, Q3, maxX." },
    },
    {
      id: "outliers",
      title: "Spotting outliers",
      body:
        "A dot plot makes an outlier visible: one dot sits far from the rest. To be exact, compute $\\text{IQR}=Q_3-Q_1$ and the fences $Q_1-1.5\\,\\text{IQR}$ and $Q_3+1.5\\,\\text{IQR}$. Anything outside is an outlier.\n\nThe plot shows ten puzzle times in minutes. Nine are clustered near 4 to 9 and one is 25.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "stat",
          chart: "dot",
          data: [4, 5, 5, 6, 6, 7, 7, 8, 9, 25],
          xLabel: "Time to finish the puzzle (min)",
          caption: "Mean 8.2 min, median 6.5 min. The outlier drags the mean above almost every other value.",
        },
      },
      callout: { tone: "warning", text: "A big gap between the mean and median hints at an outlier, but it is a weak test. Confirm with the fences or by looking at the plot." },
    },
    {
      id: "bell",
      title: "The 68-95 rule for data values",
      body:
        "For bell-shaped data, the standard deviation $s$ marks off the data like a ruler: about 68% of the values lie within $1s$ of the mean, and about 95% within $2s$.\n\nMr. Gloade writes the 95% interval as mean $-\\,2s$ to mean $+\\,2s$ and draws it on a bell curve with ticks at the mean, $\\pm 1s$ and $\\pm 2s$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-3.5, 3.5],
          y: [0, 1.2],
          step: 1,
          curves: [{ kind: "fn", expr: "exp(-x^2/2)", domain: [-3.5, 3.5], tone: "accent" }],
          vlines: [
            { x: -2, label: "mean - 2s", tone: "muted" },
            { x: -1, label: "mean - 1s", tone: "muted" },
            { x: 0, label: "mean", tone: "default" },
            { x: 1, label: "mean + 1s", tone: "muted" },
            { x: 2, label: "mean + 2s", tone: "muted" },
          ],
          caption: "A bell curve: about 68% of values between the 1s lines, about 95% between the 2s lines.",
        },
      },
      callout: { tone: "warning", text: "This interval describes where individual data values fall. It is NOT the margin of error for the population mean. Margin of error is next lesson." },
    },
    {
      id: "compare",
      title: "Comparing two groups",
      body:
        "To compare groups, say which is higher or faster using a measure of center, and which is more consistent using a measure of spread. Always back each claim with a number.\n\nExample sentence: \"Group B was faster (median 36 s vs 42 s) but less consistent (IQR 18 s vs 10 s).\"",
    },
    {
      id: "fair",
      title: "Making the comparison fair",
      body:
        "In the class investigation, students were randomly assigned to do a fractions task or a decimals task and the completion times were graphed. Random assignment makes the two groups similar to begin with, so a difference in times can be credited to the task and not to who happened to be in each group.\n\nTry it: the tool splits subjects into groups at random and shows how similar the groups tend to be.",
      visual: { kind: "random-assignment", caption: "Random assignment evens out other differences between the groups." },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Mean, median, range and IQR",
      difficulty: 1,
      problem: "A student recorded the number of minutes she read on six nights: 12, 14, 15, 17, 18, 20. Find the mean, median, range and IQR.",
      steps: [
        { text: "Add the values and divide by 6.", math: "\\bar{x}=\\frac{12+14+15+17+18+20}{6}=\\frac{96}{6}=16" },
        { text: "The data are already ordered. With six values, the median is the average of the 3rd and 4th.", math: "\\text{median}=\\frac{15+17}{2}=16" },
        { text: "Range is largest minus smallest.", math: "20-12=8" },
        { text: "Split into halves (12, 14, 15) and (17, 18, 20). $Q_1$ and $Q_3$ are the medians of the halves.", math: "Q_1=14,\\quad Q_3=18,\\quad \\text{IQR}=18-14=4" },
      ],
      answer: "Mean 16, median 16, range 8, IQR 4.",
    },
    {
      id: "e2",
      title: "Is it an outlier? Choose the summary",
      difficulty: 2,
      problem: "Puzzle times (minutes): 4, 5, 5, 6, 6, 7, 7, 8, 9, 25. Decide whether 25 is an outlier, then choose the best measures of center and spread.",
      diagram: { type: "stat", chart: "dot", data: [4, 5, 5, 6, 6, 7, 7, 8, 9, 25], xLabel: "Minutes" },
      steps: [
        { text: "Find the quartiles. The halves are (4, 5, 5, 6, 6) and (7, 7, 8, 9, 25).", math: "Q_1=5,\\quad Q_3=8" },
        { text: "Compute the IQR and the upper fence.", math: "\\text{IQR}=8-5=3,\\qquad Q_3+1.5(3)=12.5" },
        { text: "25 is above 12.5, so it is an outlier. The lower fence is $5-4.5=0.5$ and no value is below it.", math: "25>12.5" },
        { text: "Because of the outlier, report the median (the middle of the data, which is 6.5) and the IQR 3. The mean 8.2 is pulled up by the 25.", math: "\\text{median}=\\frac{6+7}{2}=6.5" },
      ],
      answer: "25 is an outlier (above 12.5). Use median 6.5 min and IQR 3 min.",
    },
    {
      id: "e3",
      title: "Using the 68-95 rule",
      difficulty: 3,
      problem: "Scores on a placement test are roughly bell-shaped with mean 72 and standard deviation 6. (a) Between what scores do about 95% of students fall? (b) About what percent score above 84? (c) Is a score of 90 unusual?",
      steps: [
        { text: "For 95%, go 2 standard deviations each way. Mr. Gloade writes the half-width as \"2 x SD\".", math: "2s=2(6)=12" },
        { text: "Add and subtract from the mean.", math: "72-12=60,\\qquad 72+12=84" },
        { text: "So about 95% of scores lie in (60, 84). The remaining 5% is split evenly between the two tails, so about 2.5% score above 84.", math: "\\frac{100\\%-95\\%}{2}=2.5\\%" },
        { text: "A score of 90 is 18 above the mean, which is 3 standard deviations. That is beyond the 95% range, so it is unusual.", math: "\\frac{90-72}{6}=3" },
      ],
      answer: "(a) (60, 84). (b) About 2.5%. (c) Yes, 90 is 3 standard deviations above the mean, outside the central 95%.",
    },
    {
      id: "e4",
      title: "When the 68-95 rule does not fit",
      difficulty: 4,
      problem: "A student counts the cars in 10 driveways and gets 0, 0, 1, 1, 1, 1, 2, 2, 2, 5. The mean is 1.5 cars and the calculator gives $S_x\\approx 1.43$. (a) Compute mean $\\pm 2s$. (b) Explain why that interval is not valid here. (c) Give a better summary.",
      steps: [
        { text: "Compute two standard deviations and apply them.", math: "2s\\approx 2(1.43)=2.87,\\qquad 1.5\\pm 2.87\\ \\to\\ (-1.37,\\ 4.37)" },
        { text: "A household cannot have negative cars, so the lower end is impossible. And the value 5 is outside even this interval. The data are skewed counts, not a bell shape, so the 68-95 rule does not apply.", math: "-1.37<0" },
        { text: "Check the outlier. The halves are (0, 0, 1, 1, 1) and (1, 2, 2, 2, 5), so $Q_1=1$, $Q_3=2$, IQR $=1$ and the upper fence is $2+1.5=3.5$. Since $5>3.5$, it is an outlier.", math: "Q_3+1.5\\,\\text{IQR}=3.5" },
        { text: "Use the median and IQR: the median is the average of the 5th and 6th values, $(1+1)/2=1$.", math: "\\text{median}=1,\\quad \\text{IQR}=1" },
      ],
      answer: "Mean $\\pm 2s$ gives (-1.37, 4.37), which is impossible and ignores the skew. Report median 1 car and IQR 1, and note that 5 is an outlier.",
    },
  ],
  checkpoints: [
    {
      id: "c1",
      afterSection: "pairs",
      question: {
        prompt: "Find the IQR of this data set: 3, 5, 6, 8, 9, 11.",
        answer: { kind: "numeric", value: 4 },
        answerDisplay: "4",
        hints: ["Split the ordered data into a lower half and an upper half.", "Take the median of each half to get $Q_1$ and $Q_3$."],
        solution: [
          { text: "The halves are (3, 5, 6) and (8, 9, 11).", math: "Q_1=5,\\quad Q_3=9" },
          { text: "Subtract.", math: "\\text{IQR}=9-5=4" },
        ],
        distractors: [{ value: "8", misconception: "concept-misread", feedback: "8 is the range (11 - 3). The IQR is Q3 - Q1." }],
      },
    },
    { id: "c2", afterSection: "outliers", question: { templateId: "u8.data-analysis.choose-measure", difficulty: 2 } },
    {
      id: "c3",
      afterSection: "bell",
      question: {
        prompt: "Bell-shaped data have mean 50 and standard deviation 8. What is the LOWER end of the interval holding about 95% of the data values?",
        answer: { kind: "numeric", value: 34 },
        answerDisplay: "34",
        hints: ["95% means 2 standard deviations from the mean.", "Subtract $2s$ from the mean."],
        solution: [
          { text: "Compute $2s$.", math: "2(8)=16" },
          { text: "Subtract from the mean.", math: "50-16=34" },
        ],
        distractors: [{ value: "42", misconception: "concept-misread", feedback: "42 is mean - 1 SD (68%). For 95%, use 2 standard deviations." }],
      },
    },
    { id: "c4", afterSection: "bell", question: { templateId: "u8.data-analysis.empirical", difficulty: 2 } },
    { id: "c5", afterSection: "fair", question: { templateId: "u8.experiment-design.flaws", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Reporting the mean and standard deviation when there is a clear outlier.",
      why: "The outlier drags the mean and inflates the standard deviation, so neither describes a typical value.",
      fix: "Check for outliers first. If there is one, use the median and IQR.",
      id: "concept-misread",
    },
    {
      mistake: "Deciding which group is more spread out by the range alone when one value is extreme.",
      why: "The range only uses the two most extreme values, so one outlier can make a tight group look wide.",
      fix: "Compare IQRs (or standard deviations, if there are no outliers) and mention the outlier.",
      id: "concept-misread",
    },
    {
      mistake: "Thinking the 95% interval (mean $\\pm 2s$) says 95% of all possible sample means fall there.",
      why: "It describes where about 95% of the individual data values fall, and only for bell-shaped data.",
      fix: "Say \"about 95% of the values\", and use margin of error for statements about a mean or proportion.",
    },
    {
      mistake: "Reporting a lower bound that makes no sense (negative cars, negative minutes).",
      why: "It is a sign that the data are skewed and the bell model does not fit.",
      fix: "After computing mean $\\pm 2s$, ask whether the endpoints are possible values. If not, use median and IQR.",
    },
    {
      mistake: "Computing Q1 and Q3 with the wrong halves, or using the median as part of both halves.",
      why: "Quartiles are medians of the lower and upper halves. For an odd count, the median is left out of both halves.",
      fix: "Order the data, find the median, split, and take the median of each half (or read Q1 and Q3 off 1-Var Stats).",
    },
    {
      mistake: "Saying \"Group B is faster\" without saying which measure you used.",
      why: "A claim needs evidence. Center backs claims about \"faster\" or \"higher\"; spread backs \"more consistent.\"",
      fix: "Write the claim with the number: \"B had the lower median (36 vs 42).\"",
    },
  ],
  practice: {
    templateIds: [
      "u8.data-analysis.summary",
      "u8.data-analysis.choose-measure",
      "u8.data-analysis.empirical",
      "u8.experiment-design.components",
      "u8.experiment-design.flaws",
      "u8.bias.identify",
      "u8.margin-of-error.estimate",
      "u8.confidence-interval.build",
    ],
  },
  mastery: {
    templateIds: [
      "u8.data-analysis.summary",
      "u8.data-analysis.choose-measure",
      "u8.data-analysis.empirical",
      "u8.experiment-design.flaws",
      "u8.bias.identify",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "This extra lesson uses the \"Student Height\" scenario with Alex (2 random males from every classroom, a stratified sample), Bella (a systematic sample with a leading question) and Caleb (his basketball teammates). Mr. Gloade's rule is mean and SD when there are no outliers, median and IQR when there are. He uses the TI-84 (STAT, CALC, 1-Var Stats, ENTER) and reports $S_x$. He writes \"MOE = 2 x SD\" and the 95% interval as mean $-$ 2SD to mean $+$ 2SD on a bell curve with five ticks (mean, $\\pm$1 SD, $\\pm$2 SD); 68% uses 1 SD. He says an outlier is suspected when the mean and median are far apart. \"Which has the most spread\" is answered with the largest range or SD, and \"least spread\" with the smallest range. The practice doc adds categorical vs quantitative data and a fractions vs decimals investigation graphed on dot plots: say which group was faster (center) and more consistent (spread). Always say the data type.",
  supplemental: [
    {
      title: "The 1.5 x IQR outlier fences",
      body:
        "To test an outlier exactly, compute $Q_1-1.5\\,\\text{IQR}$ and $Q_3+1.5\\,\\text{IQR}$. A value outside the fences is an outlier. This is more reliable than comparing the mean and median.",
      reason: "The class heuristic (mean far from median) is weak. In the unit review, the mean and median differ by only 0.1 even though a value of 7 is clearly an outlier. The fence rule catches it.",
    },
  ],
  corrections: [
    {
      source: "Data Analysis Notes key p.1; Stats Review Key Q17-19",
      issue: "Margin of error is defined as 2 x SD and the \"confidence interval\" as mean $\\pm$ 1 or 2 SD. That describes where about 68% or 95% of individual DATA VALUES fall, and the notes' wording \"values you can be certain about\" overstates it.",
      correction: "Call mean $\\pm 2s$ the interval holding about 95% of the data values (bell-shaped data). A margin of error or confidence interval for a population mean or proportion uses the standard error: $s/\\sqrt{n}$ for a mean, $\\sqrt{\\hat{p}(1-\\hat{p})/n}$ for a proportion. Margin of error for a proportion is in the next lesson.",
    },
    {
      source: "Stats Review Key Q19; Data Analysis Notes key p.1",
      issue: "The interval (-1.34, 5.14) for cars per household is negative, and the question \"What's wrong about this graph?\" has no answer in the key.",
      correction: "A negative number of cars is impossible, and the data are skewed counts with an outlier, so the normal curve does not model them. Mean $\\pm 2s$ is not valid here (see Example 4).",
    },
    {
      source: "Data Analysis Notes key p.1 and p.2 Q10 (mean 68.85 vs median 68); Stats Review Key Q16",
      issue: "Outliers are identified by \"mean and median furthest apart.\"",
      correction: "That is a weak heuristic. Use the IQR fences or the picture of the data.",
    },
    {
      source: "Data Analysis Notes key p.2 Q2-3 (Alex's study)",
      issue: "Says no bias is possible for Alex's stratified sample.",
      correction: "Stratified sampling is a good method, but heights are self-reported and only students who are present and respond are reached, so say \"little selection bias\" rather than \"no bias possible.\"",
    },
  ],
};
