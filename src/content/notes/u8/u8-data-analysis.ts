import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u8-data-analysis",
  unitId: "u8",
  title: "Data Analysis",
  subtitle: "How to describe a list of numbers with one center, one spread, and an honest check for outliers.",
  bigIdea:
    "**Data analysis** means boiling a long list of numbers down to a few that tell the story. One number gives the **center** (what is typical) and one gives the **spread** (how much the values differ). Which pair you pick depends on whether an **outlier** (a value far from the rest) is dragging the numbers around. For bell-shaped data, the standard deviation also tells you where about 68% and 95% of the values fall.",
  before: ["f-numbers", "f-order-of-operations", "f-statistics-basics"],
  videos: [
    {
      youtubeId: "A1mQ9kD-i9I",
      title: "Mean, Median, Mode, and Range - How To Find It!",
      seconds: 698,
      why: "The best place to start. It shows how to find the mean, median, mode and range of a list. It goes with **Center: where the data sit** and the range part of **Spread: how much the values differ**.",
    },
    {
      youtubeId: "IaTFpp-uzp0",
      title: "How To Calculate The Standard Deviation",
      seconds: 434,
      why: "A short video on calculating the standard deviation step by step. It goes with **Standard deviation: the typical distance from the mean**.",
    },
    {
      youtubeId: "STSP8gTSdT8",
      title: "How To Find The Interquartile Range & any Outliers - Descriptive Statistics",
      seconds: 753,
      why: "A video on finding the interquartile range and spotting outliers. It goes with **Spread: how much the values differ** and **Finding outliers with the fences**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What data analysis is and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose 10 students time themselves solving a puzzle. You cannot hand someone ten numbers and expect them to see the story. You want a short summary: how long a typical student took, and how much the times differed. That is what you learn here.",
        },
        {
          type: "term",
          term: "Data",
          meaning: "Facts or measurements that were collected. A single piece is a **data value**.",
          example: "The ten puzzle times are the data. One data value is 7 minutes.",
        },
        {
          type: "term",
          term: "Data set",
          meaning: "All the data values you collected, taken together as one list.",
        },
        {
          type: "term",
          term: "Sample and population",
          meaning: "A **population** is the whole group you want to know about. A **sample** is the smaller part of that group that you actually measure.",
          example: "Population: every student in a school. Sample: the 10 students who timed the puzzle.",
        },
        {
          type: "term",
          term: "Quantitative data",
          meaning: "Data that are **numbers you can do arithmetic on**, such as heights, times or prices. You can add them and find an average.",
          example: "Time to finish a puzzle: 4, 5, 9 minutes.",
        },
        {
          type: "term",
          term: "Categorical data",
          meaning: "Data that are **labels that sort things into groups**, such as favorite color or type of pet. You can count how many are in each group, but an average of the labels makes no sense.",
          example: "Favorite color: red, blue, blue, green.",
        },
        {
          type: "text",
          text: "Always say which type you have. The tools in these notes (mean, median, spread) work on **quantitative** data. Mr. Gloade's questions often ask you to name the data type, so say it in one word.",
        },
        {
          type: "term",
          term: "Dot plot",
          meaning: "A graph where each data value is one dot above a number line. Values that repeat stack up. A dot far from the others stands out.",
        },
        {
          type: "term",
          term: "Measure of center",
          meaning: "One number that stands for where the data sit, the \"typical\" value. The mean and the median are measures of center.",
        },
        {
          type: "term",
          term: "Measure of spread",
          meaning: "One number that says how much the data values differ from each other. The range, IQR and standard deviation are measures of spread.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "A good summary always has **two** parts: a center and a spread. Two data sets can have the same center and still be very different if their spreads differ.",
        },
      ],
    },
    {
      id: "center",
      title: "Center: where the data sit",
      blocks: [
        {
          type: "text",
          text: "There are two main measures of center. They answer the same question in different ways, and each can fail in a different situation.",
        },
      ],
      subsections: [
        {
          id: "mean",
          title: "The mean",
          blocks: [
            {
              type: "term",
              term: "Mean",
              meaning: "The ordinary average. Add up all the data values, then divide by how many values there are. It is written $\\bar{x}$ and read \"x bar\".",
              example: "The mean of 2, 4, 9 is $(2+4+9)\\div3=15\\div3=5$.",
            },
            {
              type: "equation",
              name: "Mean and range",
              latex: "\\bar{x}=\\frac{\\sum x}{n},\\qquad \\text{range}=\\max-\\min",
              inWords: "The mean equals the sum of all the data values divided by how many values there are. The range equals the largest value minus the smallest value.",
              symbols: [
                { symbol: "\\bar{x}", meaning: "the mean. The bar over the $x$ means \"average of the $x$ values\"." },
                { symbol: "\\sum", meaning: "the Greek capital sigma. It means \"add up\"." },
                { symbol: "x", meaning: "one data value. $x$ stands for any value in the list." },
                { symbol: "\\sum x", meaning: "the sum of all the data values." },
                { symbol: "n", meaning: "how many data values there are (the count)." },
                { symbol: "\\max,\\ \\min", meaning: "the largest value and the smallest value in the data set." },
                { symbol: "\\text{range}", meaning: "how far the data stretch from smallest to largest." },
              ],
              use: "Use the mean as the center when the data have **no outliers**. Divide by the count of **all** data values, repeated values included. Both the mean and the range are pulled by outliers.",
              example: "Data 12, 14, 15, 17, 18, 20. The sum is $12+14+15+17+18+20=96$ and $n=6$, so $\\bar{x}=96\\div6=16$. The range is $20-12=8$.",
              formulaId: "u8.mean-range",
            },
            {
              type: "term",
              term: "Mode",
              meaning: "The value that appears **most often**. A data set can have one mode, several, or none.",
              example: "In 2, 3, 3, 3, 7 the mode is 3, because it appears three times.",
            },
            {
              type: "text",
              text: "- The mean **uses every value**, so every value pulls on it.\n- If one value is very large, it drags the mean toward itself.\n- The mean does not have to be one of the data values.",
            },
          ],
        },
        {
          id: "median",
          title: "The median",
          blocks: [
            {
              type: "term",
              term: "Median",
              meaning: "The **middle value** after you put the data in order from smallest to largest. Half of the values are at or below it and half are at or above it.",
            },
            {
              type: "text",
              text: "How to find it:\n\n1. **Order** the values from smallest to largest.\n2. If $n$ is **odd**, the median is the one value in the exact middle.\n3. If $n$ is **even**, there are two middle values. The median is their mean (add them, divide by 2).",
            },
            {
              type: "equation",
              name: "Position of the median",
              latex: "\\text{position}=\\frac{n+1}{2}",
              inWords: "The median sits at the position equal to the count plus one, divided by two, in the ordered list.",
              symbols: [
                { symbol: "n", meaning: "how many data values there are." },
                { symbol: "n+1", meaning: "the count plus one. Adding 1 makes the middle land on a whole position when $n$ is odd." },
                { symbol: "\\text{position}", meaning: "which spot in the ordered list holds the median, counting 1, 2, 3, and so on from the smallest value." },
              ],
              use: "Use it after the data are in order. If the answer ends in $.5$, the median is the mean of the two values on either side of it.",
              example: "$n=9$: position $=(9+1)/2=5$, so the 5th value. $n=6$: position $=(6+1)/2=3.5$, so the mean of the 3rd and 4th values.",
            },
            {
              type: "text",
              text: "- The median only cares about the **middle**, so extreme values barely move it.\n- It is a good center when there are **outliers** or when the data are lopsided.",
            },
          ],
        },
        {
          id: "mean-vs-median-picture",
          title: "Picture first: one extreme value moves the mean, not the median",
          blocks: [
            {
              type: "text",
              text: "Here are ten puzzle times in minutes: 4, 5, 5, 6, 6, 7, 7, 8, 9, 25. Nine times sit between 4 and 9. One time, 25, is far away. Each dot stands for one student.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "stat",
                  chart: "dot",
                  data: [4, 5, 5, 6, 6, 7, 7, 8, 9, 25],
                  xLabel: "Time to finish the puzzle (min)",
                  caption: "Mean 8.2 min, median 6.5 min. The lone dot at 25 drags the mean above almost every other value.",
                },
                caption: "One far-away dot pulls the mean up, but the median stays in the middle of the crowd.",
              },
            },
            {
              type: "table",
              headers: ["Version of the data", "Mean", "Median"],
              rows: [
                ["With 25 (10 values)", "$82\\div10=8.2$", "$(6+7)\\div2=6.5$"],
                ["Without 25 (9 values)", "$57\\div9\\approx6.33$", "The 5th value, $6$"],
              ],
              caption: "Removing the one extreme value changes the mean by about 1.87 minutes and the median by only 0.5 minute.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does the mean move so much? The mean adds **every** value, so a value of 25 adds 25 to the total. The median only asks which value is in the middle spot, and a bigger top value does not change which value that is. That is why the median is called **resistant** (hard to push around) to outliers.",
            },
          ],
        },
      ],
    },
    {
      id: "spread",
      title: "Spread: how much the values differ",
      blocks: [
        {
          type: "text",
          text: "Two classes can both have a mean test score of 80. In one class everyone scored between 78 and 82. In the other, scores run from 40 to 100. The center is the same, but the classes are very different. A **measure of spread** captures that difference.",
        },
      ],
      subsections: [
        {
          id: "range-and-iqr",
          title: "Range, quartiles and the IQR",
          blocks: [
            {
              type: "text",
              text: "The **range** (largest minus smallest, defined above) is easy but only looks at the two most extreme values. One outlier can make it huge. A better measure uses the **middle half** of the data.",
            },
            {
              type: "term",
              term: "Quartiles",
              meaning: "Three values that cut the ordered data into four equal-size parts. **$Q_1$** (first quartile) is the median of the lower half. **$Q_2$** is the median of the whole set. **$Q_3$** (third quartile) is the median of the upper half.",
            },
            {
              type: "text",
              text: "How to find $Q_1$ and $Q_3$ (this matches the TI-84):\n\n1. Order the data and find the median.\n2. Split the data into a **lower half** and an **upper half** at the median.\n3. If $n$ is odd, **leave the median out** of both halves. If $n$ is even, the halves are the first half and the second half.\n4. $Q_1$ is the median of the lower half. $Q_3$ is the median of the upper half.",
            },
            {
              type: "term",
              term: "Interquartile range (IQR)",
              meaning: "The distance from $Q_1$ to $Q_3$. It is the spread of the **middle 50%** of the data, so the extreme values at either end cannot change it much.",
            },
            {
              type: "equation",
              name: "Interquartile range",
              latex: "\\text{IQR}=Q_3-Q_1",
              inWords: "The interquartile range equals the third quartile minus the first quartile.",
              symbols: [
                { symbol: "\\text{IQR}", meaning: "interquartile range, the width of the middle half of the data." },
                { symbol: "Q_1", meaning: "the first quartile. The small 1 is a label, not a power. A quarter of the data lie below it." },
                { symbol: "Q_3", meaning: "the third quartile. The small 3 is a label. Three quarters of the data lie below it." },
              ],
              use: "Use the IQR as the spread when the **median** is your center. Subtract in this order: $Q_3-Q_1$, so the answer is positive.",
              example: "Data 3, 5, 6, 8, 9, 11. The halves are (3, 5, 6) and (8, 9, 11). $Q_1=5$ and $Q_3=9$, so $\\text{IQR}=9-5=4$.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "stat",
                  chart: "box",
                  data: [3, 5, 6, 7, 8, 8, 9, 10, 12, 13, 15, 16],
                  xLabel: "Score",
                  caption: "A box plot. The box runs from Q1 to Q3, so its width is the IQR. The line inside is the median.",
                },
                caption: "A box plot draws the five-number summary: minimum, Q1, median, Q3, maximum. The box is the middle half of the data.",
              },
            },
          ],
        },
        {
          id: "std-dev",
          title: "Standard deviation: the typical distance from the mean",
          blocks: [
            {
              type: "term",
              term: "Standard deviation",
              meaning: "A **typical distance** between the data values and the mean. A small standard deviation means the values cluster close to the mean. A large one means they are spread far from it. For a sample it is written $s$ (the TI-84 calls it $S_x$).",
            },
            {
              type: "text",
              text: "You will use the calculator for this, but the steps show what the number means:\n\n1. Find the mean $\\bar{x}$.\n2. For each value, find its **deviation**: the value minus the mean. Some are negative.\n3. **Square** each deviation. Squaring removes the signs, so negatives do not cancel positives.\n4. Add the squares.\n5. Divide by $n-1$.\n6. Take the **square root**. This undoes the squaring, so the answer is back in the original units (minutes, inches).",
            },
            {
              type: "equation",
              name: "Sample standard deviation",
              latex: "s=\\sqrt{\\frac{\\sum (x-\\bar{x})^2}{n-1}}",
              inWords: "The standard deviation equals the square root of: the sum of the squared distances of each value from the mean, divided by the count minus one.",
              symbols: [
                { symbol: "s", meaning: "the sample standard deviation, in the same units as the data. The calculator shows it as $S_x$." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "square root: the positive number that multiplies by itself to give what is under the sign. $\\sqrt{9}=3$ because $3\\times3=9$." },
                { symbol: "\\sum", meaning: "add up, over all the data values." },
                { symbol: "x", meaning: "one data value." },
                { symbol: "\\bar{x}", meaning: "the mean of the data." },
                { symbol: "x-\\bar{x}", meaning: "the deviation: how far one value is from the mean (negative if below)." },
                { symbol: "(x-\\bar{x})^2", meaning: "the deviation squared, which is always zero or positive." },
                { symbol: "n-1", meaning: "the count minus one. Samples use $n-1$ instead of $n$ so the result is not too small." },
              ],
              use: "Use the standard deviation as the spread when the **mean** is your center and there are **no outliers**. On the TI-84 read $S_x$, the sample standard deviation. It is never negative, and it is 0 only when every value is the same.",
              example: "Data 4, 6, 8, 10, 12. The mean is 8. The deviations are $-4,-2,0,2,4$. The squares are $16,4,0,4,16$ and add to 40. Divide by $n-1=4$ to get 10. Then $s=\\sqrt{10}\\approx3.16$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "On the TI-84: press STAT, move to CALC, choose 1-Var Stats, and press ENTER. Enter your list first under STAT, Edit. Read $\\bar{x}$ (mean), $S_x$ (sample standard deviation), minX, Q1, Med, Q3 and maxX. Ignore $\\sigma x$ unless the problem says you have the whole population.",
            },
          ],
        },
        {
          id: "which-spread",
          title: "Comparing the three spreads",
          blocks: [
            {
              type: "table",
              headers: ["Measure", "How it is found", "Affected by outliers?", "Pair it with"],
              rows: [
                ["Range", "Largest minus smallest", "Very much", "Quick rough look only"],
                ["IQR", "$Q_3-Q_1$", "Very little", "The median"],
                ["Standard deviation", "Typical distance from the mean (calculator)", "Yes, it grows", "The mean"],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do not judge how spread out a group is by the range when one value is extreme. In the puzzle data, the range is $25-4=21$, but nine of the ten students finished within 5 minutes of each other. The IQR (3) tells the truer story.",
            },
          ],
        },
      ],
    },
    {
      id: "choose-pair",
      title: "Choosing the right pair of measures",
      blocks: [
        {
          type: "text",
          text: "Center and spread come in **matched pairs**, because the mean and the standard deviation are both built from every value, and the median and IQR are both built from positions in the ordered list. Mr. Gloade's rule is the one to memorize.",
        },
        {
          type: "term",
          term: "Skewed",
          meaning: "Lopsided: most values are bunched on one side and a long tail stretches out on the other side. The tail pulls the mean toward it. The opposite is **symmetric**: the left side of the graph is a mirror image of the right side.",
        },
        {
          type: "table",
          headers: ["Situation", "Center", "Spread"],
          rows: [
            ["No outliers, roughly symmetric", "Mean", "Standard deviation"],
            ["Outliers present, or lopsided (skewed)", "Median", "IQR"],
            ["Quick rough look", "Mean or median", "Range"],
          ],
          caption: "Mr. Gloade's rule: mean and SD when there are no outliers; median and IQR when there are.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why not mix pairs? If an outlier drags the mean off to one side, the standard deviation is measured from that dragged mean, so both are distorted together. The median and IQR both ignore how far away the extremes are, so they stay trustworthy together.",
        },
        {
          type: "try",
          prompt: "A data set has one very large outlier. Which center and which spread should you report?",
          hint: "Which pair is not pulled by extreme values?",
          answer: "The **median** and the **IQR**. The mean and the standard deviation would both be pulled by the outlier.",
        },
      ],
    },
    {
      id: "outliers",
      title: "Finding outliers with the fences",
      blocks: [
        {
          type: "term",
          term: "Outlier",
          meaning: "A data value that is far from the rest of the data.",
        },
        {
          type: "text",
          text: "A dot plot shows an outlier as a lone dot. To be exact, use the **1.5 times IQR rule**. It builds two cutoff numbers (fences) and calls anything outside them an outlier.",
        },
        {
          type: "equation",
          name: "Outlier fences",
          latex: "\\text{lower fence}=Q_1-1.5\\,\\text{IQR},\\qquad \\text{upper fence}=Q_3+1.5\\,\\text{IQR}",
          inWords: "The lower fence is the first quartile minus one and a half times the IQR. The upper fence is the third quartile plus one and a half times the IQR. A value outside the fences is an outlier.",
          symbols: [
            { symbol: "Q_1", meaning: "the first quartile." },
            { symbol: "Q_3", meaning: "the third quartile." },
            { symbol: "\\text{IQR}", meaning: "$Q_3-Q_1$, the interquartile range." },
            { symbol: "1.5", meaning: "a fixed multiplier. The fences sit one and a half IQRs beyond the box." },
            { symbol: "1.5\\,\\text{IQR}", meaning: "the number 1.5 times the IQR. The small space between them means multiply." },
          ],
          use: "Compute $Q_1$, $Q_3$ and the IQR first. A value **below** the lower fence or **above** the upper fence is an outlier. A value exactly on a fence is not.",
          example: "Q1 = 5, Q3 = 8, so IQR = 3 and $1.5(3)=4.5$. Lower fence $=5-4.5=0.5$. Upper fence $=8+4.5=12.5$.",
          formulaId: "u8.iqr-fences",
        },
        {
          type: "example",
          title: "Is 25 an outlier? Pick the summary",
          problem: "Puzzle times in minutes: 4, 5, 5, 6, 6, 7, 7, 8, 9, 25. Decide whether 25 is an outlier, then choose the center and spread to report.",
          steps: [
            { text: "The data are already in order and $n=10$ is even, so the lower half is the first five values and the upper half is the last five. $Q_1$ is the middle (3rd) value of the lower half. $Q_3$ is the 3rd value of the upper half.", math: "(4,5,5,6,6)\\to Q_1=5,\\qquad (7,7,8,9,25)\\to Q_3=8" },
            { text: "Subtract to get the IQR.", math: "\\text{IQR}=8-5=3" },
            { text: "Multiply the IQR by 1.5 to find how far the fences sit beyond the box.", math: "1.5\\times3=4.5" },
            { text: "Subtract from $Q_1$ and add to $Q_3$ to get the fences.", math: "5-4.5=0.5,\\qquad 8+4.5=12.5" },
            { text: "Compare each value with the fences. 25 is above 12.5, so it is an outlier. No value is below 0.5.", math: "25>12.5" },
            { text: "There is an outlier, so report the median and IQR. The median is the mean of the 5th and 6th values, $6$ and $7$.", math: "\\text{median}=\\dfrac{6+7}{2}=6.5,\\qquad \\text{IQR}=3" },
          ],
          answer: "25 is an outlier (above 12.5). Report median 6.5 minutes and IQR 3 minutes. The mean 8.2 is pulled up by the 25.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "A big gap between the mean and the median hints at an outlier, but it is a weak test. Mr. Gloade's notes use that hint. Always confirm with the fences or the picture. In one review set the mean and median differ by only 0.1, yet a value of 7 is clearly an outlier by the fences.",
        },
        {
          type: "try",
          prompt: "Data: 2, 3, 3, 4, 5, 5, 6, 20. Is 20 an outlier? Use the fences.",
          hint: "$n=8$, so the halves are (2, 3, 3, 4) and (5, 5, 6, 20). Find each half's median.",
          answer: "$Q_1=\\dfrac{3+3}{2}=3$ and $Q_3=\\dfrac{5+6}{2}=5.5$. $\\text{IQR}=5.5-3=2.5$. The upper fence is $5.5+1.5(2.5)=5.5+3.75=9.25$. Since $20>9.25$, yes, 20 is an outlier.",
        },
      ],
    },
    {
      id: "bell-rule",
      title: "The 68-95 rule for bell-shaped data",
      blocks: [
        {
          type: "text",
          text: "Many measurements, such as heights or test scores, pile up around the mean and thin out toward both ends. When you graph them they form a symmetric hill. This shape has a name.",
        },
        {
          type: "term",
          term: "Bell-shaped (normal) data",
          meaning: "Data that are symmetric around the mean, with most values near the center and few far away. The graph looks like a bell.",
        },
        {
          type: "text",
          text: "Picture first. The curve below is a bell. The middle line is the mean. The other lines are steps of one standard deviation ($1s$) away from the mean.",
        },
        {
          type: "visual",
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
            caption: "About 68% of the values are within 1 standard deviation of the mean, and about 95% within 2.",
          },
        },
        {
          type: "equation",
          name: "The 68-95 rule",
          latex: "\\bar{x}\\pm 1s\\ \\approx 68\\%,\\qquad \\bar{x}\\pm 2s\\ \\approx 95\\%",
          inWords: "About 68 percent of the data values lie within one standard deviation of the mean, and about 95 percent lie within two standard deviations of the mean.",
          symbols: [
            { symbol: "\\bar{x}", meaning: "the mean of the data." },
            { symbol: "s", meaning: "the standard deviation (the calculator's $S_x$)." },
            { symbol: "\\pm", meaning: "\"plus or minus\": do both. $\\bar{x}\\pm 2s$ means the two numbers $\\bar{x}-2s$ and $\\bar{x}+2s$." },
            { symbol: "1s,\\ 2s", meaning: "one standard deviation and two standard deviations. $2s$ means $2\\times s$." },
            { symbol: "\\approx", meaning: "\"is approximately equal to\". The percentages are close, not exact." },
            { symbol: "68\\%,\\ 95\\%", meaning: "the share of the **individual data values** that fall in the interval." },
          ],
          use: "Use only for **roughly bell-shaped data with no strong skew or outliers**. Lower end: mean minus $ks$. Upper end: mean plus $ks$. The percent is about the data values, not about the population mean.",
          example: "Mean 50, $s=8$. For 95%: $2s=2(8)=16$, so $50-16=34$ and $50+16=66$. About 95% of values lie from 34 to 66.",
          formulaId: "u8.empirical-rule",
        },
        {
          type: "text",
          text: "Because the bell is symmetric, you can split percentages evenly. If about 95% are inside the interval, the other $100\\%-95\\%=5\\%$ are outside, split between two tails: $5\\%\\div2=2.5\\%$ in each tail.",
        },
        {
          type: "equation",
          name: "How many standard deviations from the mean",
          latex: "\\text{steps}=\\frac{x-\\bar{x}}{s}",
          inWords: "The number of standard deviations a value is from the mean equals the value minus the mean, divided by the standard deviation.",
          symbols: [
            { symbol: "x", meaning: "the data value you are checking." },
            { symbol: "\\bar{x}", meaning: "the mean." },
            { symbol: "s", meaning: "the standard deviation." },
            { symbol: "x-\\bar{x}", meaning: "how far the value is from the mean. Positive means above, negative means below." },
            { symbol: "\\text{steps}", meaning: "how many standard-deviation-sized steps that distance is. Called the z-score in later courses." },
          ],
          use: "Use it to decide whether a value is unusual. A value more than 2 steps from the mean is outside the central 95%.",
          example: "Mean 72, $s=6$, value 90: $\\dfrac{90-72}{6}=\\dfrac{18}{6}=3$ steps above the mean.",
        },
        {
          type: "example",
          title: "Using the 68-95 rule",
          problem: "Scores on a placement test are roughly bell-shaped with mean 72 and standard deviation 6. (a) Between what scores do about 68% of students fall? (b) About 95%? (c) About what percent score above 84? (d) Is a score of 90 unusual?",
          steps: [
            { text: "(a) For 68%, go 1 standard deviation each way from the mean.", math: "1s=6,\\qquad 72-6=66,\\qquad 72+6=78" },
            { text: "(b) For 95%, go 2 standard deviations each way. First find $2s$.", math: "2s=2(6)=12" },
            { text: "Subtract and add that to the mean.", math: "72-12=60,\\qquad 72+12=84" },
            { text: "(c) About 95% are between 60 and 84, so about 5% are outside. The bell is symmetric, so half of that 5% is above 84.", math: "\\dfrac{100\\%-95\\%}{2}=2.5\\%" },
            { text: "(d) Find how many standard deviations 90 is from the mean.", math: "\\dfrac{90-72}{6}=\\dfrac{18}{6}=3" },
            { text: "90 is 3 standard deviations above the mean. That is beyond the central 95% (2 standard deviations), so it is unusual.", math: "3>2" },
          ],
          answer: "(a) About 66 to 78. (b) About 60 to 84. (c) About 2.5%. (d) Yes, 90 is 3 standard deviations above the mean, outside the central 95%.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mean $\\pm2s$ tells you where about 95% of the **individual data values** fall. It is **not** the margin of error for the population mean. Mr. Gloade's notes write \"MOE = 2 x SD\" for this interval. The true margin of error uses the standard error ($s/\\sqrt{n}$ for a mean) and comes in the next lesson.",
        },
        {
          type: "try",
          prompt: "Bell-shaped data have mean 50 and standard deviation 8. Give the interval that holds about 68% of the values.",
          hint: "For 68%, use $1s$ on each side of the mean.",
          answer: "$50-8=42$ and $50+8=58$, so about 68% of the values lie between 42 and 58.",
        },
      ],
      subsections: [
        {
          id: "rule-fails",
          title: "When the 68-95 rule does not fit",
          blocks: [
            {
              type: "text",
              text: "The rule only works for bell-shaped data. A warning sign is an interval end that is **impossible**, such as a negative count. Another sign is an outlier.",
            },
            {
              type: "example",
              title: "Cars in driveways",
              problem: "A student counts the cars in 10 driveways: 0, 0, 1, 1, 1, 1, 2, 2, 2, 5. The mean is 1.5 cars and the calculator gives $S_x\\approx1.43$. (a) Compute mean $\\pm2s$. (b) Explain why it is not valid here. (c) Give a better summary.",
              steps: [
                { text: "(a) Find $2s$. The calculator's unrounded value is $s\\approx1.4337$, so keep that for accuracy.", math: "2s\\approx2(1.4337)=2.8674\\approx2.87" },
                { text: "Subtract and add to the mean to get the two ends.", math: "1.5-2.87\\approx-1.37,\\qquad 1.5+2.87\\approx4.37" },
                { text: "(b) A driveway cannot hold a negative number of cars, so the lower end is impossible. Also the value 5 is outside the interval. The counts pile up at small values with a tail to the right, so the data are skewed and the bell model does not fit.", math: "-1.37<0" },
                { text: "(c) Check for an outlier. The halves are (0, 0, 1, 1, 1) and (1, 2, 2, 2, 5), so $Q_1=1$ and $Q_3=2$. The IQR is 1 and the upper fence is $2+1.5(1)=3.5$.", math: "5>3.5" },
                { text: "5 is above the fence, so there is an outlier. Report the median and IQR. The median is the mean of the 5th and 6th values, $1$ and $1$.", math: "\\text{median}=\\dfrac{1+1}{2}=1,\\qquad \\text{IQR}=1" },
              ],
              answer: "Mean $\\pm2s$ gives about $(-1.37,\\ 4.37)$, which is impossible and ignores the skew. Report median 1 car and IQR 1 car, and note that 5 is an outlier.",
            },
          ],
        },
      ],
    },
    {
      id: "moe",
      title: "Margin of error and a likely interval",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade also asks for a **margin of error** and a **likely interval**. Both come straight from the 68-95 rule, so you already have the tools.",
        },
        {
          type: "term",
          term: "Margin of error (class version)",
          meaning: "The most that a value could be **smaller or bigger** than the mean, at a stated level of confidence. In class: for 95%, margin of error $=2\\times s$. For 68%, it is $1\\times s$.",
          example: "If $s=3.11$, the 95% margin of error is $2\\times3.11=6.22$.",
        },
        {
          type: "term",
          term: "Likely interval",
          meaning: "The range from the mean minus the margin of error to the mean plus the margin of error. About 95% (or 68%) of the data values are expected to land inside it.",
        },
        {
          type: "equation",
          name: "Likely interval from a margin of error",
          latex: "\\bar{x}-\\text{MOE}\\ \\text{ to }\\ \\bar{x}+\\text{MOE},\\qquad \\text{MOE}=k\\,s",
          inWords: "The likely interval runs from the mean minus the margin of error to the mean plus the margin of error. The margin of error is $k$ times the standard deviation, with $k=1$ for 68% and $k=2$ for 95%.",
          symbols: [
            { symbol: "\\bar{x}", meaning: "the mean." },
            { symbol: "\\text{MOE}", meaning: "margin of error: how far above or below the mean the interval reaches." },
            { symbol: "k", meaning: "how many standard deviations to use: 1 for 68%, 2 for 95%." },
            { symbol: "s", meaning: "the standard deviation." },
          ],
          use: "Use it for **bell-shaped** data. Compute $k\\,s$ first, then subtract it from and add it to the mean.",
          example: "Mean 71.65, $s=4.91$, 95%: $\\text{MOE}=2(4.91)=9.82$. The interval is $71.65-9.82=61.83$ to $71.65+9.82=81.47$.",
        },
        {
          type: "text",
          text: "In class this was practiced with a **Student Height** scenario. Three students each measured heights in a different way, and you were asked about the sampling method, bias, and the calculator statistics.",
        },
        {
          type: "table",
          headers: ["Student", "How the sample was chosen", "Name of the method", "Concern"],
          rows: [
            ["Alex", "2 males picked at random from every classroom", "**Stratified** random sample (each classroom is a group, and each group is sampled)", "A good method. Heights are self-reported, so say \"little selection bias\", not \"no bias possible\"."],
            ["Bella", "Every few students on a list, with a leading question", "**Systematic** sample (every $k$th person)", "A leading question pushes answers one way, which is **response bias**."],
            ["Caleb", "His basketball teammates", "**Convenience** sample (whoever is easy to reach)", "Teammates are taller than most students, so many groups are left out (**under-coverage**). The result is biased."],
          ],
          caption: "Bias means the way the data were collected makes the result lean one way. A good summary cannot fix a biased sample.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "In class, \"margin of error = 2 x SD\" is a shortcut. It tells you where about 95% of the **individual values** fall. The true margin of error for the **population mean** uses the standard error and comes in the next lesson.",
        },
        {
          type: "try",
          prompt: "Bella's data have standard deviation 3.11. What is her 95% margin of error?",
          hint: "For 95%, use $k=2$.",
          answer: "$2\\times3.11=6.22$.",
        },
      ],
    },
    {
      id: "comparing",
      title: "Comparing two groups",
      blocks: [
        {
          type: "text",
          text: "To compare two groups, make **two** claims, and back each one with a number. A claim about **center** says which group is higher, faster or larger. A claim about **spread** says which group is more consistent. Smaller spread means more consistent.",
        },
        {
          type: "example",
          title: "Which group was faster and which was more consistent?",
          problem: "Students were randomly assigned to a fractions task or a decimals task. Completion times in seconds: fractions 30, 32, 35, 36, 38, 40, 42. Decimals 22, 30, 35, 40, 45, 50, 60. Compare the groups. Neither has an outlier by the fences.",
          steps: [
            { text: "There are 7 values in each list, already ordered, so each median is the 4th value.", math: "\\text{median}_{\\text{fractions}}=36,\\qquad \\text{median}_{\\text{decimals}}=40" },
            { text: "Because the data have no outliers, the mean and standard deviation can also be used. The calculator gives these values for the two lists.", math: "\\bar{x}\\approx36.1,\\ s\\approx4.26\\ (\\text{fractions});\\qquad \\bar{x}\\approx40.3,\\ s\\approx12.74\\ (\\text{decimals})" },
            { text: "Find the quartiles with the middle value left out. Fractions: halves (30, 32, 35) and (38, 40, 42). Decimals: halves (22, 30, 35) and (45, 50, 60).", math: "\\text{fractions: }Q_1=32,\\ Q_3=40;\\qquad \\text{decimals: }Q_1=30,\\ Q_3=50" },
            { text: "Subtract to get each IQR. A smaller IQR means the middle half is packed more tightly.", math: "\\text{IQR}_{\\text{fractions}}=40-32=8,\\qquad \\text{IQR}_{\\text{decimals}}=50-30=20" },
            { text: "Write the comparison with a number for each claim. Lower time means faster.", math: "36<40\\ \\text{(center)},\\qquad 8<20\\ \\text{(spread)}" },
          ],
          answer: "The fractions group was faster (median 36 s vs 40 s) and more consistent (IQR 8 s vs 20 s; standard deviation 4.26 s vs 12.74 s).",
        },
        {
          type: "table",
          headers: ["Question asked", "Use this measure", "Sentence pattern"],
          rows: [
            ["Which group is higher, faster or bigger?", "Center (mean or median)", "\"Group A is faster: median 36 vs 40.\""],
            ["Which group is more consistent?", "Spread (SD or IQR), smaller is more consistent", "\"Group A is more consistent: IQR 8 vs 20.\""],
            ["Which has the most spread?", "Largest range or SD", "\"Decimals: range 38 vs 12.\""],
            ["Which has the least spread?", "Smallest range or SD", "\"Fractions has the smallest range, 12.\""],
          ],
          caption: "Range for fractions is $42-30=12$. Range for decimals is $60-22=38$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Saying \"Group A is faster\" with no number is only half an answer. Always add the measure and the values: \"A had the lower median (36 vs 40).\"",
        },
      ],
      subsections: [
        {
          id: "fair",
          title: "Making the comparison fair: random assignment",
          blocks: [
            {
              type: "text",
              text: "In the example above, a computer or a coin decided which task each student got. That is **random assignment**. It splits the subjects into groups by chance, so the groups start out similar. Then a difference in times can be credited to the task and not to who happened to land in each group.",
            },
            {
              type: "visual",
              visual: {
                kind: "random-assignment",
                caption: "Random assignment evens out other differences between the groups.",
              },
            },
            {
              type: "callout",
              tone: "why",
              text: "Why chance? If you let students pick their own task, faster students might all pick fractions, and you could not tell whether the task or the students made the difference. A random split makes that unlikely.",
            },
          ],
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
            ["Reporting mean and standard deviation when there is a clear outlier", "The outlier drags the mean and inflates the standard deviation, so neither describes a typical value.", "Check for outliers first. If there is one, use the median and IQR."],
            ["Judging spread by the range when one value is extreme", "The range uses only the two extreme values.", "Compare IQRs (or standard deviations if there are no outliers) and mention the outlier."],
            ["Using the median as part of both halves when finding $Q_1$ and $Q_3$", "With an odd count, the median is left out of both halves.", "Order the data, remove the median, then find the median of each half. Or read Q1 and Q3 from 1-Var Stats."],
            ["Dividing the sum by the number of different values", "The mean divides by the count of all values, repeats included.", "Count every data value for $n$."],
            ["Forgetting to order the data before finding the median", "The median is the middle of the **ordered** list.", "Sort from smallest to largest first."],
            ["Using the 68-95 rule on skewed data", "A negative lower end (negative cars) shows the data are not bell-shaped.", "Check whether the endpoints are possible. If not, use median and IQR."],
            ["Calling mean $\\pm2s$ a margin of error for the mean", "It describes individual data values, not where the population mean is.", "Say \"about 95% of the values\"."],
            ["Writing a claim with no number", "A claim needs evidence.", "Name the measure and give both values."],
          ],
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
            "**Compute a summary:** find mean, median, range, IQR or standard deviation from a list. Use 1-Var Stats on the TI-84 for $S_x$, $Q_1$ and $Q_3$.",
            "**Choose the measures:** given a data set or a dot plot, decide whether to report mean and SD or median and IQR, and justify it by the outlier.",
            "**Test for an outlier:** compute the fences and compare.",
            "**Use the 68-95 rule:** give the interval for 68% or 95%, find a tail percent, or decide whether a value is unusual.",
            "**Compare two groups:** state which is faster or higher (center) and which is more consistent (spread), each with a number.",
            "**Say the data type:** categorical or quantitative.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mr. Gloade's wording is \"mean and SD when there are no outliers; median and IQR when there are.\" Memorize that sentence, then check for outliers before you choose.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Formula or rule", "How to use it"],
    rows: [
      ["Mean", "$\\bar{x}=\\dfrac{\\sum x}{n}$", "Add all values, divide by the count. Pulled by outliers."],
      ["Mode", "Most frequent value", "Count how often each value appears."],
      ["Median", "Middle of the ordered data (position $\\dfrac{n+1}{2}$)", "If $n$ is even, average the two middle values. Resistant to outliers."],
      ["Range", "$\\max-\\min$", "A quick spread. Very sensitive to one extreme value."],
      ["IQR", "$Q_3-Q_1$", "Middle half's spread. Leave the median out of both halves when $n$ is odd. Pair with the median."],
      ["Standard deviation", "$s=\\sqrt{\\dfrac{\\sum(x-\\bar{x})^2}{n-1}}$", "Typical distance from the mean. Read $S_x$ on the TI-84. Pair with the mean."],
      ["Outlier fences", "$Q_1-1.5\\,\\text{IQR}$ and $Q_3+1.5\\,\\text{IQR}$", "A value outside the fences is an outlier."],
      ["Choosing a pair", "No outliers: mean and SD. Outliers: median and IQR.", "Check for outliers first."],
      ["68-95 rule", "$\\bar{x}\\pm1s\\approx68\\%$, $\\bar{x}\\pm2s\\approx95\\%$", "Bell-shaped data only. About the data values, not the population mean."],
      ["Margin of error and likely interval", "$\\text{MOE}=k\\,s$ ($k=1$ for 68%, $k=2$ for 95%); interval $\\bar{x}\\pm\\text{MOE}$", "Bell-shaped data only. Class shortcut for where the values fall."],
      ["Comparing groups", "Center for faster or higher, spread for consistent", "Give a number for each claim. Random assignment makes the comparison fair."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u8.data-analysis.summary",
    "u8.data-analysis.choose-measure",
    "u8.data-analysis.empirical",
  ],
};
