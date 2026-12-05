import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u8-d1-data-collection-sampling",
  unitId: "u8",
  title: "Data Collection and Sampling",
  subtitle: "How to learn about a big group by asking a few, and how to avoid being fooled.",
  bigIdea:
    "**Statistics** is the study of collecting, organizing and judging data. Usually you cannot ask everyone, so you ask a small part of the group and use it to estimate the whole. How you pick that small part, and how the study is run, decide whether the answer can be trusted. This unit starts with those choices, because every later idea (margin of error, simulations, reading news articles) depends on them.",
  before: ["f-fractions", "f-statistics-basics"],
  videos: [
    {
      youtubeId: "Mb9BuEkbaHQ",
      title: "Statistic vs Parameter & Population vs Sample",
      seconds: 382,
      why: "A video on the difference between a statistic and a parameter, and between a population and a sample. It goes with the section **The words you need**. It does not cover sampling methods, bias or experiments, so use the later sections of these notes for those.",
    },
    {
      youtubeId: "VHYOuWu9jQI",
      title: "Descriptive Statistics vs Inferential Statistics",
      seconds: 440,
      why: "A video that compares describing a data set with drawing conclusions about a larger group from a sample. It goes with the section **What statistics is for**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What statistics is for",
      blocks: [
        {
          type: "text",
          text: "Suppose a principal wants to know whether the school's 1,200 students want a later start time. She could ask all 1,200. That takes days. Or she could ask 90 of them and use their answers to guess what all 1,200 think. The second plan is faster and cheaper, but it only works if the 90 are a fair picture of the 1,200.",
        },
        {
          type: "list",
          items: [
            "**Statistics** is a collection of data that provides information. It is also the subject that studies how to collect and judge data.",
            "**Data** means facts or measurements, such as 54 students said yes.",
            "The big question of this unit: *does the small group we looked at look like the big group we care about?*",
            "Two things decide that: **how the group was chosen** (sampling) and **how the study was run** (survey, observation or experiment).",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "A poor method gives a wrong answer that looks believable. A neat percent such as 89% sounds scientific even when it came from a bad sample. Knowing the methods lets you tell a trustworthy number from a misleading one.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Population",
          meaning: "The **entire group** the question is about.",
          example: "All 1,200 students at a school.",
        },
        {
          type: "term",
          term: "Sample",
          meaning: "The **part of the population** you actually collect data from. A sample is a subset of the population, not a percent.",
          example: "The 90 students the principal asked.",
        },
        {
          type: "term",
          term: "Parameter",
          meaning: "A **number that describes the whole population**. It is usually unknown, because you did not measure everyone.",
          example: "The percent of all 1,200 students who want a later start.",
        },
        {
          type: "term",
          term: "Statistic",
          meaning: "A **number that describes a sample**. You can compute it, and you use it to estimate the parameter.",
          example: "54 of the 90 students asked said yes, which is 60%.",
        },
        {
          type: "text",
          text: "A memory trick: **P**opulation goes with **P**arameter, and **S**ample goes with **S**tatistic. Name the number, not only the topic. \"Start-time preference\" is the thing you asked about (the **variable**). The statistic is the number: \"60% of the 90 students sampled said yes.\"",
        },
        {
          type: "table",
          headers: ["Kind", "Describes", "Known?", "Example (school of 1,200)"],
          rows: [
            ["**Parameter**", "The population", "Usually not", "Percent of all 1,200 who want a later start"],
            ["**Statistic**", "The sample", "Yes, you compute it", "60% of the 90 students asked"],
          ],
        },
      ],
      subsections: [
        {
          id: "sample-proportion",
          title: "Turning a count into a statistic",
          blocks: [
            {
              type: "text",
              text: "A **proportion** is a part out of a whole, written as a fraction or decimal. A **percent** is a proportion times 100. To turn a survey count into a statistic, divide the count by the sample size.",
            },
            {
              type: "equation",
              name: "Sample proportion",
              latex: "\\hat{p}=\\frac{x}{n}",
              formulaId: "u8.sample-proportion",
              inWords: "p-hat equals x divided by n. The sample proportion is the number of people with the trait divided by the number of people in the sample.",
              symbols: [
                { symbol: "\\hat{p}", meaning: "Read \"p-hat\". The **sample proportion**, a statistic. The little hat means \"estimated from a sample\". Multiply by 100 for a percent." },
                { symbol: "x", meaning: "How many people in the sample have the trait you are counting (for example, said yes)." },
                { symbol: "n", meaning: "The **sample size**: how many people you actually measured." },
                { symbol: "\\frac{x}{n}", meaning: "A fraction bar means divide. Top number divided by bottom number." },
              ],
              use: "Use it to turn a survey count into the statistic that estimates the population proportion $p$ (the parameter). Divide by the sample size $n$, never by the population size.",
              example: "28 of 80 students prefer an 8:30 start. $\\hat{p}=\\dfrac{28}{80}=0.35$, which is $0.35\\cdot100=35\\%$.",
            },
          ],
        },
      ],
    },
    {
      id: "random-idea",
      title: "Why random selection matters",
      blocks: [
        {
          type: "text",
          text: "A sample is useful only if it is **representative**, meaning it looks like the population in the ways that matter. If you ask only the students sitting in the band room, you will learn about band students.",
        },
        {
          type: "term",
          term: "Random selection",
          meaning: "Choosing members by **chance**, so no one is picked because of who they are or how easy they are to reach.",
          example: "Drawing names from a hat.",
        },
        {
          type: "list",
          items: [
            "When chance does the picking, no group is favored on purpose.",
            "So a random sample **tends** to look like the population. It is not perfect: two random samples can give different statistics. That sample-to-sample difference is the subject of the next lesson on margin of error.",
            "**Bias** is the opposite problem: a built-in lean that pushes results in one direction every time.",
          ],
        },
        {
          type: "term",
          term: "Bias",
          meaning: "A **systematic tendency** for a study to push results in one direction, away from the truth.",
          example: "Surveying only people at a gym about how often people exercise.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A bigger sample does not fix a bad selection method. 10,000 volunteers from a website are still volunteers. Ask first who could be picked and who chose to answer. Think about size only after that.",
        },
      ],
    },
    {
      id: "methods",
      title: "Sampling methods",
      blocks: [
        {
          type: "text",
          text: "A **sampling method** is the plan for choosing who goes in the sample. Four are named in Mr. Gloade's notes (random, systematic, cluster, stratified), and convenience is added here because tests use it. Try each one in the simulator and watch which members light up.",
        },
        {
          type: "visual",
          visual: {
            kind: "sampling-simulator",
            props: { method: "stratified" },
            caption: "Switch between methods. Which members are chosen, and from which groups?",
          },
        },
      ],
      subsections: [
        {
          id: "srs",
          title: "Random (simple random sample)",
          blocks: [
            {
              type: "term",
              term: "Simple random sample (SRS)",
              meaning: "Every possible group of $n$ members is equally likely to be the sample. Mr. Gloade calls this one **random** (names from a hat).",
              example: "Put all 1,200 names in a hat and draw 90.",
            },
            {
              type: "list",
              items: [
                "Every member has the same chance of being picked.",
                "It is the standard against which the other methods are compared.",
                "It needs a full list of the population, which is not always available.",
              ],
            },
          ],
        },
        {
          id: "systematic",
          title: "Systematic",
          blocks: [
            {
              type: "term",
              term: "Systematic sample",
              meaning: "Pick a **random starting point**, then take **every $k$th member** of a list. Mr. Gloade notes it is not used much.",
              example: "Survey every 20th rider on a numbered list.",
            },
            {
              type: "text",
              text: "To plan one, find the step size $k$ by dividing the list length by the sample size you want.",
            },
            {
              type: "equation",
              name: "Systematic sampling interval",
              latex: "k=\\frac{N}{n}",
              formulaId: "u8.systematic-interval",
              inWords: "k equals N divided by n. The step size is the population size divided by the sample size you want.",
              symbols: [
                { symbol: "k", meaning: "The **step size**: you take every $k$th member of the list." },
                { symbol: "N", meaning: "The **population size**, which is the length of the list." },
                { symbol: "n", meaning: "The **sample size** you want." },
              ],
              use: "Use it to plan a systematic sample. Choose a random start from 1 to $k$, then take every $k$th member. The start must be random, and the list should not have a repeating pattern that lines up with $k$.",
              example: "600 riders and you want 30. $k=\\dfrac{600}{30}=20$. With a random start of 7, you take riders 7, 27, 47, and so on.",
            },
          ],
        },
        {
          id: "cluster",
          title: "Cluster",
          blocks: [
            {
              type: "term",
              term: "Cluster sample",
              meaning: "Split the population into groups (called **clusters**), randomly choose **some** of the groups, and survey **everyone** in the chosen groups.",
              example: "A city has 40 neighborhoods. Randomly pick 5 and survey every household in them.",
            },
            {
              type: "text",
              text: "Cluster sampling is cheap, because you only travel to a few places. The risk is that the chosen groups may not look like the whole population.",
            },
          ],
        },
        {
          id: "stratified",
          title: "Stratified",
          blocks: [
            {
              type: "term",
              term: "Stratified sample",
              meaning: "Split the population into groups (called **strata**, one group is a **stratum**) that share a trait, then randomly sample **from every group**.",
              example: "Randomly select 20 students from each of the 9th, 10th, 11th and 12th grades.",
            },
            {
              type: "text",
              text: "This guarantees every group is represented. It is useful when the groups differ from each other and you want each one in the answer. Sample randomly within each group.",
            },
          ],
        },
        {
          id: "convenience",
          title: "Convenience",
          blocks: [
            {
              type: "term",
              term: "Convenience sample",
              meaning: "Whoever is **easiest to reach**. It is not random.",
              example: "The first 20 students through the cafeteria door.",
            },
            {
              type: "text",
              text: "Mr. Gloade's notes do not name this one, but it is the common wrong answer on tests. If there is no random start, no random choice of groups and no hat, think convenience.",
            },
          ],
        },
        {
          id: "compare-methods",
          title: "Side by side",
          blocks: [
            {
              type: "table",
              headers: ["Method", "How members are chosen", "Quick test"],
              rows: [
                ["**Random (SRS)**", "Names from a hat; every group of $n$ equally likely", "Pure chance, no structure"],
                ["**Systematic**", "Random start, then every $k$th member", "\"Every 20th\""],
                ["**Cluster**", "Randomly pick some groups, survey ALL of each chosen group", "Some groups, everyone inside"],
                ["**Stratified**", "Randomly sample from EVERY group", "Every group, some inside"],
                ["**Convenience**", "Easiest to reach", "\"First 20 who walk in\""],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Cluster and stratified sound alike and are mixed up often. Ask: *do I sample from every group, or only from some groups?* Every group, some inside is **stratified**. Some groups, everyone inside is **cluster**.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why do the quick tests work? Stratified plans to include every group, so no group is missed. Cluster saves effort by skipping groups entirely, and then must take everyone in the groups it keeps, so that each chosen group is fully counted.",
            },
          ],
        },
      ],
    },
    {
      id: "bias",
      title: "Sources of bias",
      blocks: [
        {
          type: "text",
          text: "**Overrepresented** means a group shows up in the sample more than its fair share. **Underrepresented** means less than its fair share. On Mr. Gloade's tests you name the bias in a word or two and then **say which way it pushes the results**. Learn each one with its direction.",
        },
        {
          type: "term",
          term: "Under-coverage",
          meaning: "Some part of the population has **no chance** to be picked.",
          example: "A phone-book survey misses people with no listed landline, so those people are underrepresented.",
        },
        {
          type: "term",
          term: "Nonresponse",
          meaning: "People the researcher **chose** do not answer, and those who do answer differ from those who do not.",
          example: "A mailed survey where only 10% mail it back.",
        },
        {
          type: "term",
          term: "Voluntary response",
          meaning: "People **choose themselves** to take part, so people with strong opinions are overrepresented.",
          example: "An online poll or a call-in radio vote.",
        },
        {
          type: "term",
          term: "Leading question",
          meaning: "The **wording** of a question nudges people toward one answer.",
          example: "\"Don't you agree that our fantastic new menu deserves praise?\"",
        },
        {
          type: "term",
          term: "Social desirability",
          meaning: "People give the answer that **sounds good** rather than the true one.",
          example: "\"Do you always wear a seat belt?\" Good behaviors are overreported.",
        },
        {
          type: "table",
          headers: ["Bias", "What goes wrong", "Typical effect on the result"],
          rows: [
            ["**Under-coverage**", "Part of the population cannot be picked", "The missing group is underrepresented"],
            ["**Nonresponse**", "Chosen people do not answer", "Responders differ from non-responders"],
            ["**Voluntary response**", "People pick themselves", "Extreme opinions are overrepresented"],
            ["**Leading question**", "Wording suggests an answer", "Answers tilt toward the wording"],
            ["**Social desirability**", "People answer to look good", "Good behaviors are overreported"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nonresponse and voluntary response are mixed up often. Ask who made the decision to enter the data. If the researcher chose the person and the person did not answer, it is nonresponse. If the person chose to take part, it is voluntary response.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Random selection protects against selection bias (who gets picked). It does not cure bad wording, nonresponse or people not telling the truth.",
        },
      ],
    },
    {
      id: "study-types",
      title: "Surveys, observational studies and experiments",
      blocks: [
        {
          type: "text",
          text: "How the data are gathered decides what you are allowed to conclude from them. The people or things being studied are called **subjects**. A **variable** is the thing measured about each subject, such as sleep hours.",
        },
        {
          type: "term",
          term: "Survey",
          meaning: "Researchers **ask** the sample questions.",
          example: "A poll asking 200 adults about their sleep.",
        },
        {
          type: "term",
          term: "Observational study",
          meaning: "Researchers **watch and record** without changing anything for the subjects, who are usually unaware or not interfered with.",
          example: "Counting how many students bike to school.",
        },
        {
          type: "term",
          term: "Experiment",
          meaning: "Researchers **impose a treatment** on the subjects and measure the effect.",
          example: "A clinical trial where one group gets a new medicine.",
        },
        {
          type: "text",
          text: "The test question is: *did the researcher decide who gets which treatment?* If yes, it is an experiment. If the researcher only recorded what people already did, it is not, even if two groups are compared.",
        },
        {
          type: "table",
          headers: ["Type", "What researchers do", "What it can show"],
          rows: [
            ["**Survey**", "Ask questions", "Opinions and facts people report"],
            ["**Observational study**", "Watch and record; change nothing", "An **association** (two things go together)"],
            ["**Experiment**", "Impose treatments, ideally with random assignment", "**Cause and effect**, if well designed"],
          ],
        },
      ],
    },
    {
      id: "experiments",
      title: "What makes a good experiment",
      blocks: [
        {
          type: "text",
          text: "A weak experiment can still be fooled by outside factors. A strong one has four ingredients. Mr. Gloade's notes only name manipulating one variable, so the rest are the standard supports for a cause-and-effect claim.",
        },
        {
          type: "term",
          term: "Treatment and comparison (control) group",
          meaning: "The **treatment** is what you impose. The **comparison group** gets no treatment or a standard one, so you have something to compare with. A **placebo** is a fake treatment that looks real.",
          example: "One group takes the new medicine, the other takes a sugar pill.",
        },
        {
          type: "term",
          term: "Random assignment",
          meaning: "Using **chance** to decide which subjects get which treatment, so the groups start out alike.",
          example: "A random number generator puts 60 volunteers on one schedule and 60 on another.",
        },
        {
          type: "term",
          term: "Blinding",
          meaning: "Subjects (and ideally the people measuring results) **do not know** who got which treatment.",
          example: "Neither patients nor doctors know which pill is the placebo.",
        },
        {
          type: "term",
          term: "Replication",
          meaning: "Using **enough subjects** that chance differences wash out.",
          example: "120 volunteers rather than 4.",
        },
        {
          type: "visual",
          visual: {
            kind: "random-assignment",
            caption: "Random assignment balances the groups, so a difference in results can be credited to the treatment.",
          },
        },
        {
          type: "callout",
          tone: "why",
          text: "Why does random assignment allow a cause-and-effect claim? If chance makes the groups, then age, health and habits are spread about equally across them. The only planned difference left is the treatment, so a difference in results is most likely due to it.",
        },
        {
          type: "table",
          headers: ["Kind", "Job", "Question it answers"],
          rows: [
            ["**Random sampling**", "Decides who gets into the study", "Can I generalize to the population?"],
            ["**Random assignment**", "Decides who gets which treatment", "Can I claim the treatment caused the difference?"],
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
          title: "Name the population, sample, statistic and parameter",
          problem: "A principal wants to know what percent of the school's 1,200 students favor a later start time. She randomly picks 90 students, and 54 say yes.",
          steps: [
            { text: "The population is everyone the question is about, which is all the students at the school.", math: "N=1200" },
            { text: "The sample is the group actually asked: the 90 chosen students.", math: "n=90" },
            { text: "The statistic is a number computed from the sample. Divide the count who said yes by the sample size.", math: "\\hat{p}=\\frac{54}{90}=0.6" },
            { text: "Turn the decimal into a percent by multiplying by 100.", math: "0.6\\cdot100=60\\%" },
            { text: "The parameter is the same quantity for the whole population: the percent of all 1,200 students who favor a later start. You do not know it, and the 60% is your estimate of it." },
          ],
          answer: "Population: all 1,200 students. Sample: the 90 students asked. Statistic: 60%. Parameter: the unknown percent of all students who favor a later start.",
        },
        {
          type: "example",
          title: "Identify the sampling method",
          problem: "(a) A bus company numbers its 600 riders, picks a random start from 1 to 20, and surveys every 20th rider. (b) A city has 40 neighborhoods. A planner randomly picks 5 and surveys every household in them. (c) A school has 100 freshmen, 100 sophomores and 100 juniors. A club randomly selects 20 students from each grade.",
          steps: [
            { text: "(a) A random start followed by every 20th rider is systematic. To find how many riders that picks, divide the list length by the step.", math: "n=\\frac{600}{20}=30" },
            { text: "(a) The sample has 30 riders. With a start of 7, the first is rider 7 and each next one is 20 higher, so the 30th is the start plus 29 steps of 20.", math: "7+29\\cdot20=587" },
            { text: "(b) Some neighborhoods are chosen and everyone inside is surveyed. That is cluster sampling. It skips $40-5=35$ neighborhoods completely.", math: "40-5=35" },
            { text: "(c) Every grade is sampled, with a random choice inside each one. That is stratified, with grade as the stratum. The sample size is the sum.", math: "20+20+20=60" },
          ],
          answer: "(a) Systematic. (b) Cluster. (c) Stratified.",
        },
        {
          type: "example",
          title: "How many from each group in a stratified sample?",
          problem: "A school has 480 freshmen, 360 sophomores, 240 juniors and 120 seniors. You want a stratified sample of 100 students, with each grade represented in proportion to its size. How many students come from each grade?",
          steps: [
            { text: "Find the population size by adding the grades.", math: "480+360+240+120=1200" },
            { text: "Find the fraction of the school you are sampling. Divide the sample size by the population size.", math: "\\frac{100}{1200}=\\frac{1}{12}" },
            { text: "Take that fraction of each grade, so each grade is represented in proportion to its size.", math: "480\\cdot\\frac{1}{12}=40,\\quad 360\\cdot\\frac{1}{12}=30,\\quad 240\\cdot\\frac{1}{12}=20,\\quad 120\\cdot\\frac{1}{12}=10" },
            { text: "Check that the pieces add to the sample size you wanted.", math: "40+30+20+10=100" },
            { text: "Within each grade, choose the students at random, for example by drawing names from a hat for that grade." },
          ],
          answer: "40 freshmen, 30 sophomores, 20 juniors and 10 seniors.",
        },
        {
          type: "example",
          title: "Name the bias and its effect",
          problem: "A school website posts the poll: \"Don't you agree that our fantastic new cafeteria menu deserves praise?\" Of the 62 students who clicked a response, 55 agreed. What problems does this result have, and which way does each push it?",
          steps: [
            { text: "Ask who answered. Students chose themselves by clicking, so this is a voluntary response sample. People with strong feelings are more likely to click." },
            { text: "Ask who could answer at all. Only students who visit the website could, so students with no internet or no interest are under-covered." },
            { text: "Look at the wording. \"Don't you agree\" and \"fantastic\" make a leading question that pushes toward agreement." },
            { text: "Compute the statistic so you know what the biased number says.", math: "\\hat{p}=\\frac{55}{62}\\approx0.887\\approx89\\%" },
            { text: "Both the self-selection and the wording push toward overstating approval, so 89% says little about all students." },
          ],
          answer: "Voluntary response bias (plus under-coverage) and a leading question. Both push the result toward overstating approval.",
        },
        {
          type: "example",
          title: "Is it an experiment, and can it show cause?",
          problem: "Study A: researchers survey 200 adults about their sleep, then record who caught a cold that winter. Study B: researchers recruit 120 volunteers, use a random number generator to put 60 on a 5-hour-a-night schedule and 60 on an 8-hour schedule for a week, then expose everyone to the same cold virus. Which is an experiment, and which can support the claim that less sleep causes more colds?",
          steps: [
            { text: "In Study A the researchers did not decide anyone's sleep. They recorded what people already did. That is observational, with a survey component." },
            { text: "In Study B the researchers imposed the sleep schedules. That is an experiment with two treatments.", math: "60+60=120" },
            { text: "Check the design of B. Random assignment makes the groups alike on age, health and habits, and everyone gets the same virus, so sleep is the planned difference." },
            { text: "In A, people who sleep less may differ in other ways, such as more stress or more time in crowds. Those differences could explain the colds, so A shows an association only." },
            { text: "B has a limit: the volunteers are not a random sample of everyone, so be careful generalizing to all people." },
          ],
          answer: "Study B is the experiment and can support a cause-and-effect claim (for people like the volunteers). Study A is observational and shows only an association.",
        },
      ],
    },
    {
      id: "practice-checks",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: "In a random sample of 80 students, 28 prefer pop music. What is the sample statistic as a percent?",
          hint: "Divide the count by the sample size, then multiply by 100.",
          answer: "$\\hat{p}=\\dfrac{28}{80}=0.35$, so **35%**.",
        },
        {
          type: "try",
          prompt: "A list has 900 customers and you want a systematic sample of 45. Find the step size $k$.",
          hint: "Divide the list length by the sample size.",
          answer: "$k=\\dfrac{900}{45}=20$. Choose a random start from 1 to 20, then take every 20th customer.",
        },
        {
          type: "try",
          prompt: "A radio show asks listeners to call in and vote on whether the city should build a new stadium. Name the most serious problem and say which way it pushes the result.",
          hint: "Who decided to be in the sample: the researcher or the listener?",
          answer: "**Voluntary response**. Listeners choose themselves, and people with strong opinions are most likely to call, so extreme views are overrepresented. A large number of callers does not fix this.",
        },
        {
          type: "try",
          prompt: "A researcher lists all 20 homerooms, randomly picks 4, and surveys every student in those 4 rooms. Name the method.",
          hint: "Did she sample from every group or only from some groups?",
          answer: "**Cluster** sampling. Some groups were chosen and everyone inside was surveyed.",
        },
        {
          type: "try",
          prompt: "Researchers compare test scores of students who chose to join a tutoring program with students who did not. Is this an experiment? Can it show that tutoring causes higher scores?",
          hint: "Who decided which group each student was in?",
          answer: "It is **observational**, because the students chose their own groups. It shows an association only. Students who join may be more motivated, which could explain the scores.",
        },
      ],
    },
    {
      id: "mistakes-tests",
      title: "Common mistakes and the tests",
      blocks: [
        {
          type: "list",
          items: [
            "**Naming the topic as the statistic.** \"Music preference\" is the variable. The statistic is a number such as \"35% of the 80 students sampled prefer pop.\"",
            "**Dividing by the population size** when finding $\\hat{p}$. Divide by the sample size $n$.",
            "**Thinking a big sample cures bias.** Size does not fix how people were chosen.",
            "**Calling \"the first 30 people through the door\" systematic.** It has no random start and no fixed step, so it is convenience.",
            "**Calling any two-group comparison an experiment.** It is an experiment only if researchers impose the treatment.",
            "**Naming the bias but not the direction.** Always add which way the result is pushed.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "On Mr. Gloade's homework and tests, expect to name the sampling method and the bias in one or two words, then explain how the bias would push the results. The end-of-course exam (EOC) can also ask you to critique a study design, so know the experiment ingredients above.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Your notes key calls a simple random sample one where \"everyone has an equal chance\". Equal individual chances are not quite enough. In a simple random sample every possible group of $n$ people is equally likely. Also, taking many random samples does not eliminate bias from bad wording or nonresponse.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Key point", "Watch for"],
    rows: [
      ["**Population vs sample**", "Population is the whole group; sample is the part you measure", "A sample is a subset, not a percent"],
      ["**Parameter vs statistic**", "Parameter describes the population (unknown); statistic describes the sample, e.g. $\\hat{p}=\\frac{x}{n}$", "Divide by the sample size $n$; write a number, not the topic"],
      ["**Random and systematic**", "Random: names from a hat. Systematic: random start, every $k$th, $k=\\frac{N}{n}$", "\"First 30 through the door\" is convenience"],
      ["**Cluster vs stratified**", "Cluster: some groups, everyone inside. Stratified: every group, some inside", "Do not swap them"],
      ["**Bias**", "Under-coverage, nonresponse, voluntary response, leading question, social desirability", "Name the bias and which way it pushes"],
      ["**Study types**", "Survey asks; observational watches; experiment imposes a treatment", "Comparing two groups is not automatically an experiment"],
      ["**Good experiment**", "Treatment and comparison group, random assignment, blinding, replication", "Random sampling is about who is in; random assignment is about who gets which treatment"],
    ],
  },
  practice: [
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
};
