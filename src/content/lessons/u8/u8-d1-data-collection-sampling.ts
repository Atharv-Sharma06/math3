import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u8-d1-data-collection-sampling",
  objectives: [
    "I can tell a population from a sample, and a parameter from a statistic.",
    "I can identify random, systematic, cluster, stratified and convenience sampling from a description.",
    "I can name a source of bias (under-coverage, nonresponse, voluntary response, leading question, social desirability) and say which way it pushes the results.",
    "I can classify a study as a survey, an observational study or an experiment.",
    "I can name the parts of a well-designed experiment: treatments, a comparison group, random assignment, blinding and replication.",
  ],
  intuition:
    "Statistics is about learning something about a big group without asking everyone. We ask a small part of the group, so the whole question is whether that small part looks like the whole. How the sample is chosen decides that: a fair, random selection tends to give a sample that mirrors the group, while a convenient or self-selected one usually does not. And the way a study is run decides what we are allowed to conclude from it.",
  vocabulary: [
    { term: "Population", definition: "The entire group you want to know about (every student at the school, every voter in the state)." },
    { term: "Sample", definition: "The part of the population you actually collect data from." },
    { term: "Parameter", definition: "A number that describes the whole population, like the percent of all students who prefer pop. Usually unknown." },
    { term: "Statistic", definition: "A number that describes a sample, like 62% of the 90 students we asked. We use it to estimate the parameter." },
    { term: "Simple random sample", definition: "Every member of the population (and every group of the same size) has an equal chance of being chosen. Mr. Gloade calls this one \"random\" (names from a hat)." },
    { term: "Systematic sample", definition: "Pick a random starting point, then take every $k$th member of a list." },
    { term: "Cluster sample", definition: "Split the population into groups, randomly choose SOME of the groups, and survey everyone in the chosen groups." },
    { term: "Stratified sample", definition: "Split the population into groups, then randomly sample FROM EVERY group." },
    { term: "Convenience sample", definition: "Whoever is easiest to reach (the first 20 people through the door). Not random." },
    { term: "Bias", definition: "A systematic tendency for a study to push results in one direction away from the truth." },
    { term: "Observational study", definition: "Researchers watch and record, without changing anything for the subjects." },
    { term: "Experiment", definition: "Researchers impose a treatment on subjects and compare results, ideally with random assignment and a comparison group." },
  ],
  formulaIds: ["u8.sample-proportion", "u8.systematic-interval"],
  sections: [
    {
      id: "pop-sample",
      title: "Population, sample, parameter, statistic",
      body:
        "The **population** is the whole group the question is about. The **sample** is the part you actually measure.\n\nA **parameter** is a number about the population. A **statistic** is a number about the sample. Mnemonic: **P**opulation goes with **P**arameter, **S**ample goes with **S**tatistic.\n\nWhen you name them, say the number, not just the topic. \"Music preference\" is the variable we asked about. The statistic is a number like \"35% of the 80 students sampled prefer pop.\"",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["", "Describes", "Example", "Known?"],
          rows: [
            ["Parameter", "The population", "$p$ = percent of ALL 1,200 students who want a later start", "Usually not"],
            ["Statistic", "The sample", "$\\hat{p}=54/90=60\\%$ of the 90 students asked", "Yes, we computed it"],
          ],
          caption: "The statistic is our estimate of the parameter.",
        },
      },
      callout: { tone: "teacher", text: "In class the notes name the variable in each example (music preferences, dreaming in color, a presidential vote). Always go one step further and write the actual number and who it describes." },
    },
    {
      id: "random-idea",
      title: "Why random selection matters",
      body:
        "A sample is only useful if it is **representative**: it looks like the population. If every member has an equal chance of being picked (the names-from-a-hat idea), no group is favored on purpose, so the sample tends to mirror the population.\n\nThe four random-based methods below are all fair in different ways. Play with the simulator and notice how each one picks its members.",
      visual: { kind: "sampling-simulator", props: { method: "stratified" }, caption: "Try each method. Which members are chosen, and from which groups?" },
      callout: { tone: "warning", text: "A bigger sample does NOT fix a bad selection method. 10,000 volunteers from a website are still volunteers." },
    },
    {
      id: "methods",
      title: "Sampling methods side by side",
      body:
        "The two that students mix up are **cluster** and **stratified**. Ask: *do I sample from every group, or only from some groups?*\n\n- **Stratified**: groups are formed first, then you sample from EVERY group (for example, 20 students from each grade).\n- **Cluster**: you randomly choose SOME groups and take everyone in them (for example, pick 3 of 12 homerooms and survey all students in those rooms).",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Method", "How members are chosen", "Quick test"],
          rows: [
            ["Random (SRS)", "Names from a hat; every member equally likely", "Pure chance, no structure"],
            ["Systematic", "Random start, then every $k$th member", "\"Every 20th\""],
            ["Cluster", "Randomly pick some groups, survey ALL of each chosen group", "Some groups, everyone inside"],
            ["Stratified", "Sample from EVERY group", "Every group, some inside"],
            ["Convenience", "Easiest to reach", "\"First 20 who walk in\""],
          ],
        },
      },
      callout: { tone: "tip", text: "For a systematic sample of $n$ from a list of $N$, step $k=N/n$ and start at a random spot from 1 to $k$." },
    },
    {
      id: "bias",
      title: "Sources of bias",
      body:
        "Bias is a built-in lean. Always name the bias AND say which way it pushes the results.\n\n- **Under-coverage**: some part of the population has no chance to be picked (a phone-book survey misses people with no listed landline).\n- **Nonresponse**: chosen people do not answer, and those who do differ from those who do not.\n- **Voluntary response**: people choose themselves (online polls). Strong opinions are overrepresented.\n- **Leading question**: the wording nudges the answer.\n- **Social desirability**: people say what sounds good (\"Do you always wear a seat belt?\").",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Bias", "What goes wrong", "Typical effect"],
          rows: [
            ["Under-coverage", "Part of the population is left out", "Missing group is underrepresented"],
            ["Nonresponse", "Chosen people do not answer", "Responders differ from non-responders"],
            ["Voluntary response", "People pick themselves", "Extreme opinions are overrepresented"],
            ["Leading question", "Wording suggests an answer", "Answers tilt toward the wording"],
            ["Social desirability", "People answer to look good", "Good behaviors are overreported"],
          ],
        },
      },
      callout: { tone: "note", text: "Random selection protects against selection bias (who gets picked). It does not cure bad wording, nonresponse or people not telling the truth." },
    },
    {
      id: "study-types",
      title: "Surveys, observational studies and experiments",
      body:
        "How the data are gathered decides what you can conclude.\n\n- **Survey**: researchers ask the sample questions.\n- **Observational study**: researchers watch and record without changing anything. Example: counting how many students bike to school.\n- **Experiment**: researchers impose a treatment on the subjects and measure the effect. Example: a clinical trial.\n\nThe test question is: *did the researcher decide who gets which treatment?* If yes, it is an experiment. If the researcher only recorded what people already did, it is not, even if two groups are compared.",
    },
    {
      id: "experiments",
      title: "What makes a good experiment",
      body:
        "A strong experiment has four ingredients. Mr. Gloade's notes only name \"manipulate one variable,\" so we add these as the standard supports for cause-and-effect.\n\n- **Treatments** and a **comparison (control) group** that gets no treatment or a standard one. A placebo is a fake treatment.\n- **Random assignment** of subjects to groups, so the groups start out alike.\n- **Blinding**: subjects (and ideally the people measuring results) do not know who got which treatment.\n- **Replication**: enough subjects that chance differences wash out.\n\nTry the assignment tool: the groups come out similar on average even though no one chose them.",
      visual: { kind: "random-assignment", caption: "Random assignment balances the groups, so a difference in results can be credited to the treatment." },
      callout: { tone: "tip", text: "Random SAMPLING is about who gets into the study. Random ASSIGNMENT is about who gets which treatment. Different jobs." },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Name the population, sample, parameter and statistic",
      difficulty: 1,
      problem:
        "A principal wants to know what percent of the school's 1,200 students favor a later start time. She randomly picks 90 students, and 54 say yes. Identify the population, sample, statistic and parameter.",
      steps: [
        { text: "The population is everyone the question is about: all 1,200 students.", math: "N=1200" },
        { text: "The sample is the group actually asked: the 90 chosen students.", math: "n=90" },
        { text: "The statistic is a number computed from the sample.", math: "\\hat{p}=\\frac{54}{90}=0.60=60\\%" },
        { text: "The parameter is the same quantity for the whole population: the percent of all 1,200 students who favor a later start. We do not know it, and the statistic estimates it." },
      ],
      answer: "Population: all 1,200 students. Sample: the 90 students asked. Statistic: 60%. Parameter: the (unknown) percent of all students who favor a later start.",
    },
    {
      id: "e2",
      title: "Identify the sampling method",
      difficulty: 2,
      problem:
        "Name each sampling method.\n\n(a) A bus company numbers its 600 riders, picks a random start from 1 to 20, and surveys every 20th rider.\n\n(b) A city has 40 neighborhoods. The planner randomly picks 5 of them and surveys every household in those 5.\n\n(c) A school has 100 freshmen, 100 sophomores and 100 juniors. A club randomly selects 20 students from each grade.",
      steps: [
        { text: "(a) A random start, then every $k$th rider, is systematic. Here $k=\\frac{600}{30}=20$, so the sample is 30 riders.", math: "k=\\frac{N}{n}=\\frac{600}{30}=20" },
        { text: "(b) Some neighborhoods are chosen, and EVERY household inside them is surveyed. That is cluster sampling." },
        { text: "(c) Every grade (group) is sampled. That is stratified, with grade as the stratum.", math: "20+20+20=60\\text{ students}" },
        { text: "Quick check: cluster takes some groups and everyone inside, stratified takes every group and some inside. (b) skips 35 neighborhoods entirely, (c) skips no grade." },
      ],
      answer: "(a) Systematic. (b) Cluster. (c) Stratified.",
    },
    {
      id: "e3",
      title: "Name the bias and its effect",
      difficulty: 3,
      problem:
        "A school website posts the poll: \"Don't you agree that our fantastic new cafeteria menu deserves praise?\" Of the 62 students who clicked a response, 55 agreed. Identify the problems with this result and say which way each pushes it.",
      steps: [
        { text: "Who answered? Students chose themselves by clicking. That is a voluntary response sample, and people with strong feelings are more likely to respond.", math: "n=62\\ \\text{(self-selected)}" },
        { text: "Who could even answer? Only students who visit the website, so students without internet or interest are under-covered." },
        { text: "Look at the wording. \"Don't you agree\" and \"fantastic\" are a leading question that pushes toward agreement." },
        { text: "Direction: voluntary response and the wording both push toward overstating how much students like the menu. The 55 of 62 (about 89%) says little about all students." },
      ],
      answer: "Voluntary response bias (plus under-coverage) and a leading question. Both push the result toward overstating approval, so 89% is not a trustworthy estimate of the whole school.",
    },
    {
      id: "e4",
      title: "Is it an experiment, and can it show cause?",
      difficulty: 4,
      problem:
        "Study A: Researchers survey 200 adults about their sleep and then record who caught a cold that winter. Study B: Researchers recruit 120 volunteers, use a random number generator to put 60 on a 5-hour-a-night schedule and 60 on an 8-hour schedule for a week, then expose everyone to the same cold virus. Which is an experiment, and which can support a claim that less sleep CAUSES more colds?",
      steps: [
        { text: "In Study A, the researchers did not decide anyone's sleep. They recorded what people already did and what happened. That is observational (with a survey component).", math: "\\text{A: no treatment imposed}" },
        { text: "In Study B, researchers imposed the sleep schedules. That is an experiment, with two treatments." },
        { text: "Check the design of B. Random assignment (the number generator) makes the groups alike on age, health, habits, and so on. Both groups face the same virus, so sleep is the only planned difference.", math: "60+60=120" },
        { text: "In A, people who sleep less may differ in other ways (more stress, more exposure to crowds). Those lurking differences could explain the colds, so A can show an association only." },
        { text: "Limitation of B: the volunteers are not a random sample of everyone, so we should be cautious about generalizing to all people." },
      ],
      answer: "Study B is the experiment and can support a cause-and-effect claim (for people like the volunteers). Study A is observational and shows only an association.",
    },
  ],
  checkpoints: [
    {
      id: "c1",
      afterSection: "pop-sample",
      question: {
        prompt: "In a random sample of 80 students, 28 say they prefer pop music. What is the sample statistic, as a percent?",
        answer: { kind: "numeric", value: 35, unit: "%", tolerance: 0.01 },
        answerDisplay: "35\\%",
        inputHint: "Enter a percent, like 40%",
        hints: ["A statistic is computed from the sample, so divide by the sample size.", "The sample size is 80 (not the whole school)."],
        solution: [
          { text: "Divide the count by the sample size.", math: "\\hat{p}=\\frac{28}{80}=0.35" },
          { text: "Write it as a percent. This is a statistic, not the parameter.", math: "35\\%" },
        ],
        distractors: [{ value: "28", misconception: "concept-misread", feedback: "28 is a count, not a percent. Divide by the sample size, 80." }],
      },
    },
    { id: "c2", afterSection: "methods", question: { templateId: "u8.sampling-methods.identify", difficulty: 2 } },
    {
      id: "c3",
      afterSection: "bias",
      question: {
        prompt: "A radio show asks listeners to call in and vote on whether the city should build a new stadium. Which problem is MOST serious?",
        answer: {
          kind: "choice",
          correct: "vol",
          options: [
            { id: "vol", label: "Voluntary response: callers choose themselves, and strongly opinionated people are overrepresented." },
            { id: "lead", label: "Leading question: the wording of the question pushes callers toward yes.", misconception: "bias-type", feedback: "Nothing in the description says the wording is slanted. The issue is who participates." },
            { id: "cluster", label: "Cluster sampling: the show only surveys some groups.", misconception: "sampling-method", feedback: "No groups were randomly chosen. People selected themselves." },
            { id: "none", label: "None: a large number of callers makes the result reliable.", misconception: "bias-type", feedback: "A larger voluntary sample is still a voluntary sample. Size does not fix bias." },
          ],
        },
        answerDisplay: "\\text{Voluntary response}",
        hints: ["Who decided to be in the sample: the researcher or the listener?"],
        solution: [{ text: "Callers volunteer, so this is a voluntary response sample. Those who feel strongly are most likely to call, so the result does not represent the city." }],
      },
    },
    { id: "c4", afterSection: "study-types", question: { templateId: "u8.study-types.classify", difficulty: 2 } },
    { id: "c5", afterSection: "experiments", question: { templateId: "u8.experiment-design.components", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Writing \"music preference\" as the statistic.",
      why: "That is the topic or variable. A statistic is a number computed from the sample.",
      fix: "Write the number and who it describes: \"35% of the 80 students sampled prefer pop.\"",
      id: "concept-misread",
    },
    {
      mistake: "\"The sample is big (5,000), so the bias doesn't matter.\"",
      why: "Bias is about how the sample was chosen, not how large it is. A huge biased sample is still biased, just more precisely wrong.",
      fix: "First ask who could be included and who chose to respond. Only then think about size.",
      id: "bias-type",
    },
    {
      mistake: "Calling a method cluster when every group is sampled, or stratified when only some groups are used.",
      why: "The two sound alike. Cluster samples some groups completely; stratified samples every group partially.",
      fix: "Ask: do I sample FROM every group (stratified) or take everyone IN some groups (cluster)?",
      id: "sampling-method",
    },
    {
      mistake: "Calling \"the first 30 people through the door\" a systematic sample.",
      why: "Systematic needs a random start and a fixed step through a list. The first 30 arrivals are a convenience sample.",
      fix: "Look for \"every $k$th\" with a random start before you call it systematic.",
    },
    {
      mistake: "Calling any study that compares two groups an experiment.",
      why: "It is an experiment only if the researchers impose the treatment. Comparing groups that formed on their own is observational.",
      fix: "Ask: who decided which group each subject was in? If the researchers did, ideally by random assignment, it is an experiment.",
      id: "causation-claim",
    },
    {
      mistake: "Mixing up nonresponse and voluntary response.",
      why: "Nonresponse: you chose people who then did not answer. Voluntary response: people chose themselves to take part.",
      fix: "Who made the decision to enter the data: the researcher (nonresponse) or the participant (voluntary)?",
      id: "bias-type",
    },
  ],
  practice: {
    templateIds: [
      "u8.population-sample.identify",
      "u8.population-sample.statistic",
      "u8.sampling-methods.identify",
      "u8.sampling-methods.allocation",
      "u8.bias.identify",
      "u8.bias.statements",
      "u8.study-types.classify",
      "u8.study-types.match",
      "u8.experiment-design.components",
      "u8.experiment-design.flaws",
    ],
  },
  mastery: {
    templateIds: [
      "u8.population-sample.identify",
      "u8.population-sample.statistic",
      "u8.sampling-methods.identify",
      "u8.bias.identify",
      "u8.study-types.classify",
      "u8.experiment-design.components",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade teaches this day with fill-in-the-blank guided notes. He defines statistics as \"a collection of data that provides information,\" then population vs sample, and parameter vs statistic. His three worked examples are music preferences in a math class, co-workers dreaming in color and neighbors polled on a presidential vote. He lists the biases as under-coverage, nonresponse, voluntary, leading questions and social desirability, and the methods as random (names from a hat), systematic (random start, every $n$th), cluster (randomly pick SOME groups, survey all inside) and stratified (collect data from EACH group). He describes systematic as \"not used much.\" Studies are observational, experimental or survey. On homework and tests, expect to name the method and the bias in one or two words and then explain how the bias would push the results.",
  supplemental: [
    {
      title: "Convenience sampling and experiment design vocabulary",
      body:
        "The notes never name **convenience sampling** (sampling whoever is easiest to reach), though the review packet uses it implicitly when someone counts the nearest driveways. They also do not cover **control groups, placebos, blinding or replication**, and random assignment appears only briefly. These pieces are what make an experiment support cause-and-effect conclusions, so they are included here and in the practice questions.",
      reason: "The NC Math 3 standard on randomization in experiments (S-IC.3) expects them, and your tests can ask you to critique a study design.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 8, Sampling methods table",
      issue: "The guide says a simple random sample is one where \"everyone has an equal chance\".",
      correction: "Equal individual chances are not enough (proportional stratified and random-start systematic samples have them too). In a simple random sample every possible group of $n$ people is equally likely to be the sample.",
    },
    {
      source: "Day 1 Data Collection and Sampling Notes key, p.1 (\"More on Sample Data\")",
      issue: "Says every member must have an equal chance of being chosen and that taking many random samples \"eliminates\" bias.",
      correction: "In a simple random sample every possible sample of the chosen size is equally likely. Other random methods (systematic, cluster, stratified) do not give every possible sample the same chance, even though they still use chance in the selection. Random selection protects against selection bias, but it does not remove nonresponse, leading-question or social-desirability bias.",
    },
    {
      source: "Day 1 Data Collection and Sampling Notes key, pp.1-2",
      issue: "Describes a parameter or statistic as \"a question/quantity\" and the examples name the variable. Stratified sampling does not say to sample randomly within each group. Experiments do not mention random assignment or a comparison group. A sample is called \"a proportion of the group.\"",
      correction: "A parameter or statistic is a numerical summary (for example 62%). A sample is a subset of the population, not a proportion. Sample randomly within each stratum. An experiment needs random assignment and a comparison group to support cause and effect.",
    },
  ],
};
