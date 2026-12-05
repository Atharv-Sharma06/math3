import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-statistics-basics",
  unitId: "f",
  title: "Data and Statistics Basics",
  subtitle: "How to describe a pile of numbers with one center, one spread, and one picture.",
  bigIdea:
    "**Statistics** is the math of describing and understanding data. A **center** (such as the mean or median) tells you what is typical, a **spread** (such as the range, IQR or standard deviation) tells you how much the values differ, and a graph shows the shape. For bell-shaped data, the **68-95-99.7 rule** tells you how much of the data sits near the center. You need all of this in Unit 8 of Math 3, where you describe data and judge samples.",
  before: ["f-numbers", "f-fractions", "f-order-of-operations", "f-exponents-roots"],
  videos: [
    {
      youtubeId: "A1mQ9kD-i9I",
      title: "Mean, Median, Mode, and Range - How To Find It!",
      seconds: 698,
      why: "A video on finding the mean, median, mode and range of a list of numbers. It goes with the section **Center: mean, median and mode** and the range part of **Spread**.",
    },
    {
      youtubeId: "Uk98hiMQgN0",
      title: "Standard Deviation Formula, Statistics, Variance, Sample and Population Mean",
      seconds: 621,
      why: "A video on the standard deviation and variance formulas, with the sample mean and population mean. It goes with the section **Standard deviation: the typical distance from the mean**.",
    },
    {
      youtubeId: "CjF_yQ2N638",
      title: "Standard Normal Distribution Tables, Z Scores, Probability & Empirical Rule  - Stats",
      seconds: 3063,
      why: "A long video on the normal distribution, z-scores, tables and the empirical rule. It goes with the section **The normal distribution and the 68-95-99.7 rule**. It also covers probability tables that go beyond these notes, so watch the empirical rule part and skip the rest for now.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What statistics is and why you care",
      blocks: [
        {
          type: "text",
          text: "Suppose a teacher gives a quiz and 30 students get scores from 3 to 10. If someone asks \"how did the class do?\", you cannot read out 30 numbers. You need a few numbers and a picture that stand in for all of them. That is what statistics gives you.",
        },
        {
          type: "list",
          items: [
            "**Data** are facts collected about people, things or events. They are often numbers, such as scores or heights.",
            "**Statistics** is the work of collecting, describing and understanding data.",
            "A good description answers three questions: **where is the middle**, **how spread out is it**, and **what shape does it have**.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 Unit 8 you will describe data with a center and a spread, spot outliers, use the 68-95 rule, and judge whether a sample can speak for a whole group. This page builds the vocabulary and the tools for that.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Variable",
          meaning: "A characteristic that can be different from one individual to the next. (In algebra a variable is a letter for a number. In statistics it is the thing you measure or record.)",
          example: "Height, eye color, and minutes spent reading are variables.",
        },
        {
          type: "term",
          term: "Individual",
          meaning: "One person, animal or thing that you collect data about.",
          example: "One student in a class survey.",
        },
        {
          type: "term",
          term: "Categorical variable",
          meaning: "A variable whose values are labels or groups. You cannot sensibly add or average them.",
          example: "Eye color (brown, green, blue) or favorite sport.",
        },
        {
          type: "term",
          term: "Numerical variable",
          meaning: "A variable whose values are numbers that you can add and average. It measures an amount or counts something.",
          example: "Height in inches, or the number of siblings.",
        },
        {
          type: "term",
          term: "Population",
          meaning: "The whole group you want to know about.",
          example: "All 2,000 students at a school.",
        },
        {
          type: "term",
          term: "Sample",
          meaning: "A smaller part of the population that you actually collect data from.",
          example: "100 students chosen from the 2,000.",
        },
        {
          type: "table",
          headers: ["Feature", "Categorical", "Numerical"],
          rows: [
            ["Values are", "labels or groups", "numbers (amounts or counts)"],
            ["Example", "favorite color", "number of pets"],
            ["Can you average them?", "No", "Yes"],
            ["Typical graph", "bar graph", "dot plot, histogram, box plot"],
          ],
          caption: "A number is not always a numerical variable. Phone numbers and jersey numbers are labels, so averaging them means nothing.",
        },
      ],
      subsections: [
        {
          id: "population-sample",
          title: "Population versus sample",
          blocks: [
            {
              type: "text",
              text: "Asking every one of 2,000 students takes a long time, so you often ask a sample. A number that describes the **whole population** is called a **parameter**. A number that describes a **sample** is called a **statistic**. You use the statistic to estimate the parameter.",
            },
            {
              type: "table",
              headers: ["Feature", "Population", "Sample"],
              rows: [
                ["What it is", "everyone you want to know about", "the part you actually measure"],
                ["A number that describes it is a", "parameter", "statistic"],
                ["Mean is written", "$\\mu$ (the Greek letter mu)", "$\\bar{x}$ (read \"x bar\")"],
                ["Number of values is written", "$N$", "$n$"],
              ],
              caption: "Tip to remember: **p**opulation goes with **p**arameter, **s**ample goes with **s**tatistic.",
            },
            {
              type: "callout",
              tone: "remember",
              text: "How the sample is chosen matters as much as how big it is. Unit 8 is about choosing samples fairly. On this page, treat every list of numbers as the data you are given and describe it.",
            },
          ],
        },
      ],
    },
    {
      id: "center",
      title: "Center: mean, median and mode",
      blocks: [
        {
          type: "text",
          text: "A **measure of center** is one number that tries to say what is typical. There are three common ones. They answer the question in three different ways.",
        },
      ],
      subsections: [
        {
          id: "mean",
          title: "The mean",
          blocks: [
            {
              type: "text",
              text: "The **mean** is the \"fair share\" value. If every value were made equal while the total stayed the same, each one would be the mean. You find it by adding all the values and dividing by how many there are. People often call it the **average**.",
            },
            {
              type: "equation",
              name: "Mean (average)",
              latex: "\\bar{x}=\\dfrac{\\sum x}{n}",
              inWords: "The mean equals the sum of all the data values, divided by the number of values.",
              symbols: [
                { symbol: "\\bar{x}", meaning: "The mean of a sample. Read \"x bar\". The bar over a letter means \"the average of\". For a whole population the mean is written $\\mu$." },
                { symbol: "\\sum", meaning: "The Greek capital letter sigma. It means \"add up\"." },
                { symbol: "x", meaning: "One data value. A list of values might be 2, 5, 5, 8, 10." },
                { symbol: "\\sum x", meaning: "The sum of all the data values." },
                { symbol: "n", meaning: "How many data values there are (a counting number)." },
              ],
              use: "Use it to find the center of numerical data. The mean uses every value, so one extreme value can pull it a long way.",
              example: "Data 2, 5, 5, 8, 10. The sum is $2+5+5+8+10=30$ and there are $n=5$ values, so $\\bar{x}=\\dfrac{30}{5}=6$.",
              formulaId: "u8.mean-range",
            },
          ],
        },
        {
          id: "median",
          title: "The median",
          blocks: [
            {
              type: "text",
              text: "The **median** is the middle value after you put the data in order from smallest to largest. Half the values are at or below it and half are at or above it.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Sort the values from smallest to largest.",
                "If there is an **odd** number of values, the median is the one in the exact middle.",
                "If there is an **even** number of values, no value is in the exact middle. Add the two middle values and divide by 2.",
              ],
            },
            {
              type: "equation",
              name: "Position of the median",
              latex: "\\text{position}=\\dfrac{n+1}{2}",
              inWords: "In the sorted list, the median sits at position n plus 1, all divided by 2.",
              symbols: [
                { symbol: "n", meaning: "How many values there are." },
                { symbol: "\\text{position}", meaning: "A place in the sorted list, counting from 1 at the smallest value. A position like 4.5 means halfway between the 4th and 5th values." },
              ],
              use: "Use it to find where the median sits. It does not give the median itself, only its place in the list.",
              example: "For $n=5$, the position is $\\dfrac{5+1}{2}=3$, so the median is the 3rd value. For $n=8$ it is $\\dfrac{8+1}{2}=4.5$, so the median is halfway between the 4th and 5th values.",
            },
          ],
        },
        {
          id: "mode",
          title: "The mode",
          blocks: [
            {
              type: "text",
              text: "The **mode** is the value that appears **most often**. A list can have one mode, more than one mode, or no mode if every value appears the same number of times. The mode is the only center that also works for categorical data: the most popular color is a mode.",
            },
            {
              type: "table",
              headers: ["Center", "How to find it", "Works for", "Pulled by extreme values?"],
              rows: [
                ["Mean", "add all, divide by $n$", "numerical data", "Yes, strongly"],
                ["Median", "middle of the sorted list", "numerical data", "No"],
                ["Mode", "most frequent value", "numerical or categorical data", "No"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "spread-range",
      title: "Spread: the range, and why it is not enough",
      blocks: [
        {
          type: "text",
          text: "Two classes can have the same mean and still look very different. One class might have every score near 80. The other might have scores from 40 to 100. A **measure of spread** tells you how far apart the values are. The simplest is the range.",
        },
        {
          type: "equation",
          name: "Range",
          latex: "\\text{range}=\\max-\\min",
          inWords: "The range equals the largest value minus the smallest value.",
          symbols: [
            { symbol: "\\text{range}", meaning: "How far the data stretch from the lowest to the highest value." },
            { symbol: "\\max", meaning: "The maximum: the largest data value." },
            { symbol: "\\min", meaning: "The minimum: the smallest data value." },
          ],
          use: "Use it for a quick look at spread. It uses only two values, so one extreme value changes it a lot.",
          example: "Data 2, 5, 5, 8, 10. The largest is 10 and the smallest is 2, so the range is $10-2=8$.",
          formulaId: "u8.mean-range",
        },
        {
          type: "callout",
          tone: "tip",
          text: "The range is one number, a distance, so it is never negative. If you get a negative range, you subtracted in the wrong order.",
        },
      ],
    },
    {
      id: "outliers",
      title: "Outliers and their effect",
      blocks: [
        {
          type: "term",
          term: "Outlier",
          meaning: "A data value that lies far away from the rest of the data.",
          example: "Nine students finish a puzzle in 4 to 9 minutes. One takes 25 minutes. The 25 is an outlier.",
        },
        {
          type: "text",
          text: "Look at that puzzle data before you do any arithmetic. Each dot is one student. Nine dots sit close together and one sits far to the right.",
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
            },
            caption: "A dot plot: one dot for each value. The dot at 25 is far from the others, so it is an outlier.",
          },
        },
        {
          type: "text",
          text: "Now see what the outlier does to each center. The table uses the ten values, then the same data without the 25. The sums come from $4+5+5+6+6+7+7+8+9=57$ and $57+25=82$.",
        },
        {
          type: "table",
          headers: ["Measure", "With the 25 (n = 10)", "Without the 25 (n = 9)"],
          rows: [
            ["Mean", "$\\dfrac{82}{10}=8.2$", "$\\dfrac{57}{9}\\approx6.33$"],
            ["Median", "$\\dfrac{6+7}{2}=6.5$", "$6$ (the 5th value)"],
            ["Range", "$25-4=21$", "$9-4=5$"],
          ],
          caption: "One outlier moved the mean by about 1.9 and the range from 5 to 21. The median moved only 0.5.",
        },
        {
          type: "list",
          items: [
            "The **mean** and the **range** are **sensitive** to outliers: they change a lot.",
            "The **median** is **resistant**: it barely moves, because it only cares about the middle of the list.",
            "When data have a strong outlier, the median is usually a better description of \"typical\" than the mean.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "An outlier is not automatically a mistake, and you should not throw it away just because it is inconvenient. Look into why it is there. The 25-minute student may have been slow, or may have been interrupted. Later on this page you will see a rule that decides whether a value counts as an outlier.",
        },
      ],
    },
    {
      id: "displays",
      title: "Pictures of data: dot plots, histograms and box plots",
      blocks: [
        {
          type: "text",
          text: "A graph shows the **shape** of the data: where the values bunch up, where they thin out, and whether there are gaps or outliers. Three graphs are used for numerical data.",
        },
        {
          type: "table",
          headers: ["Graph", "What it shows", "Best when", "What it hides"],
          rows: [
            ["Dot plot", "one dot for every value, stacked above a number line", "there are few values (about 50 or fewer)", "nothing, you see every value"],
            ["Histogram", "bars that count how many values fall in each equal-width interval (a **bin**)", "there are many values", "the exact values inside each bin"],
            ["Box plot", "the minimum, quartiles, median and maximum as a box with whiskers", "you want to compare groups or see spread and outliers", "the exact values and the number of values"],
          ],
        },
        {
          type: "text",
          text: "The box plot row uses two new words. **Quartiles** are three cut points that split the sorted data into four equal-sized parts. **Whiskers** are the lines that stick out from the box. Both are explained in the box plot part below. In a dot plot, the number of dots stacked at a value is its **frequency**: how many times that value appears.",
        },
      ],
      subsections: [
        {
          id: "histogram",
          title: "Histograms",
          blocks: [
            {
              type: "text",
              text: "A **histogram** groups the values into equal-width intervals called **bins** (for example 0 to 4, 5 to 9, and so on). The height of each bar is the **frequency**: how many values fall in that bin. The bars touch, because the number line has no gaps.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "stat",
                  chart: "histogram",
                  data: [3, 4, 5, 5, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 9, 9, 10, 10, 11, 12],
                  xLabel: "Minutes read",
                  yLabel: "Number of students",
                },
                caption: "A histogram of 20 values. The tallest bars show where most values fall, and the bars trail off on both sides.",
              },
            },
            {
              type: "term",
              term: "Shape",
              meaning: "The overall outline of a graph. **Symmetric** means the left side mirrors the right side. **Skewed right** means a long tail stretches toward larger values. **Skewed left** means a long tail stretches toward smaller values.",
              example: "House prices are skewed right: most are moderate and a few are very expensive.",
            },
            {
              type: "text",
              text: "Shape tells you which center to trust. In a skewed graph, the mean is pulled toward the long tail, so it sits farther out than the median.",
            },
          ],
        },
        {
          id: "box-plot",
          title: "Quartiles and box plots",
          blocks: [
            {
              type: "text",
              text: "To build a box plot you cut the sorted data into four parts that each hold about a quarter of the values. The cut points are called **quartiles**.",
            },
            {
              type: "list",
              items: [
                "**Q1** (first quartile): the median of the **lower half** of the data.",
                "**Q2**: the median of all the data.",
                "**Q3** (third quartile): the median of the **upper half** of the data.",
                "If $n$ is odd, leave the overall median out of both halves. (This matches the TI-84 calculator that you use in class. Some books handle it differently, so answers can differ slightly.)",
              ],
            },
            {
              type: "text",
              text: "The **five-number summary** is the minimum, Q1, the median, Q3 and the maximum. A box plot draws these five numbers. The box runs from Q1 to Q3 with a line at the median. Whiskers reach out to the smallest and largest values that are not outliers.",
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
                },
                caption: "A box plot of 12 scores. The box holds the middle half of the data and the line inside is the median.",
              },
            },
            {
              type: "equation",
              name: "Interquartile range (IQR)",
              latex: "\\text{IQR}=Q_3-Q_1",
              inWords: "The interquartile range equals the third quartile minus the first quartile.",
              symbols: [
                { symbol: "\\text{IQR}", meaning: "The interquartile range: the length of the box. It is the spread of the middle 50% of the data." },
                { symbol: "Q_3", meaning: "The third quartile. The small 3 is a subscript: a label saying which quartile, not a power." },
                { symbol: "Q_1", meaning: "The first quartile." },
              ],
              use: "Use it to measure spread when the median is your center. Extreme values at either end do not change it, so it is resistant.",
              example: "If $Q_1=5$ and $Q_3=8$, then $\\text{IQR}=8-5=3$.",
              formulaId: "u8.iqr-fences",
            },
          ],
        },
        {
          id: "fences",
          title: "The fences: deciding what counts as an outlier",
          blocks: [
            {
              type: "text",
              text: "\"Far from the rest\" needs a number. The usual rule builds two **fences** from the IQR. Any value beyond a fence is an outlier. The 1.5 is a convention that statisticians agreed on. It is not something you can derive.",
            },
            {
              type: "equation",
              name: "Outlier fences",
              latex: "\\text{lower fence}=Q_1-1.5\\cdot\\text{IQR},\\qquad \\text{upper fence}=Q_3+1.5\\cdot\\text{IQR}",
              inWords: "The lower fence is Q1 minus one and a half IQRs. The upper fence is Q3 plus one and a half IQRs. A value outside the fences is an outlier.",
              symbols: [
                { symbol: "Q_1,\\ Q_3", meaning: "The first and third quartiles." },
                { symbol: "\\text{IQR}", meaning: "The interquartile range, $Q_3-Q_1$." },
                { symbol: "1.5", meaning: "The agreed multiplier. It makes the fences reach one and a half box-lengths beyond the box." },
                { symbol: "\\cdot", meaning: "A dot between numbers means multiply." },
              ],
              use: "Use it after you find Q1, Q3 and the IQR. A value below the lower fence or above the upper fence is an outlier. A value exactly on a fence is not.",
              example: "With $Q_1=5$, $Q_3=8$ and $\\text{IQR}=3$: the lower fence is $5-1.5\\cdot3=5-4.5=0.5$ and the upper fence is $8+4.5=12.5$.",
              formulaId: "u8.iqr-fences",
            },
          ],
        },
      ],
    },
    {
      id: "standard-deviation",
      title: "Standard deviation: the typical distance from the mean",
      blocks: [
        {
          type: "text",
          text: "The IQR describes spread around the median. The **standard deviation** describes spread around the **mean**. Think of it as the **typical distance** between a data value and the mean. A small standard deviation means the values huddle close to the mean. A large one means they are scattered.",
        },
        {
          type: "term",
          term: "Deviation",
          meaning: "How far one value is from the mean, with a sign: $x-\\bar{x}$. It is positive for values above the mean and negative for values below it.",
          example: "If the mean is 5, the value 9 has deviation $9-5=4$ and the value 2 has deviation $2-5=-3$.",
        },
        {
          type: "term",
          term: "Variance",
          meaning: "The average of the squared deviations (for a sample, divide by $n-1$). The standard deviation is the square root of the variance.",
          example: "If the squared deviations add to 32 and $N=8$, the variance is $\\dfrac{32}{8}=4$ and the standard deviation is $\\sqrt{4}=2$.",
        },
        {
          type: "text",
          text: "Why not just average the deviations? Because the positive and negative ones cancel out and always add to 0. Squaring each deviation makes them all positive. You average those squares, then take a square root at the end to return to the original units. That is the whole idea behind the formula.",
        },
      ],
      subsections: [
        {
          id: "sd-formulas",
          title: "The formulas",
          blocks: [
            {
              type: "equation",
              name: "Sample standard deviation",
              latex: "s=\\sqrt{\\dfrac{\\sum (x-\\bar{x})^2}{n-1}}",
              inWords: "Subtract the mean from each value, square each result, add the squares, divide by n minus 1, then take the square root.",
              symbols: [
                { symbol: "s", meaning: "The sample standard deviation. It has the same units as the data. The TI-84 calls it $S_x$." },
                { symbol: "\\sqrt{\\ \\ }", meaning: "The square root sign: it undoes squaring." },
                { symbol: "\\sum", meaning: "\"Add up\" over all the data values." },
                { symbol: "x", meaning: "One data value." },
                { symbol: "\\bar{x}", meaning: "The sample mean." },
                { symbol: "(x-\\bar{x})^2", meaning: "The squared deviation of one value. The exponent 2 means multiply that deviation by itself." },
                { symbol: "n-1", meaning: "One less than the number of values. A sample's values tend to sit closer to their own mean than to the true population mean, so dividing by $n-1$ instead of $n$ corrects for that. It needs $n\\ge2$." },
              ],
              use: "Use it when your data are a sample, which is the usual case. In practice you get it from the calculator, but you should know what it does.",
              example: "Data 4, 6, 8, 10, 12 have mean 8. The squared deviations are $16,4,0,4,16$ and add to $40$. So $s=\\sqrt{\\dfrac{40}{4}}=\\sqrt{10}\\approx3.16$.",
            },
            {
              type: "equation",
              name: "Population standard deviation",
              latex: "\\sigma=\\sqrt{\\dfrac{\\sum (x-\\mu)^2}{N}}",
              inWords: "Subtract the population mean from each value, square each result, add the squares, divide by N, then take the square root.",
              symbols: [
                { symbol: "\\sigma", meaning: "The Greek lowercase letter sigma. It is the population standard deviation." },
                { symbol: "\\mu", meaning: "The Greek letter mu: the population mean." },
                { symbol: "N", meaning: "The number of values in the whole population." },
                { symbol: "x,\\ \\sum,\\ \\sqrt{\\ \\ }", meaning: "As in the sample formula: a data value, \"add up\", and the square root." },
              ],
              use: "Use it only when your data are the entire population, not a sample. Same steps as the sample formula, except you divide by $N$.",
              example: "If 4, 6, 8, 10, 12 were the whole population, then $\\sigma=\\sqrt{\\dfrac{40}{5}}=\\sqrt{8}\\approx2.83$.",
            },
          ],
        },
        {
          id: "sd-method",
          title: "Method: find a standard deviation by hand",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Find the mean.",
                "Subtract the mean from every value to get the deviations. Check that they add to 0.",
                "Square each deviation.",
                "Add the squares.",
                "Divide by $n-1$ (sample) or by $N$ (population).",
                "Take the square root.",
              ],
            },
            {
              type: "callout",
              tone: "why",
              text: "The square root in the last step matters. After step 5 the units are squared (minutes squared, for example), which is hard to picture. The square root puts the answer back in the original units, so a standard deviation of 2 means \"about 2 minutes from the mean\".",
            },
          ],
        },
      ],
    },
    {
      id: "normal",
      title: "The normal distribution and the 68-95-99.7 rule",
      blocks: [
        {
          type: "text",
          text: "Many things in nature pile up in the middle and thin out evenly on both sides: heights of adults, test scores, and the sizes of manufactured parts. Draw a histogram of them with finer and finer bins and you get a smooth, symmetric, bell-shaped curve. This is the **normal distribution**.",
        },
        {
          type: "term",
          term: "Normal distribution",
          meaning: "A symmetric, bell-shaped pattern of data. Its center is the mean, which is also the median. How wide it is depends on the standard deviation.",
          example: "If adult heights are normal with mean 66 inches and standard deviation 3 inches, most adults are near 66 and very few are below 57 or above 75.",
        },
        {
          type: "text",
          text: "The picture comes first. Below is a bell curve with lines drawn at the mean and at 1 and 2 standard deviations on each side. The curve is tallest at the mean and falls off equally on both sides. The area under the curve represents all of the data, and a slice of area represents the share of data in that slice.",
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
            },
            caption: "A bell curve. The horizontal axis marks distance from the mean in standard deviations (s). About 68% of the data lie between the two lines at 1s and about 95% between the two lines at 2s.",
          },
        },
      ],
      subsections: [
        {
          id: "empirical-rule",
          title: "The rule",
          blocks: [
            {
              type: "equation",
              name: "The 68-95-99.7 rule (empirical rule)",
              latex: "\\mu\\pm1\\sigma\\approx68\\%,\\qquad \\mu\\pm2\\sigma\\approx95\\%,\\qquad \\mu\\pm3\\sigma\\approx99.7\\%",
              inWords: "In a normal distribution, about 68 percent of the values are within 1 standard deviation of the mean, about 95 percent within 2, and about 99.7 percent within 3.",
              symbols: [
                { symbol: "\\mu", meaning: "The mean (the center of the bell). For sample data you can use $\\bar{x}$ instead." },
                { symbol: "\\sigma", meaning: "The standard deviation. For sample data you can use $s$ instead." },
                { symbol: "\\pm", meaning: "Read \"plus or minus\". $\\mu\\pm1\\sigma$ stands for the two numbers $\\mu-\\sigma$ and $\\mu+\\sigma$, so it names the interval between them." },
                { symbol: "\\approx", meaning: "\"Is approximately equal to\". The percentages are rounded, not exact." },
                { symbol: "\\%", meaning: "Percent: out of 100. 68% means 68 out of every 100 values." },
              ],
              use: "Use it only for data that are roughly bell-shaped, with no strong skew or outliers. It describes where individual data values fall.",
              example: "Scores are normal with mean $\\mu=72$ and $\\sigma=6$. One standard deviation either side gives $72-6=66$ to $72+6=78$, so about 68% of scores are between 66 and 78. Two standard deviations gives $72-12=60$ to $72+12=84$, so about 95% are between 60 and 84.",
              formulaId: "u8.empirical-rule",
            },
            {
              type: "table",
              headers: ["Distance from the mean", "Interval (mean 72, SD 6)", "Share of data inside", "Share outside"],
              rows: [
                ["within 1 SD", "66 to 78", "about 68%", "about 32%"],
                ["within 2 SD", "60 to 84", "about 95%", "about 5%"],
                ["within 3 SD", "54 to 90", "about 99.7%", "about 0.3%"],
              ],
              caption: "The share outside is 100% minus the share inside. Because the bell is symmetric, half of the outside share is in each tail.",
            },
          ],
        },
        {
          id: "z-score",
          title: "How many standard deviations away?",
          blocks: [
            {
              type: "text",
              text: "Often you are given one value and want to know how far it is from the mean in standard deviations. Divide the distance by the size of one standard deviation.",
            },
            {
              type: "equation",
              name: "z-score",
              latex: "z=\\dfrac{x-\\mu}{\\sigma}",
              inWords: "The z-score is the value minus the mean, divided by the standard deviation.",
              symbols: [
                { symbol: "z", meaning: "The z-score: the number of standard deviations the value is from the mean. Positive means above the mean and negative means below." },
                { symbol: "x", meaning: "The data value you are asking about." },
                { symbol: "\\mu", meaning: "The mean." },
                { symbol: "\\sigma", meaning: "The standard deviation, which must be greater than 0. For sample data use $\\bar{x}$ and $s$." },
                { symbol: "x-\\mu", meaning: "The deviation: how far the value is from the mean." },
              ],
              use: "Use it to compare values on different scales, or to place a value on the bell curve so you can use the 68-95-99.7 rule.",
              example: "A score of 84 with $\\mu=72$ and $\\sigma=6$: $z=\\dfrac{84-72}{6}=\\dfrac{12}{6}=2$. So 84 is 2 standard deviations above the mean.",
            },
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: mean, median, mode and range",
          problem: "Five students scored 10, 5, 8, 2 and 5 on a quiz. Find the mean, median, mode and range.",
          steps: [
            { text: "Sort the values first. Sorting makes the median, mode and range easy to read.", math: "2,\\ 5,\\ 5,\\ 8,\\ 10" },
            { text: "Mean: add the values, then divide by how many there are ($n=5$).", math: "\\bar{x}=\\dfrac{2+5+5+8+10}{5}=\\dfrac{30}{5}=6" },
            { text: "Median: $n=5$ is odd, so the median is the value in position $\\frac{5+1}{2}=3$ of the sorted list.", math: "\\text{median}=5" },
            { text: "Mode: the value that appears most often. The 5 appears twice and every other value appears once.", math: "\\text{mode}=5" },
            { text: "Range: largest minus smallest.", math: "\\text{range}=10-2=8" },
          ],
          answer: "Mean 6, median 5, mode 5, range 8.",
        },
        {
          type: "example",
          title: "Medium: an even count and a missing value",
          problem: "Four test scores are 70, 80, 90 and 100. (a) Find the median. (b) What fifth score would make the mean 90?",
          steps: [
            { text: "The scores are already sorted. $n=4$ is even, so no value is in the exact middle. Take the two middle values (80 and 90), add them, and divide by 2.", math: "\\text{median}=\\dfrac{80+90}{2}=\\dfrac{170}{2}=85" },
            { text: "For (b), let the unknown score be $x$. A mean of 90 with 5 scores means the total must be $5\\cdot90$, since the mean is the total divided by the count.", math: "5\\cdot90=450" },
            { text: "The four known scores add to $70+80+90+100=340$. The fifth score must make up the difference.", math: "x=450-340=110" },
          ],
          answer: "(a) The median is 85. (b) The fifth score would need to be 110. Check: $\\dfrac{340+110}{5}=\\dfrac{450}{5}=90$. (A score of 110 is possible only if extra credit is allowed.)",
        },
        {
          type: "example",
          title: "Medium: five-number summary, IQR and outliers",
          problem: "The ten puzzle times (minutes) are 4, 5, 5, 6, 6, 7, 7, 8, 9, 25. Find the five-number summary and the IQR, then decide whether 25 is an outlier.",
          steps: [
            { text: "The data are sorted. The minimum is 4 and the maximum is 25. The median is the average of the 5th and 6th values, which are 6 and 7.", math: "\\text{median}=\\dfrac{6+7}{2}=6.5" },
            { text: "Split into halves. The lower half is the first five values (4, 5, 5, 6, 6) and the upper half is the last five (7, 7, 8, 9, 25). Q1 is the median of the lower half, which is its 3rd value. Q3 is the median of the upper half, which is its 3rd value.", math: "Q_1=5,\\quad Q_3=8" },
            { text: "Subtract to get the IQR.", math: "\\text{IQR}=8-5=3" },
            { text: "Multiply the IQR by 1.5, then build both fences.", math: "1.5\\cdot3=4.5,\\quad 5-4.5=0.5,\\quad 8+4.5=12.5" },
            { text: "Compare: 25 is above the upper fence of 12.5. Every other value is between 0.5 and 12.5.", math: "25>12.5" },
          ],
          answer: "Five-number summary: 4, 5, 6.5, 8, 25. IQR = 3. The fences are 0.5 and 12.5, so 25 is an outlier and it is the only one.",
        },
        {
          type: "example",
          title: "Hard: standard deviation by hand",
          problem: "A population has eight values: 2, 4, 4, 4, 5, 5, 7, 9. Find the population standard deviation. Then find the sample standard deviation if the same values were only a sample.",
          steps: [
            { text: "Find the mean: add the values and divide by 8.", math: "\\mu=\\dfrac{2+4+4+4+5+5+7+9}{8}=\\dfrac{40}{8}=5" },
            { text: "Subtract the mean from each value to get the deviations. They add to 0, which checks the work: $-3-1-1-1+0+0+2+4=0$.", math: "-3,\\ -1,\\ -1,\\ -1,\\ 0,\\ 0,\\ 2,\\ 4" },
            { text: "Square each deviation so that none are negative.", math: "9,\\ 1,\\ 1,\\ 1,\\ 0,\\ 0,\\ 4,\\ 16" },
            { text: "Add the squares.", math: "9+1+1+1+0+0+4+16=32" },
            { text: "These values are the whole population, so divide by $N=8$. This is called the variance. Then take the square root.", math: "\\sigma=\\sqrt{\\dfrac{32}{8}}=\\sqrt{4}=2" },
            { text: "If the same values were a sample, divide by $n-1=7$ instead.", math: "s=\\sqrt{\\dfrac{32}{7}}\\approx\\sqrt{4.571}\\approx2.14" },
          ],
          answer: "Population standard deviation $\\sigma=2$. If the values were a sample, $s\\approx2.14$. The typical value is about 2 units from the mean of 5.",
        },
        {
          type: "example",
          title: "Hard: use the 68-95-99.7 rule",
          problem: "The heights of adult women in a large town are roughly normal with mean 64 inches and standard deviation 3 inches. (a) Between what heights are about 95% of the women? (b) About what percent are taller than 70 inches?",
          steps: [
            { text: "For (a), 95% is within 2 standard deviations of the mean. Find $2\\sigma$ first.", math: "2\\cdot3=6" },
            { text: "Subtract it from the mean and add it to the mean.", math: "64-6=58,\\quad 64+6=70" },
            { text: "For (b), find how far 70 is from the mean in standard deviations.", math: "z=\\dfrac{70-64}{3}=2" },
            { text: "70 is exactly 2 standard deviations above the mean. About 95% lie within 2 standard deviations, so about 5% lie outside, split equally between the two tails.", math: "100\\%-95\\%=5\\%,\\quad \\dfrac{5\\%}{2}=2.5\\%" },
          ],
          answer: "(a) About 95% of the women are between 58 and 70 inches. (b) About 2.5% are taller than 70 inches.",
        },
        {
          type: "try",
          prompt: "Find the mean and the median of 3, 9, 4, 12, 7, 5.",
          hint: "Sort the list first. With six values, the median is the average of the 3rd and 4th.",
          answer: "Sorted: 3, 4, 5, 7, 9, 12. Sum $=3+4+5+7+9+12=40$, so the mean is $\\dfrac{40}{6}\\approx6.67$. The median is $\\dfrac{5+7}{2}=6$.",
        },
        {
          type: "try",
          prompt: "A data set has $Q_1=20$ and $Q_3=36$. Find the IQR and the two fences. Is a value of 65 an outlier?",
          hint: "IQR is $Q_3-Q_1$. Then use $1.5\\cdot\\text{IQR}$ on each side.",
          answer: "$\\text{IQR}=36-20=16$ and $1.5\\cdot16=24$. Lower fence: $20-24=-4$. Upper fence: $36+24=60$. Since $65>60$, the value 65 is an outlier.",
        },
        {
          type: "try",
          prompt: "Find the sample standard deviation of 1, 3, 5. Give the exact value, then round to two decimal places.",
          hint: "The mean is 3. Then use $n-1=2$.",
          answer: "Mean $=\\dfrac{9}{3}=3$. Deviations: $-2,0,2$. Squares: $4,0,4$, which add to $8$. Then $s=\\sqrt{\\dfrac{8}{2}}=\\sqrt4=2$. The exact value is 2.00.",
        },
        {
          type: "try",
          prompt: "Bolt lengths are roughly normal with mean 50 mm and standard deviation 2 mm. What percent of bolts are between 46 mm and 54 mm? What percent are between 48 mm and 52 mm?",
          hint: "Find how many standard deviations 46 and 54 are from 50. Then do the same for 48 and 52.",
          answer: "$46=50-2\\cdot2$ and $54=50+2\\cdot2$, so 46 to 54 is within 2 standard deviations: about 95%. $48=50-2$ and $52=50+2$, so 48 to 52 is within 1 standard deviation: about 68%.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Correct"],
          rows: [
            ["Finding the median without sorting", "The median is the middle of the **sorted** list, not of the list as given.", "Sort first, then count to the middle."],
            ["Taking the middle value when $n$ is even", "With an even count there is no single middle value.", "Average the two middle values."],
            ["Dividing the sum by the number of distinct values", "The mean divides by every data point, repeats included.", "For 2, 5, 5, 8, 10 divide by 5, not 4."],
            ["Saying the mode is the number of times it appears", "The mode is the value, not the count.", "In 2, 5, 5, 8, 10 the mode is 5, not 2."],
            ["Using the mean when there is a strong outlier", "The mean is pulled toward the outlier and stops describing a typical value.", "Use the median and the IQR."],
            ["Skipping the squaring step in standard deviation", "Deviations add to 0, so the average deviation is always 0.", "Square the deviations, add, divide, then take the square root."],
            ["Forgetting the square root at the end", "That gives the variance, which has squared units.", "$s=\\sqrt{\\text{variance}}$"],
            ["Using the 68-95-99.7 rule on any data", "It only works for roughly bell-shaped data.", "Check the shape first. If the data are skewed, do not use it."],
            ["Reading 95% as \"95 values\"", "Percent means out of 100 of the data, whatever the count.", "95% of 1,000 values is $0.95\\cdot1000=950$ values."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "A box plot does not show how many values there are, and a long box does not mean more values. Each quarter of the data (box halves and whiskers) holds about the same number of values, however long it looks. Length shows spread, not count.",
        },
      ],
    },
    {
      id: "in-math-3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Analyzing data (Unit 8):** you describe a data set with a center and a spread. Mr. Gloade's rule is mean and standard deviation when there are no outliers, and median and IQR when there are. You check outliers with the fences from this page and read $\\bar{x}$, $S_x$, $Q_1$, the median and $Q_3$ from the calculator.",
            "**The 68-95 rule (Unit 8):** you write an interval $\\bar{x}\\pm2s$ that holds about 95% of the individual values for bell-shaped data.",
            "**Samples and populations (Unit 8):** the words population, sample, parameter and statistic come back when you judge how a sample was chosen and whether it can speak for a whole group.",
            "**Margin of error (Unit 8):** how much a sample result can differ from the population value. It is built on the idea that results from different samples vary less as the samples get larger.",
            "**Reading statistics in the news:** you decide whether an article's claim is supported, which starts with knowing what the center and spread are really measuring.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Data and variables", "Categorical variables are labels. Numerical variables are numbers you can average.", "Favorite color versus number of pets"],
      ["Population and sample", "A parameter describes a population. A statistic describes a sample.", "$\\mu$ versus $\\bar{x}$; $\\sigma$ versus $s$"],
      ["Mean", "$\\bar{x}=\\dfrac{\\sum x}{n}$. Uses every value, so outliers pull it.", "2, 5, 5, 8, 10 has mean 6"],
      ["Median and mode", "Median is the middle of the sorted list (average the middle two if $n$ is even). Mode is the most frequent value.", "Median 5, mode 5"],
      ["Range", "$\\text{range}=\\max-\\min$. Quick but sensitive to outliers.", "$10-2=8$"],
      ["Outliers and their effect", "Mean and range change a lot. Median and IQR barely change.", "One 25 moved the mean from 6.33 to 8.2"],
      ["Graphs", "Dot plot shows every value, histogram shows counts in bins, box plot shows the five-number summary.", "Min, $Q_1$, median, $Q_3$, max"],
      ["IQR and fences", "$\\text{IQR}=Q_3-Q_1$. Outlier if below $Q_1-1.5\\,\\text{IQR}$ or above $Q_3+1.5\\,\\text{IQR}$.", "Fences 0.5 and 12.5, so 25 is an outlier"],
      ["Standard deviation", "Typical distance from the mean: square the deviations, add, divide by $n-1$ (sample) or $N$ (population), take the square root.", "$\\sigma=2$ for 2, 4, 4, 4, 5, 5, 7, 9"],
      ["Normal distribution", "Symmetric bell shape. About 68%, 95% and 99.7% of values lie within 1, 2 and 3 standard deviations of the mean.", "Mean 72, SD 6: about 95% between 60 and 84"],
      ["z-score", "$z=\\dfrac{x-\\mu}{\\sigma}$ counts standard deviations from the mean.", "$\\dfrac{84-72}{6}=2$"],
    ],
    caption: "Use the median and IQR when the data are skewed or have outliers. Use the mean and standard deviation when the data are roughly symmetric.",
  },
};
