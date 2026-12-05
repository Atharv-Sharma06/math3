import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u8-d4-reading-articles",
  objectives: [
    "I can work through a checklist for any statistical article: source, study design, sample, graph, claim.",
    "I can decide whether a study supports a cause-and-effect conclusion or only an association.",
    "I can identify a lurking variable that could explain a correlation.",
    "I can use a margin of error to decide whether a headline claim is supported.",
    "I can write a justified critique, and state clearly when needed information is not given.",
  ],
  intuition:
    "A headline gives a conclusion, but a careful reader asks how the data were collected before believing it. Who was studied, and how were they chosen? Did researchers assign the treatment, or just watch? Does the graph start at zero? Only a well-run randomized experiment can show that one thing causes another. A study that only watches can show that two things move together.",
  vocabulary: [
    { term: "Association (correlation)", definition: "Two variables move together in a pattern. It does not say one causes the other." },
    { term: "Causation", definition: "A change in one variable produces a change in the other." },
    { term: "Lurking variable", definition: "A hidden third variable that influences both of the variables you are comparing and creates a misleading link." },
    { term: "Confounding", definition: "When the effect of the treatment cannot be separated from another factor that differs between the groups." },
    { term: "Representative sample", definition: "A sample that looks like the population the claim is about." },
    { term: "Generalize", definition: "Apply what a sample shows to the larger population. Only justified when the sample was chosen randomly." },
  ],
  formulaIds: ["u8.margin-of-error-quick", "u8.confidence-interval-proportion"],
  sections: [
    {
      id: "checklist",
      title: "The article checklist",
      body:
        "Mr. Gloade's article tasks use the same questions every time. Work down the list and answer in full sentences. If a needed detail is not in the article, say it is not available instead of guessing.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Question", "What to look for"],
          rows: [
            ["Source", "Who collected the data and who published the article?"],
            ["Study design", "Survey, observational study or experiment?"],
            ["Population and sample", "Who is the claim about, and who was actually studied? How were they chosen?"],
            ["Bias", "Under-coverage, nonresponse, voluntary response, wording?"],
            ["Graph", "Type of graph, axis labels and scales, anything misleading?"],
            ["Numbers", "A statistic, a parameter, an interval or margin of error?"],
            ["Claim", "Does the evidence support the headline? Can we claim cause and effect?"],
          ],
        },
      },
    },
    {
      id: "design",
      title: "Study design decides the conclusion",
      body:
        "The design tells you what the data can support.\n\n- A **random sample** lets you generalize to the population.\n- **Random assignment** in an **experiment** lets you claim cause and effect.\n- A survey or observational study that is not randomized supports only an association, and may not even generalize.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Design", "Can generalize to the population?", "Can claim cause and effect?"],
          rows: [
            ["Random sample, observational", "Yes, if no bias", "No"],
            ["Volunteer survey", "No", "No"],
            ["Experiment with random assignment, volunteers", "Not far beyond the volunteers", "Yes"],
            ["Experiment with random assignment and random sample", "Yes", "Yes"],
          ],
          caption: "Two different questions: who it applies to (sampling) and whether it caused the change (assignment).",
        },
      },
    },
    {
      id: "association",
      title: "Association is not causation",
      body:
        "The scatterplot shows foot length against reading score for children aged 6 to 12. The points rise: longer feet go with higher scores. Does stretching your feet improve reading? No. Age is a **lurking variable**: older children have bigger feet AND have practiced reading longer.\n\nWhenever two things move together, ask what third factor could drive both.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "stat",
          chart: "scatter",
          data: [[17, 31], [18, 36], [18, 33], [19, 41], [20, 44], [21, 50], [21, 53], [22, 55], [23, 63], [24, 66]],
          xLabel: "Foot length (cm)",
          yLabel: "Reading score",
          caption: "A strong positive association. Age explains both.",
        },
      },
      callout: { tone: "tip", text: "Describe a scatterplot by direction (positive or negative), strength (tight or loose) and shape. A strong pattern still does not prove cause." },
    },
    {
      id: "experiment",
      title: "Why experiments can show cause",
      body:
        "To test whether a treatment causes an effect, the researcher assigns it. With **random assignment**, the groups start out alike on everything (age, health, habits), including factors nobody measured. If the groups end up different, the treatment is the best explanation.\n\nTry the tool below to see how random assignment balances the groups.",
      visual: { kind: "random-assignment", caption: "Random assignment spreads lurking variables evenly across groups." },
    },
    {
      id: "claims",
      title: "Checking a headline claim with a margin of error",
      body:
        "A poll headline often says \"most\" or \"a majority.\" Test it with an interval. Take the poll result, add and subtract the margin of error, and see whether the whole interval sits above 50%.\n\nThis only works if the sample was random and large enough, and if the questions and responses were not biased. The margin of error cannot correct for a flawed sample.",
      callout: { tone: "warning", text: "Check the graph too. A bar chart whose vertical axis starts at 50 instead of 0 makes small differences look huge, and unlabeled axes hide what is being measured." },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Classify the study and the conclusion",
      difficulty: 1,
      problem:
        "Name each study type and say whether it can show cause and effect.\n\n(a) Researchers call 800 randomly chosen homes and ask about screen time.\n\n(b) Researchers count how many students bring a reusable water bottle to school.\n\n(c) A school randomly assigns half of the 9th-grade classes to a new study app and the rest to their usual routine, then compares test scores.",
      steps: [
        { text: "(a) The researchers ask questions of a sample: a survey. With a random sample it can generalize, but it cannot show cause." },
        { text: "(b) They only watch and count. That is an observational study, so it shows no cause." },
        { text: "(c) The school decides who uses the app, with random assignment. That is an experiment, and it can support a cause-and-effect conclusion about the app." },
        { text: "Rule of thumb: the researcher imposes the treatment? Experiment. Asking? Survey. Only recording? Observational." },
      ],
      answer: "(a) Survey, no cause. (b) Observational, no cause. (c) Experiment, can show cause (randomly assigned).",
    },
    {
      id: "e2",
      title: "Find the lurking variable",
      difficulty: 2,
      problem: "A study of 50 cities finds that cities with more ice cream sales also have more sunburn cases. Does ice cream cause sunburn? Name a lurking variable and describe how you could test a real cause.",
      steps: [
        { text: "The data show an association: when one goes up, so does the other.", math: "\\text{ice cream sales}\\uparrow\\ \\leftrightarrow\\ \\text{sunburn}\\uparrow" },
        { text: "Look for a third factor that drives both. Hot, sunny weather makes people buy more ice cream AND spend more time in the sun, so weather is a lurking variable." },
        { text: "So we cannot conclude that ice cream causes sunburn." },
        { text: "To test a possible cause properly we would run an experiment: randomly assign volunteers to eat ice cream or not, hold sun exposure constant, and compare sunburns." },
      ],
      answer: "No, it is only an association. Hot sunny weather is a lurking variable that raises both. A randomized experiment is needed to test cause.",
    },
    {
      id: "e3",
      title: "Does the interval support the headline?",
      difficulty: 3,
      problem: "A headline says \"Most adults support the new transit plan.\" The article says a random sample of 1,024 adults was polled, and 54% supported the plan. Use ME $\\approx 1/\\sqrt{n}$ to check the headline. Would \"Overwhelming majority supports plan\" be justified?",
      steps: [
        { text: "Estimate the margin of error. $\\sqrt{1024}=32$.", math: "\\text{ME}\\approx\\frac{1}{\\sqrt{1024}}=\\frac{1}{32}\\approx 0.031=3.1\\%" },
        { text: "Build the interval around 54%.", math: "(54-3.1,\\ 54+3.1)=(50.9\\%,\\ 57.1\\%)" },
        { text: "The whole interval is above 50%, so \"most adults\" is supported, but only narrowly: the lower end is only 0.9 above 50%." },
        { text: "\"Overwhelming majority\" would need a percent far above 50%. The interval stops at 57.1%, so that claim is not supported." },
        { text: "All of this assumes a random sample and no bias, which the article claims. We would also want to know how the questions were worded." },
      ],
      answer: "ME is about 3.1%, interval (50.9%, 57.1%). \"Most adults\" is supported narrowly. \"Overwhelming majority\" is not supported.",
    },
    {
      id: "e4",
      title: "Critique a whole article",
      difficulty: 4,
      problem: "Headline: \"Coffee drinkers are healthier!\" The article says a health website asked its readers to fill out an online form. Of 5,000 volunteers, coffee drinkers reported fewer illnesses than non-drinkers. The graph's vertical axis runs from 8 to 10 illnesses per year. Critique the article using the checklist.",
      steps: [
        { text: "Design: readers volunteered to answer questions, so it is a voluntary-response survey and observational. Nobody was assigned to drink coffee." },
        { text: "Sample and bias: the sample is self-selected readers of one health website, so it is not representative of all people, and it is subject to voluntary-response bias and under-coverage. Illness is self-reported. A sample of 5,000 does not fix those problems." },
        { text: "Graph: the axis starts at 8, not 0. A difference between 9.6 and 9.0 illnesses would look enormous when it is small." },
        { text: "Claim: \"healthier\" suggests cause. This is an association only, and lurking variables (income, exercise, age, work schedule) could explain it." },
        { text: "Missing information: the article does not say how illnesses were counted or if any margin of error applies. State that this information is not available." },
      ],
      answer: "The study is an observational voluntary survey. It cannot generalize (voluntary response bias) and cannot show cause. The truncated axis exaggerates the difference. The headline is not supported.",
    },
  ],
  checkpoints: [
    { id: "c1", afterSection: "design", question: { templateId: "u8.study-types.classify", difficulty: 2 } },
    { id: "c2", afterSection: "association", question: { templateId: "u8.correlation-causation.scatter", difficulty: 2 } },
    {
      id: "c3",
      afterSection: "association",
      question: {
        prompt: "A study of many students finds that those who own more books also score higher on math tests. Which is the best explanation for a possible lurking variable?",
        answer: {
          kind: "choice",
          correct: "ses",
          options: [
            { id: "ses", label: "Family resources or encouragement for learning could raise both book ownership and test scores." },
            { id: "books", label: "Buying more books causes higher math scores.", misconception: "causation-claim", feedback: "That is a cause-and-effect claim that an observational association cannot support." },
            { id: "scores", label: "Higher math scores cause students to buy more books.", misconception: "causation-claim", feedback: "Reversing the direction is still a causal claim. A third factor may explain both." },
            { id: "none", label: "There is no possible explanation other than cause and effect.", misconception: "causation-claim", feedback: "Association has other explanations, including lurking variables." },
          ],
        },
        answerDisplay: "\\text{Family resources or encouragement}",
        hints: ["Think of something that could affect both owning books and math scores."],
        solution: [{ text: "A lurking variable influences both variables. Household resources and encouragement plausibly raise both book ownership and test performance." }],
      },
    },
    { id: "c4", afterSection: "experiment", question: { templateId: "u8.correlation-causation.conclusion", difficulty: 3 } },
    { id: "c5", afterSection: "claims", question: { templateId: "u8.statistical-articles.headline", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Concluding cause and effect from a study that finds a strong pattern.",
      why: "A pattern shows association. Cause requires a randomized experiment, or at least ruling out lurking variables.",
      fix: "Ask \"did researchers assign the treatment at random?\" If not, say \"associated with.\"",
      id: "causation-claim",
    },
    {
      mistake: "Saying a large sample makes the study reliable.",
      why: "Bias comes from how people were chosen or how they answered. More volunteers is just more biased data.",
      fix: "Check the sampling method before the sample size.",
      id: "bias-type",
    },
    {
      mistake: "Accepting a headline without checking who was sampled and how.",
      why: "The headline may describe a population that the sample does not represent.",
      fix: "Match the headline's population to the study's population.",
      id: "bias-type",
    },
    {
      mistake: "Calling every study with two groups an experiment.",
      why: "It is an experiment only if researchers assign the treatments, ideally randomly.",
      fix: "Ask who decided which group each subject joined.",
      id: "causation-claim",
    },
    {
      mistake: "Judging a graph only by its trend and ignoring axis scales and labels.",
      why: "A truncated axis or unlabeled units can exaggerate a small difference.",
      fix: "Read the axis labels and start values before reading the pattern.",
    },
    {
      mistake: "Calling an interval \"a majority\" when it includes 50%.",
      why: "If 50% is inside the interval, the true percent could be below half.",
      fix: "Claim a majority only when the whole interval is above 50%.",
      id: "margin-of-error",
    },
  ],
  practice: {
    templateIds: [
      "u8.statistical-articles.headline",
      "u8.statistical-articles.poll-report",
      "u8.correlation-causation.scatter",
      "u8.correlation-causation.lurking",
      "u8.correlation-causation.conclusion",
      "u8.study-types.classify",
      "u8.study-types.match",
      "u8.bias.identify",
      "u8.bias.statements",
    ],
  },
  mastery: {
    templateIds: [
      "u8.statistical-articles.headline",
      "u8.statistical-articles.poll-report",
      "u8.correlation-causation.lurking",
      "u8.correlation-causation.conclusion",
      "u8.study-types.classify",
      "u8.bias.identify",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "This is a practice task adapted from Travis Weiland (ASU), \"When Am I Going to Use This?\" Part I uses an NPR poll on sharing health data for research, with 12 questions: study type, population, sample, representativeness and bias, graph type and axes, patterns, graph quality, missing information, a statistic, a parameter or interval, evaluating the headline claim, and whether cause and effect can be claimed. Part II uses a science news article, \"Lack of sleep puts you at higher risk for colds,\" with the parallel 10 questions. Answers are written in full sentences with justification. If the needed information is not in the article, say it is unavailable. Mr. Gloade distinguishes an experiment (an imposed treatment) from an observational study when asking about cause and effect.",
  supplemental: [
    {
      title: "Correlation, lurking variables and scatterplots",
      body:
        "Mr. Gloade's materials only ask \"can we draw cause-and-effect conclusions?\" and never name correlation, lurking variables or scatterplots. This lesson adds the names and the reading of a scatterplot (direction, strength) so you can justify your answer.",
      reason: "Evaluating data reports (S-IC.6) and the role of randomization (S-IC.3) are on the NC Math 3 standards, and they come up in the article questions.",
    },
  ],
  corrections: [
    {
      source: "Reading Statistical Articles task, Part I and II (parameter or interval question)",
      issue: "The task asks you to report a statistic and a parameter or interval from a poll without saying what makes an interval meaningful.",
      correction: "A margin of error or interval is meaningful only for a random sample that is large enough, and it covers random sampling variation only. It does not account for bias, so always evaluate the sampling method too.",
    },
  ],
};
