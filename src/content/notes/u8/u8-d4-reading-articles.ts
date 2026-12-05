import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u8-d4-reading-articles",
  unitId: "u8",
  title: "Reading Statistical Articles",
  subtitle: "A checklist for deciding what a news story about data really proves.",
  bigIdea:
    "A news headline gives you a conclusion. A careful reader asks how the data were collected before believing it: who was studied, how they were chosen, whether researchers assigned the treatment or only watched, and what the graph and the margin of error really say. Only a well-run **experiment** can show that one thing **causes** another. A study that only watches can show that two things are **associated**.",
  before: ["f-statistics-basics", "u8-d1-data-collection-sampling", "u8-d2-margin-of-error"],
  videos: [
    {
      youtubeId: "Mb9BuEkbaHQ",
      title: "Statistic vs Parameter & Population vs Sample",
      seconds: 382,
      why: "A short video on the difference between a population and a sample, and between a parameter and a statistic. It goes with **The words you need** and **Population, sample, statistic and parameter**.",
    },
    {
      youtubeId: "_aQTgv_OOSU",
      title: "Finding The Confidence Interval of a Population Proportion Using The Normal Distribution",
      seconds: 1706,
      why: "A longer video on confidence intervals for a proportion, which is the idea behind a poll's margin of error. It uses the normal distribution, so it goes further than these notes. Watch it with **Does the headline claim hold up?**",
    },
    {
      youtubeId: "VHYOuWu9jQI",
      title: "Descriptive Statistics vs Inferential Statistics",
      seconds: 440,
      why: "A short video on describing a data set versus using a sample to make claims about a population. It goes with **What the article is trying to do**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What the article is trying to do",
      blocks: [
        {
          type: "text",
          text: "News stories often report a study: \"Coffee drinkers are healthier\" or \"Most adults support a new plan.\" The headline states a conclusion. The data behind it came from some group of people, collected in some way. A conclusion is only as good as the way the data were collected.",
        },
        {
          type: "text",
          text: "This is a **practice day**. Mr. Gloade gives you two real articles and a fixed list of questions (about 12 for the first article and 10 for the second). The first is an NPR poll about sharing health data for research. The second is a science news story, \"Lack of sleep puts you at higher risk for colds.\" These notes teach the method for every question on that list, so you can apply it to any article.",
        },
        {
          type: "list",
          items: [
            "Write your answers in **full sentences** and give a reason for each.",
            "If the article does not give a detail you need, write that the information is **not available**. Do not guess.",
          ],
        },
        {
          type: "term",
          term: "Statistics",
          meaning: "The math of collecting, describing and drawing conclusions from data. **Data** are facts or measurements, such as answers to a poll question.",
        },
        {
          type: "term",
          term: "Claim",
          meaning: "The conclusion the headline or article states.",
          example: "\"Most adults support the plan.\"",
        },
        {
          type: "term",
          term: "Evidence",
          meaning: "The data and the way they were collected. You judge a claim by checking whether the evidence supports it.",
        },
      ],
    },
    {
      id: "checklist",
      title: "The article checklist",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade's article tasks ask the same kinds of questions every time. Work down this table in order. Each row is explained in the sections that follow. New words in it, such as statistic, parameter and interval, are defined in those sections.",
        },
        {
          type: "table",
          headers: ["Question", "What to look for", "Section"],
          rows: [
            ["Source", "Who collected the data and who published the article?", "The words you need"],
            ["Study design", "Survey, observational study or experiment?", "Study design"],
            ["Population and sample", "Who is the claim about, and who was actually studied? How were they chosen?", "Population and sample"],
            ["Bias", "Does the sample leave out groups, or are the questions slanted?", "Bias"],
            ["Graph", "What kind of graph, what do the axes show, is anything misleading?", "Reading the graph"],
            ["Numbers", "Which number is a statistic, which is a parameter, and what is the interval?", "Statistic and parameter"],
            ["Claim", "Does the evidence support the headline? Can we say one thing causes the other?", "Cause and effect, and the claim"],
          ],
          caption: "Seven questions that cover every item in Mr. Gloade's article tasks.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Source",
          meaning: "Who collected the data and who published the story. A group that gains from a result may collect the data in a way that favors it.",
          example: "A coffee company paying for a study that says coffee is healthy.",
        },
        {
          type: "term",
          term: "Population",
          meaning: "The whole group the claim is about.",
          example: "All adults in the United States.",
        },
        {
          type: "term",
          term: "Sample",
          meaning: "The part of the population that was actually studied.",
          example: "1,000 adults who answered a phone poll.",
        },
        {
          type: "term",
          term: "Parameter",
          meaning: "A number that describes the whole **population**. It is usually unknown, because you cannot ask everyone.",
          example: "The percent of **all** US adults who would share health data.",
        },
        {
          type: "term",
          term: "Statistic",
          meaning: "A number computed from the **sample**. You use it to estimate the parameter.",
          example: "The percent of the 1,000 people polled who said yes.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A feature that can differ from person to person, such as hours of sleep or whether a person catches a cold.",
        },
        {
          type: "term",
          term: "Association (correlation)",
          meaning: "Two variables move together in a pattern. It does not say that one causes the other.",
        },
        {
          type: "term",
          term: "Causation",
          meaning: "A change in one variable produces a change in the other.",
        },
        {
          type: "term",
          term: "Confounding",
          meaning: "When the effect of a treatment cannot be separated from another factor that differs between the groups.",
          example: "Heavy sleepers are also less stressed, so you cannot tell whether sleep or low stress kept them from getting sick.",
        },
        {
          type: "term",
          term: "Lurking variable",
          meaning: "A hidden third variable that influences both of the variables you are comparing and creates a misleading link.",
          example: "Hot weather raises both ice cream sales and sunburns.",
        },
      ],
      subsections: [
        {
          id: "population-sample",
          title: "Population, sample, statistic and parameter",
          blocks: [
            {
              type: "text",
              text: "A poll cannot ask everyone, so it asks a sample and uses the answer to estimate the population. Keep the pairs straight.",
            },
            {
              type: "table",
              headers: ["Number", "Describes", "Known?", "Example"],
              rows: [
                ["Parameter", "The population", "Usually not", "Percent of all US adults who would share health data"],
                ["Statistic", "The sample", "Yes, it is computed from the data", "Percent of the people polled who said they would"],
              ],
              caption: "A statistic estimates a parameter. Memory trick: **P**arameter goes with **P**opulation, **S**tatistic goes with **S**ample.",
            },
            {
              type: "equation",
              name: "Sample proportion",
              latex: "\\hat{p}=\\frac{x}{n}",
              inWords: "The sample proportion equals the number of people with the trait, divided by the number of people in the sample.",
              symbols: [
                { symbol: "\\hat{p}", meaning: "read \"p-hat\". The **sample proportion**: the fraction of the sample that has the trait. It is a statistic. The hat means \"estimated from a sample\"." },
                { symbol: "x", meaning: "how many people in the sample have the trait (for example, answered yes)" },
                { symbol: "n", meaning: "the sample size: how many people were studied in all" },
                { symbol: "\\dfrac{x}{n}", meaning: "a fraction means division. Dividing gives a decimal. Multiply by 100 to get a percent." },
              ],
              use: "Turn poll counts into the statistic the article reports. Both $x$ and $n$ must be counts, and $x$ cannot be larger than $n$.",
              example: "In a poll of $n=1000$ people, $x=540$ say yes. $\\hat{p}=\\dfrac{540}{1000}=0.54$, which is $0.54\\times100=54\\%$.",
              formulaId: "u8.sample-proportion",
            },
          ],
        },
      ],
    },
    {
      id: "design",
      title: "Study design decides the conclusion",
      blocks: [
        {
          type: "text",
          text: "The way a study was run tells you what its data can support. There are three common designs.",
        },
        {
          type: "term",
          term: "Survey",
          meaning: "Researchers **ask** questions of a sample.",
          example: "Phoning 800 homes to ask about screen time.",
        },
        {
          type: "term",
          term: "Observational study",
          meaning: "Researchers only **watch and record**. They do not decide who gets what.",
          example: "Counting how many students carry a reusable water bottle.",
        },
        {
          type: "term",
          term: "Experiment",
          meaning: "Researchers **impose a treatment** on the subjects and measure the result. A **treatment** is the thing done to the subjects, such as using a new study app.",
          example: "A school gives half its classes a new app and compares test scores.",
        },
        {
          type: "term",
          term: "Random sample",
          meaning: "A sample chosen by chance, so every member of the population had a fair chance of being picked. It lets you **generalize** (apply what you found to the whole population).",
        },
        {
          type: "term",
          term: "Random assignment",
          meaning: "Subjects are put into groups by chance (like a coin flip). It is what lets an experiment support cause and effect.",
        },
        {
          type: "list",
          items: [
            "Researcher **imposes** the treatment: **experiment**.",
            "Researcher **asks** questions: **survey**.",
            "Researcher only **records**: **observational study**.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "A study with two groups is not automatically an experiment. It is an experiment only if the researchers **assigned** the groups. Ask: \"Who decided which group each person joined?\" If the people chose for themselves, it is observational.",
        },
      ],
      subsections: [
        {
          id: "two-questions",
          title: "Two different questions",
          blocks: [
            {
              type: "text",
              text: "Design answers two separate questions. **Sampling** decides who the results apply to. **Assignment** decides whether you can claim cause.",
            },
            {
              type: "table",
              headers: ["Design", "Can generalize to the population?", "Can claim cause and effect?"],
              rows: [
                ["Random sample, observational", "Yes, if there is no bias", "No"],
                ["Volunteer survey", "No", "No"],
                ["Experiment with random assignment, volunteers only", "Not far beyond the volunteers", "Yes"],
                ["Experiment with random assignment and a random sample", "Yes", "Yes"],
              ],
              caption: "Who it applies to (sampling) and whether it caused the change (assignment) are different questions.",
            },
          ],
        },
        {
          id: "why-experiments",
          title: "Why experiments can show cause",
          blocks: [
            {
              type: "text",
              text: "With **random assignment**, the groups start out alike on everything: age, health, habits, and factors nobody measured. If the groups end up different, the treatment is the best explanation. Use the tool below to see random assignment balance two groups.",
            },
            {
              type: "visual",
              visual: { kind: "random-assignment", caption: "Random assignment spreads lurking variables evenly across the groups." },
            },
            {
              type: "callout",
              tone: "why",
              text: "If people choose their own group, the groups can differ in other ways. Heavy sleepers might also be healthier and less stressed. Then you cannot tell whether sleep or those other differences changed the result. Chance does not favor either group, so random assignment removes this problem on average.",
            },
            {
              type: "text",
              text: "A study can mix designs. In the sleep-and-colds article, a researcher might randomly assign who is exposed to a cold virus (an imposed, randomized factor) while only recording how long each person slept (an observed factor). Cause can be claimed only for what was randomly assigned. Read which factor the researchers actually controlled.",
            },
          ],
        },
      ],
    },
    {
      id: "bias",
      title: "Sample and bias",
      blocks: [
        {
          type: "term",
          term: "Representative sample",
          meaning: "A sample whose makeup matches the population: the same mix of ages, regions and so on.",
        },
        {
          type: "term",
          term: "Bias",
          meaning: "A built-in tendency for a study to miss the truth in one direction. Bias comes from **how people were chosen or how they answered**, not from bad luck.",
        },
        {
          type: "table",
          headers: ["Kind of bias", "What goes wrong", "Example"],
          rows: [
            ["Undercoverage", "Some part of the population has no chance to be picked", "A phone poll that only calls landlines misses people who have only cell phones"],
            ["Voluntary response", "People choose to take part, and those with strong opinions respond most", "An online form that readers of a health website fill out"],
            ["Nonresponse", "Many people picked do not answer, and they may differ from those who do", "Only 1 in 10 mailed surveys come back"],
            ["Wording", "A slanted question pushes the answer", "\"Do you agree that wasteful taxes should be cut?\""],
            ["Convenience sample", "The easiest people to reach are used", "Asking the first 30 people at the school door"],
          ],
          caption: "Name the bias, then say which way it pushes the result if you can.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A large sample does not fix bias. If 5,000 volunteers all come from one website, you have 5,000 biased answers. Check **how** the sample was chosen before you look at **how big** it is.",
        },
        {
          type: "text",
          text: "To judge whether a sample is representative, compare it with the population the headline talks about. If the headline says \"adults\" and the poll only reached readers of one magazine, the sample does not match.",
        },
      ],
    },
    {
      id: "graph",
      title: "Reading the graph",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade asks you to name the graph type, read its axes, describe patterns and say whether it is a good display. Read the axis labels and start values **before** you read the pattern.",
        },
        {
          type: "term",
          term: "Axis",
          meaning: "A number line along the side or bottom of a graph. The **horizontal axis** runs left to right and the **vertical axis** runs up and down. Each should be labeled with what it measures and the units.",
        },
        {
          type: "text",
          text: "To decide whether a graph is a **good display**, check each of these:\n\n- **Title and labels:** does each axis say what it measures and the units?\n- **Start value:** does a bar chart start at 0?\n- **Even scale:** are the numbers on an axis spaced evenly?\n- **Right type:** does the graph type fit the question (bars for categories, scatterplot for two numbers)?",
        },
        {
          type: "table",
          headers: ["Graph", "Best for", "What to read"],
          rows: [
            ["Bar chart", "Comparing amounts for categories", "The height of each bar and where the vertical axis starts"],
            ["Histogram", "The shape of one numeric variable", "Where the data cluster, how spread out they are"],
            ["Scatterplot", "The link between two numeric variables", "Direction, strength and shape of the pattern"],
            ["Pie chart", "Parts of a whole", "The percent in each slice, which should total 100%"],
          ],
          caption: "Common graph types in news articles.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A bar chart whose vertical axis starts at 50 instead of 0 makes small differences look huge. A difference between 9.6 and 9.0 on an axis from 8 to 10 looks like a big gap. Unlabeled axes hide what is being measured. Always check the start value and the labels.",
        },
      ],
      subsections: [
        {
          id: "scatter",
          title: "Reading a scatterplot",
          blocks: [
            {
              type: "term",
              term: "Scatterplot",
              meaning: "A graph where each dot is one person or thing, placed by two measurements: one across (horizontal axis) and one up (vertical axis).",
            },
            {
              type: "text",
              text: "Describe a scatterplot with three words: **direction** (positive means the dots rise to the right, negative means they fall), **strength** (tight around a line, or loose) and **shape** (straight or curved). The plot below shows foot length against reading score for children aged 6 to 12.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "stat",
                  chart: "scatter",
                  data: [[17, 31], [18, 36], [18, 33], [19, 41], [20, 44], [21, 50], [21, 53], [22, 55], [23, 63], [24, 66]],
                  xLabel: "Foot length (cm)",
                  yLabel: "Reading score",
                  caption: "A strong positive association: longer feet go with higher scores. Age explains both.",
                },
                caption: "Direction positive, strength strong, shape roughly straight.",
              },
            },
            {
              type: "text",
              text: "Does stretching your feet improve reading? No. **Age** is a lurking variable: older children have bigger feet and have also had more years of practice at reading. Whenever two things move together, ask what third factor could drive both.",
            },
            {
              type: "callout",
              tone: "remember",
              text: "A strong pattern still does not prove cause. Strength says how tightly the dots follow a pattern. It says nothing about why.",
            },
          ],
        },
      ],
    },
    {
      id: "claim",
      title: "Does the headline claim hold up?",
      blocks: [
        {
          type: "text",
          text: "A poll headline often says \"most\" or \"a majority.\" You test that claim with a margin of error. A poll only asks a sample, so its percent will not match the population percent exactly. The margin of error says how far off it could be because of luck in who happened to be picked.",
        },
        {
          type: "term",
          term: "Margin of error (ME)",
          meaning: "How far the sample percent could plausibly be from the true population percent, because of the luck of who was picked (**random sampling variation**) and nothing else. It is usually reported as \"plus or minus\" some percent.",
          example: "\"54%, margin of error 3 points\" means the true percent is probably within 3 points of 54%.",
        },
        {
          type: "term",
          term: "Confidence interval",
          meaning: "The range of plausible values for the true population percent. You build it by adding and subtracting the margin of error.",
        },
        {
          type: "equation",
          name: "Quick margin of error",
          latex: "\\text{ME}\\approx\\frac{1}{\\sqrt{n}}",
          inWords: "The margin of error is about one divided by the square root of the sample size.",
          symbols: [
            { symbol: "\\text{ME}", meaning: "the margin of error, written as a decimal (multiply by 100 for a percent). It is the \"about 95% sure\" kind: if the same poll were done 100 times, about 95 of the results would land within this distance of the true percent." },
            { symbol: "\\approx", meaning: "\"is approximately equal to\". The formula is an estimate, not exact." },
            { symbol: "n", meaning: "the sample size, the number of people polled" },
            { symbol: "\\sqrt{n}", meaning: "the square root of $n$: the number that multiplied by itself gives $n$. For example $\\sqrt{625}=25$ because $25\\times25=625$." },
            { symbol: "\\dfrac{1}{\\sqrt{n}}", meaning: "1 divided by that square root. Bigger $n$ gives a smaller margin of error." },
          ],
          use: "Estimate the margin of error from the sample size alone. It needs a sample picked by pure chance (every person equally likely to be chosen), with at least 10 yes answers and 10 no answers. It covers random sampling variation only, never bias.",
          example: "A random poll surveys $n=625$ people. $\\text{ME}\\approx\\dfrac{1}{\\sqrt{625}}=\\dfrac{1}{25}=0.04$, which is $4\\%$.",
          formulaId: "u8.margin-of-error-quick",
        },
        {
          type: "equation",
          name: "Confidence interval for a proportion",
          latex: "(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})",
          inWords: "The interval runs from the sample proportion minus the margin of error, up to the sample proportion plus the margin of error.",
          symbols: [
            { symbol: "\\hat{p}", meaning: "the sample proportion (the statistic): the poll's percent, written as a decimal or percent" },
            { symbol: "\\text{ME}", meaning: "the margin of error, in the same units as $\\hat{p}$ (both percents or both decimals)" },
            { symbol: "(\\ ,\\ )", meaning: "interval notation: the first number is the low end, the second is the high end" },
            { symbol: "\\hat{p}-\\text{ME}", meaning: "the low end of the interval" },
            { symbol: "\\hat{p}+\\text{ME}", meaning: "the high end of the interval" },
          ],
          use: "Give a range of plausible values for the TRUE population percent (the parameter), then test a claim against it. The conditions are a random sample that is large enough. It says nothing about bias.",
          example: "A poll of about 1000 adults has $\\hat{p}=69\\%$ and $\\text{ME}=3.2\\%$. The low end is $69-3.2=65.8$ and the high end is $69+3.2=72.2$, so the interval is $(65.8\\%,\\ 72.2\\%)$.",
          formulaId: "u8.confidence-interval-proportion",
        },
        {
          type: "equation",
          name: "Test for \"a majority\"",
          latex: "\\hat{p}-\\text{ME}>50\\%",
          inWords: "A majority is supported only if the low end of the interval is above 50 percent.",
          symbols: [
            { symbol: "\\hat{p}-\\text{ME}", meaning: "the low end of the interval" },
            { symbol: ">", meaning: "\"is greater than\"" },
            { symbol: "50\\%", meaning: "one half. A **majority** means more than half." },
          ],
          use: "Check headlines that say \"most\", \"a majority\" or \"more than half.\" If 50% is **inside** the interval, the true percent could be below half, so the claim is not supported.",
          example: "Interval $(47\\%,\\ 57\\%)$: the low end $47$ is not above $50$, so \"most\" is not supported.",
        },
        {
          type: "callout",
          tone: "why",
          text: "The true percent is one fixed number that we do not know. The interval is our range of plausible values for it. If the whole range sits above 50%, every plausible value is a majority. If the range includes 50% or lower values, a majority is only one possibility among several.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A margin of error only covers **random sampling variation**. It cannot repair a biased sample, slanted questions or dishonest answers. A poll of 10,000 volunteers has a tiny margin of error and can still be badly wrong.",
        },
        {
          type: "text",
          text: "Notice how sample size changes the margin of error. Each row below comes from $1/\\sqrt{n}$.",
        },
        {
          type: "table",
          headers: ["Sample size $n$", "$\\sqrt{n}$", "ME as a decimal", "ME as a percent"],
          rows: [
            ["100", "10", "0.1", "10%"],
            ["400", "20", "0.05", "5%"],
            ["2,500", "50", "0.02", "2%"],
            ["10,000", "100", "0.01", "1%"],
          ],
          caption: "Four times as many people cuts the margin of error in half. More people helps, but each extra person helps less than the one before.",
        },
      ],
    },
    {
      id: "cause",
      title: "Cause and effect, and the claim",
      blocks: [
        {
          type: "text",
          text: "The last question on each article is usually: \"Can we conclude cause and effect?\" Use this decision order.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Did researchers **assign** the treatment? If not, it is observational or a survey, so say \"associated with\", not \"causes\".",
            "If they assigned it, was the assignment **random**? If yes, cause and effect can be supported for that factor.",
            "Is there a **lurking variable** that could explain the pattern? Name one that is plausible.",
            "Does the sample match the population in the headline? If not, say how far the result can be applied.",
          ],
        },
        {
          type: "table",
          headers: ["Wording", "What it claims", "Needs"],
          rows: [
            ["\"is associated with\", \"is linked to\"", "The variables move together", "Any design"],
            ["\"causes\", \"leads to\", \"makes\"", "A change in one produces a change in the other", "A randomized experiment"],
            ["\"adults in general\"", "A claim about the whole population", "A random, unbiased, representative sample"],
          ],
          caption: "Match the strength of the words in the headline to the strength of the design.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "When information is missing, write it as a finding. For example: \"The article does not say how the people were chosen, so I cannot judge whether the sample is representative.\" Mr. Gloade wants that sentence, not a guess.",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Classify the study and the conclusion",
          problem: "Name each study type and say whether it can show cause and effect.\n\n(a) Researchers call 800 randomly chosen homes and ask about screen time.\n\n(b) Researchers count how many students bring a reusable water bottle to school.\n\n(c) A school randomly assigns half of the 9th-grade classes to a new study app and the rest to their usual routine, then compares test scores.",
          steps: [
            { text: "(a) The researchers ask questions of a sample, so this is a **survey**. The homes were randomly chosen, so it can generalize. Nobody was assigned a treatment, so it cannot show cause." },
            { text: "(b) The researchers only watch and count. That is an **observational study**, so it cannot show cause." },
            { text: "(c) The school decides who uses the app, and it decides by chance. That is an **experiment** with random assignment, so it can support a cause-and-effect conclusion about the app." },
            { text: "Check the rule of thumb. Imposing the treatment gives an experiment, asking gives a survey, only recording gives an observational study." },
          ],
          answer: "(a) Survey, no cause. (b) Observational, no cause. (c) Experiment with random assignment, can show cause.",
        },
        {
          type: "example",
          title: "Statistic or parameter",
          problem: "A poll asks 1,000 randomly chosen US adults whether they would share their health data for research. 540 say yes. Find the statistic, and say what the parameter is.",
          steps: [
            { text: "Identify the sample. It is the 1,000 adults who were asked, so $n=1000$. The number who said yes is $x=540$." },
            { text: "Compute the sample proportion by dividing yes answers by the sample size. This divides the part by the whole.", math: "\\hat{p}=\\frac{540}{1000}=0.54" },
            { text: "Change the decimal to a percent by multiplying by 100, because that is how the article would report it.", math: "0.54\\times100=54\\%" },
            { text: "The 54% comes from the sample, so it is the **statistic**. The **parameter** is the percent of **all** US adults who would share their data. It is unknown, and 54% is our estimate of it." },
          ],
          answer: "Statistic: $\\hat{p}=54\\%$ of the sample. Parameter: the true percent of all US adults who would share health data (unknown).",
        },
        {
          type: "example",
          title: "Find the lurking variable",
          problem: "A study of 50 cities finds that cities with more ice cream sales also have more sunburn cases. Does ice cream cause sunburn? Name a lurking variable, and say how you could test a real cause.",
          steps: [
            { text: "State what the data show. When one variable goes up, so does the other, so there is a positive **association**." },
            { text: "Look for a third factor that drives both. Hot, sunny weather makes people buy more ice cream **and** spend more time in the sun. Weather is a lurking variable." },
            { text: "Because a third factor can explain the pattern, we cannot conclude that ice cream causes sunburn." },
            { text: "To test a possible cause, run an experiment. Randomly assign volunteers to eat ice cream or not, keep sun exposure the same for both groups, and compare sunburns." },
          ],
          answer: "No. It is only an association. Hot sunny weather is a lurking variable. A randomized experiment is needed to test cause.",
        },
        {
          type: "example",
          title: "Does the interval support the headline?",
          problem: "A headline says \"Most adults support the new transit plan.\" The article says a random sample of 1,024 adults was polled and 54% supported the plan. Use $\\text{ME}\\approx1/\\sqrt{n}$ to check the headline. Would \"Overwhelming majority supports plan\" be justified?",
          steps: [
            { text: "Find the square root of the sample size, because the formula needs $\\sqrt{n}$. Since $32\\times32=1024$:", math: "\\sqrt{1024}=32" },
            { text: "Divide 1 by that square root to get the margin of error as a decimal.", math: "\\text{ME}\\approx\\frac{1}{32}=0.03125" },
            { text: "Change to a percent by multiplying by 100, so it is in the same units as the 54%. It is about 3.1%.", math: "0.03125\\times100=3.125\\%\\approx3.1\\%" },
            { text: "Build the interval. Subtract for the low end and add for the high end, rounding to one decimal place.", math: "(54-3.1,\\ 54+3.1)=(50.9\\%,\\ 57.1\\%)" },
            { text: "Test for a majority. The low end, 50.9, is above 50, so the whole interval is above half. \"Most adults\" is supported, but narrowly: the low end is only 0.9 points above 50." },
            { text: "\"Overwhelming majority\" would need percents far above 50. The interval ends at 57.1%, so that claim is not supported." },
            { text: "All of this assumes a random sample with no bias, which the article states. We would still want to know how the question was worded." },
          ],
          answer: "ME is about 3.1%, so the interval is about (50.9%, 57.1%). \"Most adults\" is supported, narrowly. \"Overwhelming majority\" is not supported.",
        },
        {
          type: "example",
          title: "A poll that cannot claim a majority",
          problem: "A random poll of 400 voters finds that 52% favor a new park. The headline says \"Majority of voters want the park.\" Is the headline supported?",
          steps: [
            { text: "Find $\\sqrt{400}$. Since $20\\times20=400$:", math: "\\sqrt{400}=20" },
            { text: "Compute the margin of error as a decimal, then as a percent.", math: "\\text{ME}\\approx\\frac{1}{20}=0.05=5\\%" },
            { text: "Build the interval around 52%.", math: "(52-5,\\ 52+5)=(47\\%,\\ 57\\%)" },
            { text: "Test for a majority. The low end is 47, which is below 50. The interval contains 50% and values below it, so the true percent could be less than half." },
            { text: "The sample shows 52%, but the headline says more than the data can support." },
          ],
          answer: "Not supported. The interval (47%, 57%) includes 50%, so a majority cannot be claimed.",
        },
        {
          type: "example",
          title: "Critique a whole article",
          problem: "Headline: \"Coffee drinkers are healthier!\" The article says a health website asked its readers to fill out an online form. Of 5,000 volunteers, coffee drinkers reported fewer illnesses than non-drinkers. The graph's vertical axis runs from 8 to 10 illnesses per year. Critique the article with the checklist.",
          steps: [
            { text: "**Design.** Readers chose to answer the questions, so this is a voluntary-response survey and it is observational. Nobody was assigned to drink coffee." },
            { text: "**Sample and bias.** The sample is self-selected readers of one health website, so it does not represent all people. It has voluntary-response bias and undercoverage. Illness is self-reported. A sample of 5,000 does not fix these problems." },
            { text: "**Graph.** The vertical axis starts at 8, not 0. A gap such as 9.6 versus 9.0 illnesses per year would look enormous when it is small." },
            { text: "**Claim.** \"Healthier\" suggests that coffee causes better health. The study shows at most an association. Lurking variables such as income, exercise, age and work schedule could explain it." },
            { text: "**Missing information.** The article does not say how illnesses were counted or give a margin of error. State that this information is not available." },
          ],
          answer: "An observational voluntary-response survey. It cannot generalize (bias) and cannot show cause. The cut-off axis exaggerates the difference. The headline is not supported.",
        },
        {
          type: "try",
          prompt: "A researcher flips a coin for each of 200 volunteers. Heads: the volunteer takes a new vitamin for 3 months. Tails: no vitamin. Then she compares how many colds each group had. Name the study type, and say whether it can show cause.",
          answer: "An experiment (the researcher imposes the treatment) with random assignment (the coin). It can support a cause-and-effect conclusion about the vitamin. Because the 200 are volunteers, the result should not be applied far beyond people like them.",
          hint: "Who decided which group each person joined, and how?",
        },
        {
          type: "try",
          prompt: "In a random sample of 2,500 adults, 56% agree with a statement. Use $\\text{ME}\\approx1/\\sqrt{n}$ to find the interval. Is \"a majority agree\" supported?",
          answer: "$\\sqrt{2500}=50$, so $\\text{ME}\\approx1/50=0.02=2\\%$. The interval is $(56-2,\\ 56+2)=(54\\%,\\ 58\\%)$. The low end 54 is above 50, so a majority is supported.",
          hint: "$50\\times50=2500$. Then add and subtract the ME from 56.",
        },
        {
          type: "try",
          prompt: "Students who eat breakfast have higher grades than students who do not. A news story says \"Eating breakfast raises your grades.\" Name a lurking variable and rewrite the claim so it fits the evidence.",
          answer: "A lurking variable could be family support or sleep habits, which could raise both breakfast eating and grades. A fitting claim is \"Eating breakfast is associated with higher grades.\"",
          hint: "What third thing could affect both breakfast and grades?",
        },
        {
          type: "try",
          prompt: "A poll reports 48% support with a margin of error of 4 points. Write the interval and decide whether \"most people oppose\" would be supported.",
          answer: "The interval is $(48-4,\\ 48+4)=(44\\%,\\ 52\\%)$. It includes 50%, so neither \"most support\" nor \"most oppose\" is supported. A tie is plausible. (Careful: \"oppose\" is not the same as \"not support\" if some people had no opinion.)",
          hint: "Compute both ends, then see whether 50 lies between them.",
        },
        {
          type: "try",
          prompt: "A poll of 100 people and a poll of 400 people use the same random method. How do the margins of error compare?",
          answer: "For $n=100$, $\\text{ME}\\approx1/10=10\\%$. For $n=400$, $\\text{ME}\\approx1/20=5\\%$. Four times the sample size gives half the margin of error.",
          hint: "$\\sqrt{100}=10$ and $\\sqrt{400}=20$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and the tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Concluding cause from a strong pattern", "A pattern shows association. Cause needs a randomized experiment, or lurking variables ruled out", "Ask whether researchers assigned the treatment at random. If not, write \"associated with\""],
            ["Saying a big sample makes a study reliable", "Bias comes from how people were chosen or how they answered, and more volunteers is more biased data", "Check the sampling method before the sample size"],
            ["Accepting a headline without checking who was sampled", "The headline may describe a population the sample does not represent", "Match the headline's population to the study's population"],
            ["Calling any two-group study an experiment", "It is an experiment only if researchers assigned the treatments", "Ask who decided which group each person joined"],
            ["Judging a graph by its trend only", "A cut-off axis or missing units can exaggerate a small difference", "Read axis labels and start values first"],
            ["Calling an interval \"a majority\" when it includes 50%", "If 50% is inside, the true percent could be below half", "Claim a majority only when the whole interval is above 50%"],
            ["Saying the interval shows how people are split", "The interval is about the one true percent, not about how individuals differ", "Say \"we are fairly confident the true percent is between ... and ...\""],
          ],
        },
        {
          type: "text",
          text: "On Mr. Gloade's tests and the EOC, expect questions that ask you to classify a study, name a population, sample, statistic or parameter, name a bias, find a lurking variable, and check a claim with a margin of error. Full-sentence answers with a reason earn credit. A bare \"yes\" or \"no\" does not.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Check or example"],
    rows: [
      ["Source", "Ask who collected the data and who published the article", "A company paying for a study of its own product"],
      ["Study design", "Imposes treatment: experiment. Asks: survey. Only records: observational", "Coin flip assigns vitamin: experiment"],
      ["Generalize", "Needs a random, unbiased sample", "Volunteer online form: cannot generalize"],
      ["Cause and effect", "Needs random assignment in an experiment", "Observational: say \"associated with\""],
      ["Lurking variable", "A hidden third variable that affects both", "Hot weather: ice cream and sunburn"],
      ["Bias", "Undercoverage, voluntary response, nonresponse, wording, convenience", "A big sample does not fix it"],
      ["Graph", "Read the labels and the start of each axis before the pattern", "Axis from 8 to 10 exaggerates"],
      ["Statistic and parameter", "Statistic: sample number. Parameter: population number", "$\\hat{p}=540/1000=54\\%$ estimates the parameter"],
      ["Margin of error", "$\\text{ME}\\approx1/\\sqrt{n}$", "$n=1024$: $1/32\\approx3.1\\%$"],
      ["Interval and majority", "$(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})$. Majority only if the low end is above 50%", "$(47\\%,\\ 57\\%)$: no majority"],
    ],
    caption: "The whole page in one table.",
  },
  practice: [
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
};
