import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u8-d2-margin-of-error",
  unitId: "u8",
  title: "Margin of Error (Not All Errors Are Bad)",
  subtitle: "Why two honest samples give two different answers, and how to say how far off an answer could be.",
  bigIdea:
    "A **sample** is a small part of a group that you measure to learn about the whole group. Two random samples from the same group almost never give the same answer, and that wobble is normal, not a mistake. The **margin of error** puts a number on the wobble, and a **confidence interval** uses it to give a range of believable values for the true answer.",
  before: ["f-fractions", "f-exponents-roots", "f-statistics-basics", "u8-d1-data-collection-sampling"],
  videos: [
    {
      youtubeId: "_aQTgv_OOSU",
      title: "Finding The Confidence Interval of a Population Proportion Using The Normal Distribution",
      seconds: 1706,
      why: "How to build a confidence interval for a population proportion, the same kind of interval these notes build for polls. It uses the normal distribution, which goes a little beyond this course. Watch it with **Writing a confidence interval** and **Computing the margin of error**.",
    },
    {
      youtubeId: "nkkxu09K3ZA",
      title: "How To Calculate The Sample Size Given The Confidence Level & Margin of Error",
      seconds: 403,
      why: "A short video on finding how many people to survey for a chosen margin of error. It goes with **Sample size and margin of error**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What margin of error is and why you care",
      blocks: [
        {
          type: "text",
          text: "News reports often say things like \"69% of adults rate the economy as good, with a margin of error of 3.8%.\" Nobody asked every adult. A small group was asked, and the answer from that group is used to guess the answer for everyone. These notes explain what that guess is worth.",
        },
        {
          type: "term",
          term: "Population",
          meaning: "The entire group you want to know about.",
          example: "All adults in the country.",
        },
        {
          type: "term",
          term: "Sample",
          meaning: "The part of the population that you actually measure.",
          example: "The 1,003 adults who were called.",
        },
        {
          type: "term",
          term: "Parameter",
          meaning: "A number that describes the whole population. It is usually unknown, because you cannot measure everyone.",
          example: "The true percent of all adults who rate the economy as good.",
        },
        {
          type: "term",
          term: "Statistic",
          meaning: "A number computed from a sample. You use it to estimate the parameter.",
          example: "69%, the percent of the 1,003 adults who rated the economy as good.",
        },
        {
          type: "term",
          term: "Proportion",
          meaning: "A part of a whole, written as a fraction or decimal. A proportion of $0.69$ is the same as 69%, because a percent means \"out of 100\" and $69\\div100=0.69$.",
        },
        {
          type: "term",
          term: "Sampling variability",
          meaning: "The fact that different random samples from the same population give different statistics. It is normal and expected.",
          example: "Flip a fair coin 20 times and you might get 8 heads. Flip it another 20 times and you might get 12.",
        },
        {
          type: "term",
          term: "Margin of error (ME)",
          meaning: "A number that says how far a sample statistic is likely to land from the true population value, because of random sampling. In this course it covers about 95% of cases. It is natural variability, not a blunder.",
        },
        {
          type: "term",
          term: "Confidence interval",
          meaning: "A range of believable values for the parameter, built from the statistic and the margin of error.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "The unit title says it: **not all errors are bad**. Mr. Gloade calls margin of error the natural variability between a sample statistic and the population parameter. It is expected every time you sample, so it is a measurement of how much to trust the sample, not an admission that someone did something wrong.",
        },
      ],
    },
    {
      id: "investigation",
      title: "The investigation: flip a coin 20 times, over and over",
      blocks: [
        {
          type: "text",
          text: "This is the story of the class task. You use a coin because you already know the true answer, so you can see how far samples land from it.\n\n1. A fair coin lands heads half the time. So the **population proportion** of heads is $0.5$. This is the parameter, and you know it.\n1. Flip the coin 20 times (the class does it on a calculator) and write down the **sample proportion** of heads: the number of heads divided by 20. For example, 9 heads gives $9\\div20=0.45$.\n1. Repeat many times. Each run of 20 flips is one sample.\n1. Pool the results on a **dot plot**: a number line with one dot for each result. The class uses the values $0.25, 0.30, 0.35,\\dots,0.75$.\n1. Draw a vertical line at $0.5$ and look at where the dots land.",
        },
        {
          type: "text",
          text: "A computer ran 30 samples of 20 flips. Here is what came out. The first row is the sample proportion and the second row is how many samples gave it.",
        },
        {
          type: "table",
          headers: ["Proportion of heads", "0.25", "0.30", "0.35", "0.40", "0.45", "0.50", "0.55", "0.60", "0.65", "0.70"],
          rows: [["Number of samples", "1", "1", "4", "5", "4", "5", "5", "2", "2", "1"]],
          caption: "The counts add up to $1+1+4+5+4+5+5+2+2+1=30$ samples.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "stat",
              chart: "dot",
              data: [0.35, 0.55, 0.6, 0.7, 0.55, 0.5, 0.55, 0.5, 0.25, 0.4, 0.5, 0.6, 0.65, 0.45, 0.3, 0.45, 0.35, 0.35, 0.55, 0.65, 0.4, 0.5, 0.5, 0.35, 0.4, 0.4, 0.45, 0.55, 0.4, 0.45],
              xLabel: "Sample proportion of heads (20 flips)",
              caption: "Thirty samples of 20 flips. The dots pile up near 0.5 but spread out on both sides.",
            },
          },
        },
        {
          type: "text",
          text: "**Patterns you should notice:**\n\n- Only 5 of the 30 samples gave exactly $0.50$. Most samples missed the true value.\n- The dots are **centered** near $0.5$. Adding all 30 proportions gives $14.2$, and $14.2\\div30\\approx0.473$. That is close to the true $0.5$.\n- The dots **spread out**. They run from $0.25$ to $0.70$, and 29 of the 30 land between $0.28$ and $0.72$, which is $0.5$ plus or minus $0.22$.\n\nSo one sample of 20 flips tells you the true proportion only to within about $0.2$. That reach, about $0.2$, is the margin of error for samples of size 20.",
        },
        {
          type: "text",
          text: "You can run this yourself below. Change the sample size and watch the spread.",
        },
        {
          type: "visual",
          visual: {
            kind: "margin-of-error-simulator",
            props: { p: 0.5, n: 20 },
            caption: "Each dot is the proportion from one random sample. Try a larger n and see the dots pull in toward 0.5.",
          },
        },
        {
          type: "callout",
          tone: "why",
          text: "A sample is a small slice, and which people or flips land in the slice is left to chance. A few extra heads or tails in the slice moves the proportion. With 20 flips, one extra head moves the proportion by $1\\div20=0.05$, which is a big step. That is why small samples wobble so much.",
        },
      ],
    },
    {
      id: "estimating-me",
      title: "Estimating the margin of error from the spread",
      blocks: [
        {
          type: "text",
          text: "There are two ways to turn the dot plot into a margin of error. Both give nearly the same answer here.",
        },
        {
          type: "term",
          term: "Range method",
          meaning: "Look at how far almost all the dots reach from the true value, and call that reach the margin of error.",
          example: "Almost all dots are within $0.22$ of $0.5$, so ME is about $0.2$.",
        },
        {
          type: "term",
          term: "Mean",
          meaning: "The average of a list of numbers: add them all up, then divide by how many numbers there are.",
          example: "The mean of $2, 4, 9$ is $(2+4+9)\\div3=5$.",
        },
        {
          type: "term",
          term: "Standard deviation",
          meaning: "A number that says how spread out a list of values is. A small standard deviation means the values sit close together. The calculator finds it with 1-Var Stats and shows it as $Sx$.",
        },
        {
          type: "equation",
          name: "Margin of error from simulated results (Mr. Gloade's rule)",
          latex: "\\text{ME}=2\\times SD",
          inWords: "The margin of error is two times the standard deviation of the sample statistics.",
          symbols: [
            { symbol: "\\text{ME}", meaning: "margin of error, in the same units as the statistic (here, a proportion)" },
            { symbol: "2", meaning: "a constant that makes the window cover about 95% of the results" },
            { symbol: "SD", meaning: "the standard deviation of the list of sample statistics (the 30 proportions)" },
            { symbol: "\\times", meaning: "multiplication" },
          ],
          use: "Use it when you have many simulated or repeated sample results, such as the class dot plot. The interval is the center of the results plus or minus ME.",
          example: "The 30 proportions have standard deviation about $0.1096$ (from 1-Var Stats). Then $\\text{ME}=2\\times0.1096=0.2192\\approx0.22$.",
        },
        {
          type: "text",
          text: "**Why two standard deviations?** For a bell-shaped pile of dots, about 95% of the dots land within 2 standard deviations of the center. The 95% is a rule of thumb. So a window of $\\pm\\,2\\,SD$ catches about 95% of the samples. Here that window is $0.473\\pm0.219$, which runs from about $0.254$ to $0.692$. Of the 30 samples, 28 fall inside it (only $0.25$ and $0.70$ fall outside), which is 93%, close to 95%.",
        },
        {
          type: "example",
          title: "Use a dot plot to write an interval",
          problem: "A class makes many samples of 20 flips and finds the sample proportions have mean $0.47$ and standard deviation $0.11$. Find the margin of error and the interval, and say what it means.",
          steps: [
            { text: "Use the rule: the margin of error is 2 times the standard deviation. The 2 makes the window cover about 95% of results.", math: "\\text{ME}=2\\times0.11=0.22" },
            { text: "Subtract ME from the center to get the low end.", math: "0.47-0.22=0.25" },
            { text: "Add ME to the center to get the high end.", math: "0.47+0.22=0.69" },
            { text: "Write the interval as (low, high), and read it. About 95% of samples of 20 flips land between 0.25 and 0.69. A single sample could land anywhere in that range even though the true value is 0.5.", math: "(0.25,\\ 0.69)" },
          ],
          answer: "ME is $0.22$ and the interval is $(0.25,\\ 0.69)$.",
        },
        {
          type: "example",
          title: "Estimate a population mean from a dot plot (the animal-cracker boxes)",
          problem: "A cracker company weighs 28 randomly chosen boxes. The weights make a dot plot with mean $12.4$ ounces. Almost all the dots lie between $11.4$ and $13.4$ ounces. Estimate the margin of error, write an interval for the true mean weight of all boxes, and write one sentence about it. (These numbers are made up for practice.)",
          steps: [
            { text: "Name the parts. The population is all boxes the company makes. The sample is the 28 boxes. The statistic is the sample mean, $12.4$ ounces. The parameter is the true mean weight of all boxes, which is unknown." },
            { text: "Find how far the dots reach from the mean. Take the distance to the farthest end of the main pile of dots.", math: "12.4-11.4=1.0,\\qquad 13.4-12.4=1.0" },
            { text: "Call that reach the margin of error.", math: "\\text{ME}\\approx1.0\\text{ ounce}" },
            { text: "Subtract ME from the mean for the low end, and add it for the high end.", math: "12.4-1.0=11.4,\\qquad 12.4+1.0=13.4" },
            { text: "Write the interval and a sentence about the true value.", math: "(11.4,\\ 13.4)" },
          ],
          answer: "ME is about $1.0$ ounce and the interval is $(11.4,\\ 13.4)$. The true mean weight of all boxes is probably between 11.4 and 13.4 ounces. The interval is about the true mean, not about how heavy each single box is.",
        },
        {
          type: "try",
          prompt: "A box-filling machine is tested with many samples. The sample means have center $14.1$ ounces and standard deviation $0.3$ ounces. Use $\\text{ME}=2\\times SD$ to write the interval. (These numbers are made up for practice.)",
          answer: "$\\text{ME}=2\\times0.3=0.6$. The interval is $(14.1-0.6,\\ 14.1+0.6)=(13.5,\\ 14.7)$ ounces. The true mean weight is probably between 13.5 and 14.7 ounces.",
          hint: "Multiply the standard deviation by 2 first. Then subtract it from and add it to the center.",
        },
      ],
    },
    {
      id: "confidence-interval",
      title: "Writing and reading a confidence interval",
      blocks: [
        {
          type: "text",
          text: "A **confidence interval** is the estimate with the margin of error taken off and put on. The estimate is the statistic from your sample. The interval answers one question: where is the true value, the parameter, probably found?",
        },
        {
          type: "equation",
          name: "Confidence interval for a proportion",
          latex: "(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})",
          inWords: "The interval runs from the sample proportion minus the margin of error up to the sample proportion plus the margin of error.",
          symbols: [
            { symbol: "\\hat{p}", meaning: "\"p-hat\", the sample proportion (the estimate). The little hat marks it as coming from a sample." },
            { symbol: "\\text{ME}", meaning: "the margin of error, written in the same form as $\\hat{p}$ (both as percents or both as decimals)" },
            { symbol: "(\\ ,\\ )", meaning: "the interval notation: low end, comma, high end" },
            { symbol: "-,\\ +", meaning: "subtract to get the low end, add to get the high end" },
          ],
          use: "Use it whenever you have a statistic and a margin of error and want a range of believable values for the population proportion. It needs a random sample (see Conditions below).",
          example: "A poll finds $\\hat{p}=69\\%$ with $\\text{ME}=3.8\\%$. Low end: $69-3.8=65.2$. High end: $69+3.8=72.8$. The interval is $(65.2\\%,\\ 72.8\\%)$.",
          formulaId: "u8.confidence-interval-proportion",
        },
        {
          type: "text",
          text: "A shorter way to write the same thing is $\\hat{p}\\pm\\text{ME}$. The sign $\\pm$ is read \"plus or minus\" and means do both: one calculation gives the low end and one gives the high end.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "**Say what the interval is about.** The poll's 69% already tells you how many people in the sample said \"good.\" The interval $(65.2\\%,\\ 72.8\\%)$ is **not** \"65.2% to 72.8% of people agree.\" It says the **one true percent** of all adults is probably between 65.2% and 72.8%. The interval is about the parameter, not about how people are split.",
        },
        {
          type: "table",
          headers: ["Question", "Poll of 1,003 adults, 69% good, ME 3.8%"],
          rows: [
            ["Population", "All adults"],
            ["Sample", "The 1,003 adults who were asked"],
            ["Statistic", "69% (from the sample)"],
            ["Parameter", "The true percent of all adults who rate the economy as good (unknown)"],
            ["Interval", "$(69-3.8,\\ 69+3.8)=(65.2\\%,\\ 72.8\\%)$"],
            ["Sentence", "The true percent of all adults who rate the economy as good is probably between 65.2% and 72.8%."],
          ],
          caption: "This is the template for the class poll problem: name the population and sample, say which number is the statistic and which is the parameter, build the interval, then write one sentence about the true value.",
        },
        {
          type: "example",
          title: "Write and interpret an interval",
          problem: "A poll of 850 randomly chosen voters finds that 58% support a library bond. The margin of error is 3.4%. Write the confidence interval. Does a majority (more than 50%) probably support the bond?",
          steps: [
            { text: "Name the parts. The population is all voters. The sample is the 850 voters polled. The statistic is 58%. The parameter is the true percent of all voters who support the bond." },
            { text: "Subtract the margin of error from the statistic to get the low end.", math: "58-3.4=54.6" },
            { text: "Add the margin of error to get the high end.", math: "58+3.4=61.4" },
            { text: "Write the interval.", math: "(54.6\\%,\\ 61.4\\%)" },
            { text: "Compare with 50%. Every value in the interval is above 50, so the true percent is probably above 50% too. A majority probably supports the bond." },
          ],
          answer: "$(54.6\\%,\\ 61.4\\%)$. The true percent of all voters who support the bond is probably between 54.6% and 61.4%, so a majority probably supports it.",
        },
        {
          type: "try",
          prompt: "A random poll reports that 42% prefer Brand A, with a margin of error of 3%. Write the interval and say what it is about.",
          answer: "$(42-3,\\ 42+3)=(39\\%,\\ 45\\%)$. It is about the true percent of all customers who prefer Brand A, which is probably between 39% and 45%.",
          hint: "Subtract 3 from 42 for the low end, add 3 for the high end. Then say \"the true percent of all ...\".",
        },
      ],
    },
    {
      id: "computing-me",
      title: "Computing the margin of error",
      blocks: [
        {
          type: "text",
          text: "In the coin investigation you found the margin of error by repeating the sampling many times. A real pollster takes only one sample, so there are formulas that predict the margin of error from numbers you already have. They apply to **proportions** (percents of a group) from a random sample.",
        },
        {
          type: "visual",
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
              caption: "Picture first: bigger samples give smaller margins of error, but each gain costs more people than the last.",
            },
          },
        },
      ],
      subsections: [
        {
          id: "sample-proportion",
          title: "Step 1: the sample proportion",
          blocks: [
            {
              type: "text",
              text: "A **square root** of a number is the number that multiplies by itself to give it. For example $\\sqrt{25}=5$ because $5\\times5=25$. You need it below.",
            },
            {
              type: "equation",
              name: "Sample proportion",
              latex: "\\hat{p}=\\frac{x}{n}",
              inWords: "The sample proportion is the number of people in the sample with the trait, divided by the sample size.",
              symbols: [
                { symbol: "\\hat{p}", meaning: "the sample proportion, a decimal between 0 and 1. Multiply by 100 for a percent." },
                { symbol: "x", meaning: "the count of individuals in the sample who have the trait you are counting (called \"successes\")" },
                { symbol: "n", meaning: "the sample size: how many individuals were actually measured" },
                { symbol: "\\frac{x}{n}", meaning: "x divided by n" },
              ],
              use: "Use it to turn a raw count into the statistic. Divide by the sample size $n$, never by the population size.",
              example: "In a random sample of $n=80$ students, $x=28$ prefer an 8:30 start. Then $\\hat{p}=28\\div80=0.35$, which is 35%.",
              formulaId: "u8.sample-proportion",
            },
          ],
        },
        {
          id: "quick-me",
          title: "Step 2: the quick estimate",
          blocks: [
            {
              type: "equation",
              name: "Quick margin of error",
              latex: "\\text{ME}\\approx\\frac{1}{\\sqrt{n}}",
              inWords: "The margin of error is about 1 divided by the square root of the sample size.",
              symbols: [
                { symbol: "\\text{ME}", meaning: "the margin of error as a decimal, at about 95% confidence. Multiply by 100 for a percent." },
                { symbol: "\\approx", meaning: "\"is approximately equal to\"" },
                { symbol: "n", meaning: "the sample size" },
                { symbol: "\\sqrt{n}", meaning: "the square root of $n$" },
                { symbol: "\\frac{1}{\\sqrt{n}}", meaning: "1 divided by the square root of $n$" },
              ],
              use: "Use it when you know only the sample size, or want a fast estimate. It is the largest ME you would get, so it can be too big when $\\hat{p}$ is far from 0.5. Needs a random sample with at least 10 successes and 10 failures.",
              example: "A random poll surveys $n=400$ people. $\\sqrt{400}=20$, so $\\text{ME}\\approx1\\div20=0.05$, which is 5%.",
              formulaId: "u8.margin-of-error-quick",
            },
          ],
        },
        {
          id: "full-me",
          title: "Step 3: the formula that uses the sample result",
          blocks: [
            {
              type: "text",
              text: "The quick estimate pretends $\\hat{p}=0.5$, the most mixed-up case. When the sample result is lopsided, such as 90% yes, there is less wobble, and the formula below gives a smaller, sharper answer.",
            },
            {
              type: "equation",
              name: "Margin of error for a proportion",
              latex: "\\text{ME}=2\\sqrt{\\frac{\\hat{p}\\,(1-\\hat{p})}{n}}",
              inWords: "Multiply the sample proportion by one minus the sample proportion, divide by the sample size, take the square root, then multiply by 2.",
              symbols: [
                { symbol: "\\text{ME}", meaning: "the margin of error, as a decimal" },
                { symbol: "2", meaning: "the multiplier for about 95% confidence (two standard deviations)" },
                { symbol: "\\hat{p}", meaning: "the sample proportion, as a **decimal** (0.624, not 62.4)" },
                { symbol: "1-\\hat{p}", meaning: "the proportion of the sample **without** the trait (the failures)" },
                { symbol: "n", meaning: "the sample size" },
                { symbol: "\\sqrt{\\ }", meaning: "the square root, applied to the whole fraction under it" },
              ],
              use: "Use it for a random sample once you know $\\hat{p}$. Conditions: at least 10 successes ($n\\hat{p}\\ge10$) and at least 10 failures ($n(1-\\hat{p})\\ge10$).",
              example: "With $\\hat{p}=0.5$ and $n=400$: $0.5\\times0.5=0.25$, $0.25\\div400=0.000625$, $\\sqrt{0.000625}=0.025$, and $2\\times0.025=0.05$. This matches the quick estimate of 5%.",
              formulaId: "u8.margin-of-error-formula",
            },
            {
              type: "callout",
              tone: "why",
              text: "The coin investigation used the same idea. Samples of $n=20$ flips have a standard deviation of $\\sqrt{0.5\\times0.5\\div20}=\\sqrt{0.0125}\\approx0.1118$, close to the $0.1096$ found from the 30 samples. Two of those standard deviations is $2\\times0.1118\\approx0.224$, close to the $0.22$ read from the dot plot. The formula is the same \"2 standard deviations\" rule with the standard deviation predicted instead of measured. Also, $\\hat{p}(1-\\hat{p})$ is largest at $\\hat{p}=0.5$, where it equals $0.25$. Replacing it by $0.25$ gives $2\\sqrt{0.25/n}=2\\times0.5/\\sqrt{n}=1/\\sqrt{n}$, which is the quick estimate.",
            },
            {
              type: "table",
              headers: ["Feature", "Quick estimate", "Formula with $\\hat{p}$"],
              rows: [
                ["Rule", "$\\text{ME}\\approx1/\\sqrt{n}$", "$\\text{ME}=2\\sqrt{\\hat{p}(1-\\hat{p})/n}$"],
                ["You need", "Only $n$", "$\\hat{p}$ and $n$"],
                ["Poll of $n=1003$, $\\hat{p}=0.69$", "$1/\\sqrt{1003}\\approx0.0316$, about 3.2%", "$2\\sqrt{0.69(0.31)/1003}\\approx0.0292$, about 2.9%"],
                ["Size of the answer", "The largest ME for that $n$", "Smaller when $\\hat{p}$ is far from 0.5"],
              ],
              caption: "Both land in the same neighborhood. The published 3.8% in the class poll is a bit larger than either, so use the 3.8% as given for that problem. Real polls adjust for how they weight and design the sample.",
            },
          ],
        },
        {
          id: "conditions",
          title: "Conditions that must hold",
          blocks: [
            {
              type: "text",
              text: "A margin of error only means something when these are true:\n\n- The sample is **random**, or at least behaves like one. Every member of the population had a fair chance of being picked.\n- The sample is **large enough**: at least 10 successes and at least 10 failures, so $n\\hat{p}\\ge10$ and $n(1-\\hat{p})\\ge10$.\n- The sample is a small part of the population (about one tenth or less).\n\nThe margin of error describes **random sampling variation only**. It says nothing about bias, which is a built-in lean in how the sample was chosen or the questions were asked.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "**A small margin of error does not mean the poll is correct.** A voluntary online poll with 5,000 responses can have a tiny margin of error and still be far from the truth, because the people who choose to answer are not a random sample. Small ME means **precise**. It does not mean **accurate**. Always check how the sample was chosen first.",
            },
          ],
        },
      ],
    },
    {
      id: "sample-size",
      title: "Sample size and margin of error",
      blocks: [
        {
          type: "text",
          text: "Look back at the table of quick margins of error. When $n$ goes from 100 to 400 (four times as many people), the margin of error goes from 10% to 5%, which is half. The sample size sits under a **square root**, and that is why four times the people only halves the wobble.\n\n- **Bigger sample:** smaller margin of error, a narrower interval, a more precise estimate.\n- **Four times the sample:** half the margin of error. For example, 625 people give 4%, and 2,500 people give 2%.\n- **Diminishing returns:** each halving costs four times as many people as the last.",
        },
        {
          type: "text",
          text: "To plan a poll you work backward: choose the margin of error you want and find how many people you need. Start from the quick estimate $\\text{ME}=1/\\sqrt{n}$ and solve for $n$. Multiply both sides by $\\sqrt{n}$ to get $\\text{ME}\\cdot\\sqrt{n}=1$. Divide both sides by ME to get $\\sqrt{n}=1/\\text{ME}$. Squaring both sides undoes the square root and gives $n=1/\\text{ME}^2$. Because you want the margin of error to be **at most** your target, the sample must be **at least** this big.",
        },
        {
          type: "equation",
          name: "Sample size for a target margin of error",
          latex: "n\\ge\\frac{1}{\\text{ME}^{2}},\\qquad n\\ge\\frac{4\\,\\hat{p}(1-\\hat{p})}{\\text{ME}^{2}}",
          inWords: "The sample size must be at least 1 divided by the target margin of error squared. If you have a guess for the proportion, it must be at least 4 times that guess times one minus the guess, divided by the target margin of error squared.",
          symbols: [
            { symbol: "n", meaning: "the smallest sample size that works. Round **up** to a whole person." },
            { symbol: "\\ge", meaning: "\"is greater than or equal to\"" },
            { symbol: "\\text{ME}", meaning: "the target margin of error, as a **decimal** (3% is $0.03$)" },
            { symbol: "\\text{ME}^{2}", meaning: "the target margin of error multiplied by itself" },
            { symbol: "\\hat{p}", meaning: "a prior guess for the proportion, as a decimal. Use the first form if you have no guess." },
            { symbol: "4", meaning: "the 2 from the margin of error formula, squared: $2^2=4$" },
          ],
          use: "Use it to plan a poll. The first form is the safe worst case. The second form comes from setting $2\\sqrt{\\hat{p}(1-\\hat{p})/n}\\le\\text{ME}$, squaring both sides to get $4\\hat{p}(1-\\hat{p})/n\\le\\text{ME}^2$, then solving for $n$.",
          example: "For a margin of error of 3%: $n\\ge1\\div0.03^2=1\\div0.0009\\approx1111.1$. Round up to $1112$ people. With $1111$ people the ME would be $1/\\sqrt{1111}\\approx0.030002$, just over 3%.",
          formulaId: "u8.sample-size-for-margin",
        },
        {
          type: "callout",
          tone: "warning",
          text: "**Round up, never down, and use a decimal for ME.** If the answer is $1111.1$, a sample of 1,111 is just short, so you need 1,112. Also write ME as $0.03$, not $3$. Using 3 gives $1\\div3^2\\approx0.11$, which is nonsense.",
        },
        {
          type: "table",
          headers: ["Target ME", "People needed ($n\\ge1/\\text{ME}^2$)", "Compared with the row above"],
          rows: [
            ["4% ($0.04$)", "$1\\div0.0016=625$", "-"],
            ["2% ($0.02$)", "$1\\div0.0004=2500$", "4 times as many, half the ME"],
            ["1% ($0.01$)", "$1\\div0.0001=10000$", "4 times as many, half the ME"],
          ],
        },
        {
          type: "try",
          prompt: "A pollster wants a margin of error of at most 5% and has no guess for the proportion. How many people should she survey?",
          answer: "$n\\ge1\\div0.05^2=1\\div0.0025=400$. She needs at least 400 people.",
          hint: "Write 5% as 0.05, square it, then divide 1 by that.",
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Quick estimate and a claim",
          problem: "A random survey of 625 students finds that 47% plan to attend the dance. Use $\\text{ME}\\approx1/\\sqrt{n}$ to build an interval. Can the committee say fewer than half of all students plan to attend?",
          steps: [
            { text: "Find the square root of the sample size, because the quick estimate needs it.", math: "\\sqrt{625}=25" },
            { text: "Divide 1 by that to get the margin of error as a decimal, then change it to a percent by multiplying by 100.", math: "\\text{ME}\\approx\\frac{1}{25}=0.04=4\\%" },
            { text: "Subtract and add ME to the statistic 47%.", math: "47-4=43,\\qquad 47+4=51" },
            { text: "Write the interval.", math: "(43\\%,\\ 51\\%)" },
            { text: "Test the claim \"fewer than half.\" The interval includes values above 50 (up to 51%), so the true percent could be below or above half. The data do not support the claim." },
          ],
          answer: "ME is about 4%, the interval is $(43\\%,\\ 51\\%)$, and no: the data do not support claiming fewer than half.",
        },
        {
          type: "example",
          title: "Margin of error with the formula",
          problem: "In a random sample of 500 residents, 312 support a recycling plan. Check the conditions, then find $\\hat{p}$, the margin of error $2\\sqrt{\\hat{p}(1-\\hat{p})/n}$, and the interval.",
          steps: [
            { text: "Check the conditions. The sample is random. The failures are the people who do not support the plan: $500-312=188$. Both counts are at least 10, so the formula applies.", math: "312\\ge10,\\qquad 188\\ge10" },
            { text: "Find the sample proportion by dividing the count by the sample size.", math: "\\hat{p}=\\frac{312}{500}=0.624" },
            { text: "Find $1-\\hat{p}$, the proportion of failures.", math: "1-0.624=0.376" },
            { text: "Multiply $\\hat{p}$ by $1-\\hat{p}$, then divide by $n$. This is the part under the square root.", math: "0.624\\times0.376=0.234624,\\qquad \\frac{0.234624}{500}=0.000469248" },
            { text: "Take the square root, then multiply by 2.", math: "\\sqrt{0.000469248}\\approx0.02166,\\qquad \\text{ME}=2\\times0.02166\\approx0.0433" },
            { text: "Build the interval by subtracting and adding ME to $\\hat{p}$.", math: "0.624-0.0433=0.5807,\\qquad 0.624+0.0433=0.6673" },
            { text: "Change to percents by multiplying by 100 and round to one decimal place.", math: "(58.1\\%,\\ 66.7\\%)" },
          ],
          answer: "$\\hat{p}=62.4\\%$, $\\text{ME}\\approx4.3\\%$, interval $(58.1\\%,\\ 66.7\\%)$. A majority probably supports the plan, since the whole interval is above 50%.",
        },
        {
          type: "example",
          title: "Planning a poll",
          problem: "A pollster wants a margin of error of at most 2%. (a) How many people should she survey with no prior guess? (b) She believes about 30% have the trait. How many are needed then? (c) How does 2% compare with a 4% poll?",
          steps: [
            { text: "Change the target to a decimal: 2% is $0.02$. Then square it.", math: "0.02^2=0.0004" },
            { text: "(a) With no guess, use the worst-case form $n\\ge1/\\text{ME}^2$.", math: "n\\ge\\frac{1}{0.0004}=2500" },
            { text: "(b) With $\\hat{p}=0.3$, use the second form. First find $\\hat{p}(1-\\hat{p})$.", math: "0.3\\times0.7=0.21,\\qquad 4\\times0.21=0.84" },
            { text: "Divide by $\\text{ME}^2$.", math: "n\\ge\\frac{0.84}{0.0004}=2100" },
            { text: "(c) A 4% poll needs $1/0.04^2=1/0.0016=625$ people. Compare it with 2500.", math: "\\frac{2500}{625}=4" },
            { text: "Both answers came out as whole numbers. If one had not, you would round up to the next whole person." },
          ],
          answer: "(a) 2500 people. (b) 2100 people. (c) Halving the margin of error from 4% to 2% takes 4 times as many people (625 to 2500).",
        },
        {
          type: "try",
          prompt: "A random poll of 900 people has 360 \"yes\" answers. Find $\\hat{p}$, the quick ME, and the interval for the true percent of yes answers.",
          answer: "$\\hat{p}=360\\div900=0.40=40\\%$. $\\sqrt{900}=30$, so $\\text{ME}\\approx1/30\\approx0.0333$, about 3.3%. The interval is $(40-3.3,\\ 40+3.3)=(36.7\\%,\\ 43.3\\%)$.",
          hint: "Divide 360 by 900 first. Then find the square root of 900.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["\"A margin of error of 3.8% means the poll made a mistake.\"", "Margin of error is natural variability from sampling. It is expected every time.", "Think \"window of believable values,\" not blunder."],
            ["Reading 69% $\\pm$ 3.8% as \"65.2% to 72.8% of people agree.\"", "In the sample, 69% agreed. The interval is about the one true population percent.", "Say \"the true percent is probably between 65.2% and 72.8%.\""],
            ["Thinking a bigger sample makes ME bigger.", "ME is about $1/\\sqrt{n}$, which gets smaller as $n$ grows.", "Four times the people halves ME."],
            ["Believing a small ME proves the poll is accurate.", "ME covers random variation only. It cannot detect bias.", "Check how the sample was chosen before trusting any interval."],
            ["Using the formulas with very few successes or failures.", "The formulas need a large enough sample to work.", "Check $n\\hat{p}\\ge10$ and $n(1-\\hat{p})\\ge10$."],
            ["Putting $\\hat{p}$ in as a percent, or leaving out the square root.", "The formula needs a decimal, and the whole fraction sits under one root.", "Use 0.624, not 62.4. Do the root, then multiply by 2."],
          ],
        },
        {
          type: "text",
          text: "Overlapping intervals are another trap. If the intervals for two groups overlap, the data do not clearly show a difference between the groups. If they do not overlap, that is strong evidence of a real difference.",
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            "**Dot plot of sample results:** estimate the margin of error from how far the dots reach, or compute $2\\times SD$ with the calculator's 1-Var Stats, then write the interval as (mean $-$ ME, mean $+$ ME).",
            "**Poll problems:** name the population, sample, statistic and parameter. Build the interval as $(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})$. Finish with a sentence about the **true** value, using words like \"probably\" or \"likely.\"",
            "**Claims:** a claim such as \"a majority\" is supported only if the whole interval is above 50%. If the interval includes 50%, say the data do not settle it.",
            "**Sample size effects:** a bigger sample gives a smaller ME, and four times the sample halves ME.",
            "**Conditions:** a random sample, and at least 10 successes and 10 failures. A tiny ME never fixes a biased sample.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade writes the interval as an estimate plus or minus the margin of error in the form (lower, upper). Do the subtraction and the addition on two separate lines so that neither one is skipped.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Sampling variability", "Random samples from the same population give different statistics. This is normal.", "20 coin flips can give 8 heads or 12 heads."],
      ["Margin of error (ME)", "How far a sample statistic is likely to land from the true value, about 95% of the time. Not a mistake.", "69% $\\pm$ 3.8%"],
      ["ME from simulated results", "$\\text{ME}=2\\times SD$ of the sample statistics", "$2\\times0.11=0.22$"],
      ["Confidence interval", "$(\\hat{p}-\\text{ME},\\ \\hat{p}+\\text{ME})$, a statement about the true population value", "$(65.2\\%,\\ 72.8\\%)$"],
      ["Sample proportion", "$\\hat{p}=x/n$, as a decimal", "$312/500=0.624$"],
      ["Quick ME", "$\\text{ME}\\approx1/\\sqrt{n}$, the largest ME for that $n$", "$n=625$ gives 4%"],
      ["ME formula", "$\\text{ME}=2\\sqrt{\\hat{p}(1-\\hat{p})/n}$", "$\\hat{p}=0.624$, $n=500$ gives about 4.3%"],
      ["Sample size", "$n\\ge1/\\text{ME}^2$ or $n\\ge4\\hat{p}(1-\\hat{p})/\\text{ME}^2$. Round up.", "ME 2% needs 2500 people"],
      ["Effect of size", "Four times the sample halves ME", "625 people give 4%, 2500 give 2%"],
      ["Conditions", "Random sample, at least 10 successes and 10 failures. ME ignores bias.", "A biased poll can have a tiny ME and still be wrong."],
    ],
  },
  practice: [
    "u8.margin-of-error.estimate",
    "u8.margin-of-error.formula",
    "u8.margin-of-error.sample-size",
    "u8.margin-of-error.effect",
    "u8.confidence-interval.build",
    "u8.confidence-interval.interpret",
    "u8.confidence-interval.conditions",
  ],
};
