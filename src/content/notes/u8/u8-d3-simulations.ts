import type { TopicNotes } from "@/lib/content/notes-types";

const DOT_DATA = [12, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19];

export const notes: TopicNotes = {
  id: "u8-d3-simulations",
  unitId: "u8",
  title: "Simulations",
  subtitle: "How to imitate a random process with random numbers, and what the results tell you.",
  bigIdea:
    "A **simulation** uses random numbers to imitate a chance process (a die, a free throw, a day of rain) many times, so you can estimate a probability without doing the real thing. You give each outcome a share of the numbers that matches its probability, generate many trials, and count how often the event happens. The fraction of trials where it happens estimates the true probability, and comparing a real result to the simulated results shows whether that result is unusual.",
  before: ["f-fractions", "f-statistics-basics", "u8-d2-margin-of-error"],
  videos: [
    {
      youtubeId: "ihTpK6dXSas",
      title: "Law of Large Numbers",
      seconds: 374,
      why: "Shows why results settle closer to the true value as you repeat a chance process more times. Watch it with the section **Simulated probability and why more trials help**, in the part called **More trials, better estimate**.",
    },
    {
      youtubeId: "oHm1E6ARoLU",
      title: "GED Math - Probability",
      seconds: 223,
      why: "A short introduction to probability. Watch it for the word **Probability** in the section **What a simulation is and why you use one**. It does not show the calculator steps, which are in the notes below.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a simulation is and why you use one",
      blocks: [
        {
          type: "text",
          text: "Some questions are about chance. How often will a hitter get a hit? How likely is rain on a day with a 40% forecast? The best way to find out is to try it for real, many times. Often that is too slow, too costly, or impossible to repeat.",
        },
        {
          type: "term",
          term: "Outcome",
          meaning: "One possible result of a chance process.",
          example: "Rolling a die has 6 outcomes: 1, 2, 3, 4, 5 and 6.",
        },
        {
          type: "term",
          term: "Event",
          meaning: "The outcome (or group of outcomes) you are watching for.",
          example: "\"Roll a number 4 or less\" is an event. It is made of 4 outcomes: 1, 2, 3 and 4.",
        },
        {
          type: "term",
          term: "Fair",
          meaning: "Every outcome is equally likely.",
          example: "A fair die lands on each of its 6 faces equally often.",
        },
        {
          type: "term",
          term: "Random",
          meaning: "Each outcome is decided by chance, so you cannot predict one result, even though you may know how often each outcome happens over many tries.",
          example: "You cannot predict one roll of a die, but over many rolls each face comes up about the same number of times.",
        },
        {
          type: "term",
          term: "Probability",
          meaning: "A number from 0 to 1 (or 0% to 100%) that says how likely an outcome is. It equals the number of ways the outcome can happen divided by the number of equally likely outcomes.",
          example: "A fair die has 6 equally likely faces and 1 of them is a four, so the probability of a four is $\\tfrac16\\approx0.167=16.7\\%$.",
        },
        {
          type: "term",
          term: "Simulation",
          meaning: "Using random numbers, usually on a calculator or computer, to imitate a random process many times.",
          example: "Instead of rolling a real die 1,000 times, you ask the calculator for 1,000 random whole numbers from 1 to 6.",
        },
        {
          type: "term",
          term: "Trial",
          meaning: "One run of the process you are imitating.",
          example: "One roll of a die is one trial. One game of 20 free throws can also be one trial, if the game is the thing you are counting.",
        },
        {
          type: "text",
          text: "Mr. Gloade's reasons to simulate:\n\n- The real experiment is **impractical** (you cannot rain on 1,000 identical days).\n- It would cost too much **money**.\n- It would take too much **time** or effort.\n\nThe one rule that makes a simulation trustworthy: **every outcome must get the same chance in the simulation that it has in real life.**",
        },
      ],
    },
    {
      id: "words",
      title: "The words and the tool",
      blocks: [
        {
          type: "text",
          text: "A calculator cannot flip a coin, but it can pick a random whole number. The calculator in this course is the **TI-84**, a graphing calculator. This section defines the pieces you need.",
        },
        {
          type: "term",
          term: "Digit (in this page)",
          meaning: "One of the whole numbers the calculator can pick. We assign these numbers to outcomes, so we call them digits here.",
          example: "With randInt(1,10), the digits are 1, 2, 3, 4, 5, 6, 7, 8, 9 and 10.",
        },
        {
          type: "term",
          term: "Integer",
          meaning: "A whole number: $\\dots,-2,-1,0,1,2,\\dots$ with no fractions or decimals.",
          example: "3 and 10 are integers. 2.5 is not.",
        },
        {
          type: "term",
          term: "randInt command",
          meaning: "The TI-84 command that returns random integers between a lower and an upper number, **including both ends**. Every integer in that range is equally likely each time.",
          example: "randInt(1,6,1) gives one random whole number from 1 to 6, like one roll of a die.",
        },
        {
          type: "term",
          term: "List",
          meaning: "A column of numbers stored on the calculator. L1 is the first list. A list holds all the trials from one run.",
          example: "After randInt(1,6,10) is stored in L1, L1 holds ten numbers, one per roll.",
        },
        {
          type: "term",
          term: "Simulated probability",
          meaning: "The fraction of your trials in which the event happened. It is an **estimate** of the true probability.",
          example: "A 25% event happens in 12 of 40 trials. The simulated probability is $\\tfrac{12}{40}=0.30$.",
        },
        {
          type: "term",
          term: "Theoretical (true) probability",
          meaning: "The probability worked out from how the process really is, not from a run of trials.",
          example: "For a fair die the theoretical probability of a six is $\\tfrac16$.",
        },
      ],
      subsections: [
        {
          id: "randint-format",
          title: "How to use randInt on the TI-84",
          blocks: [
            {
              type: "text",
              text: "The format has three numbers in this order: **randInt(lower, upper, number of trials)**. Read it as \"from lower to upper, this many times.\"\n\n- Find it with **MATH**, scroll right to **PRB**, choose **5:randInt(**.\n- One die roll: **randInt(1,6,1)**.\n- Ten die rolls into a list: press **STAT**, choose **Edit**, move the cursor onto the heading **L1**, type **randInt(1,6,10)**, press **ENTER**.\n- Count how many times a value appears: press **2nd STAT**, move to **MATH**, choose **5:sum(**, then type **L1=3** (the symbol **L1** is **2nd 1**) and close the bracket. **sum(L1=3)** counts the 3s.\n- Count a range: **sum(L1<=4)** counts every trial that came out 4 or less. The symbol **<=** means \"is less than or equal to\" (on the calculator: **2nd MATH**, then **TEST**, then **6:<=**). The symbol **=** inside sum( asks \"is it equal to?\" and is also found in **2nd MATH, TEST**.",
            },
            {
              type: "callout",
              tone: "why",
              text: "**sum(L1=3)** works because the calculator checks each number in L1 and gives 1 when it is true and 0 when it is false. Adding up those 1s and 0s counts how many trials were true.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Keep the order and keep all three numbers. randInt(1,6,10) is ten rolls of a die. randInt(10,1,6) is not what you want, and leaving out the last number gives only one value.",
            },
          ],
        },
      ],
    },
    {
      id: "picture-digits",
      title: "Assigning digits: the picture first",
      blocks: [
        {
          type: "text",
          text: "randInt makes every integer in its range equally likely. You control the probabilities by deciding how many of those integers stand for each outcome.\n\nTake a hitter who gets a hit 30% of the time. Use the ten digits 1 to 10. Three of the ten digits is 30%, so give three digits to a hit and the other seven to no hit.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Outcome", "Probability", "Digits from 1 to 10", "Command piece"],
              rows: [
                ["Hit", "30%", "1, 2, 3", "L1<=3"],
                ["No hit", "70%", "4, 5, 6, 7, 8, 9, 10", "L1>=4"],
              ],
              caption: "3 of 10 digits means a 3/10 = 30% chance.",
            },
          },
        },
        {
          type: "list",
          items: [
            "Each outcome gets its **own** digits. No digit is used for two outcomes.",
            "Use **every** digit in the range. Here that is 3 + 7 = 10 digits.",
            "Pick a total that makes the probability a clean fraction: 10 for 30%, 5 for 40%, 20 for 85%, 100 for 37%.",
          ],
        },
      ],
      subsections: [
        {
          id: "digit-equation",
          title: "The digit rule as an equation",
          blocks: [
            {
              type: "equation",
              name: "Assigning digits to outcomes",
              latex: "\\frac{\\text{digits assigned to the outcome}}{\\text{total digits}}=P(\\text{outcome})",
              inWords: "The number of digits you give an outcome, divided by the total number of digits, must equal the probability of that outcome.",
              symbols: [
                { symbol: "\\text{digits assigned to the outcome}", meaning: "how many of the integers from randInt's range stand for this outcome." },
                { symbol: "\\text{total digits}", meaning: "how many integers randInt can return. For randInt(low, high), that is $\\text{high}-\\text{low}+1$ because both ends count." },
                { symbol: "P(\\text{outcome})", meaning: "the probability of the outcome, written $P(\\ldots)$. It is a fraction, decimal or percent." },
                { symbol: "\\dfrac{\\ }{\\ }", meaning: "the fraction bar, which means divide." },
              ],
              use: "Use it to set up randInt(low, high, trials). Each integer must be equally likely, so the digit counts must match the probabilities exactly. For a process whose outcomes are not equally likely (like the sum of two dice), you need several draws combined, not one draw.",
              example: "A 30% event with 10 digits: $\\tfrac{d}{10}=0.30$, so $d=0.30\\times10=3$ digits. With randInt(1,10), the total is $10-1+1=10$.",
            },
            {
              type: "equation",
              name: "Number of digits to assign",
              latex: "d=P(\\text{outcome})\\times\\text{total digits}",
              inWords: "The number of digits to give an outcome equals its probability (as a decimal) times the total number of digits.",
              symbols: [
                { symbol: "d", meaning: "the number of digits to assign to the outcome. It must be a whole number." },
                { symbol: "P(\\text{outcome})", meaning: "the probability of the outcome as a decimal. Change a percent to a decimal by dividing by 100, so 40% is 0.40." },
                { symbol: "\\text{total digits}", meaning: "how many integers randInt can return." },
                { symbol: "\\times", meaning: "multiply." },
              ],
              use: "Use it when you know the probability and need to know how many digits to give. If $d$ is not a whole number, pick a different total (for example 100 instead of 10).",
              example: "A 40% event with 5 digits: $d=0.40\\times5=2$ digits.",
              formulaId: "u8.digit-assignment",
            },
          ],
        },
      ],
    },
    {
      id: "estimating",
      title: "Simulated probability and why more trials help",
      blocks: [
        {
          type: "text",
          text: "Once the trials are in a list and you have counted the event, you divide. Mr. Gloade writes it as a fraction first, then a percent.",
        },
        {
          type: "equation",
          name: "Simulated probability",
          latex: "P_{\\text{sim}}=\\frac{\\text{trials with the event}}{\\text{total trials}}",
          inWords: "The simulated probability equals the number of trials in which the event happened, divided by the total number of trials.",
          symbols: [
            { symbol: "P_{\\text{sim}}", meaning: "the simulated probability: your estimate of the true probability. The small word \"sim\" is a subscript that labels it as coming from the simulation." },
            { symbol: "\\text{trials with the event}", meaning: "the count you got from sum(...), the number of trials where the thing you track happened." },
            { symbol: "\\text{total trials}", meaning: "the number of trials you ran, the third number in randInt." },
            { symbol: "\\dfrac{\\ }{\\ }", meaning: "the fraction bar, meaning divide." },
          ],
          use: "Use it after counting. The bottom number is the **number of trials**, never the number of successes. Multiply the decimal by 100 to get a percent.",
          example: "In 40 simulated games a 25% event happened 12 times: $\\tfrac{12}{40}=12\\div40=0.30=30\\%$. That is near 25%, not equal to it, which is normal for 40 trials.",
          formulaId: "u8.simulated-probability",
        },
        {
          type: "text",
          text: "**Tables of counts and percents.** You can count every digit at once and divide each count by the trials. Here is an example of 250 simulated rolls of a fair die (the counts are an illustration of what a run can look like, not a real calculator run):",
        },
        {
          type: "table",
          headers: ["Face", "1", "2", "3", "4", "5", "6", "Total"],
          rows: [
            ["Count", "38", "45", "41", "43", "40", "43", "250"],
            ["Percent (count / 250)", "15.2%", "18.0%", "16.4%", "17.2%", "16.0%", "17.2%", "100%"],
          ],
          caption: "Every face is near 16.7% but none is exact. Check: 38 + 45 + 41 + 43 + 40 + 43 = 250.",
        },
        {
          type: "equation",
          name: "Expected count",
          latex: "\\text{expected count}=P\\times\\text{trials}",
          inWords: "The count you expect equals the probability times the number of trials.",
          symbols: [
            { symbol: "\\text{expected count}", meaning: "the average number of times the event happens over many runs. One run can be above or below it." },
            { symbol: "P", meaning: "the true probability of the event, as a decimal." },
            { symbol: "\\text{trials}", meaning: "how many trials you run." },
            { symbol: "\\times", meaning: "multiply." },
          ],
          use: "Use it to know roughly what count to expect, so you can tell if your run is close.",
          example: "A 40% rain chance over 30 days: $0.40\\times30=12$ rainy days expected.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Divide by the **total trials**, not by the successes. If 4 of 10 rolls were sixes, the answer is $\\tfrac{4}{10}=40\\%$, not $\\tfrac{10}{4}$.",
        },
      ],
      subsections: [
        {
          id: "more-trials",
          title: "More trials, better estimate",
          blocks: [
            {
              type: "text",
              text: "Suppose you roll a die and want the chance of a six. The true value is $\\tfrac16=0.1666\\ldots$, which rounds to **16.7%** (rounding 0.1666... to the nearest tenth of a percent gives 16.7, not 16.6, because the next digit 6 is 5 or more).\n\n- With **10** rolls you might get 4 sixes: $\\tfrac4{10}=40\\%$. That is far away.\n- With **100** rolls you might get 19 sixes: $\\tfrac{19}{100}=19\\%$. Closer.\n- With **999** rolls you land very near 16.7%.",
            },
            {
              type: "term",
              term: "Law of large numbers",
              meaning: "As the number of trials gets larger, the simulated probability tends to get closer to the true probability.",
              example: "Ten rolls can give 40% sixes. Thousands of rolls give about 16.7%.",
            },
            {
              type: "visual",
              visual: {
                kind: "margin-of-error-simulator",
                props: { p: 0.3, n: 50 },
                caption: "Each dot is one simulated run. More trials per run means a tighter cluster around the true probability of 0.3.",
              },
            },
            {
              type: "callout",
              tone: "why",
              text: "A few trials can be lopsided by luck, like three heads in a row. Many trials mix lucky and unlucky stretches, so the luck cancels out and the share settles near the true probability. A run never matches exactly, and a second run gives a different answer. That is normal variation, not an error.",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: design a simulation",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Name the event and its probability** as a fraction or percent.",
            "**Choose the digits.** Pick a total that makes the probability a clean fraction, then give each outcome its own digits.",
            "**Write the command:** randInt(lower, upper, number of trials).",
            "**Count the event** with sum(L1=k) for one digit, or sum(L1<=k) for a group of low digits.",
            "**Divide** the count by the number of trials, then change it to a percent.",
            "**Say what it means,** and that another run would give a different count.",
          ],
        },
        {
          type: "text",
          text: "A group of digits starting at 1 is easiest to count with <=. If a hit is 1, 2, 3, then sum(L1<=3) counts hits.",
        },
      ],
      subsections: [
        {
          id: "two-dice",
          title: "A special case: the sum of two dice",
          blocks: [
            {
              type: "text",
              text: "It is tempting to use randInt(2,12,n) for the sum of two dice, because the sums run from 2 to 12. That is wrong. randInt makes every integer in its range equally likely, but the sums of two dice are **not** equally likely. Count the ways to make each sum out of the 36 equally likely pairs of faces (6 faces times 6 faces = 36):",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Sum", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
                  rows: [["Ways out of 36", "1", "2", "3", "4", "5", "6", "5", "4", "3", "2", "1"]],
                  caption: "Two dice: 7 has six ways, but 2 and 12 have one each. The ways add up to 36.",
                },
              },
            },
            {
              type: "text",
              text: "So the true chance of a 7 is $\\tfrac{6}{36}=\\tfrac16\\approx16.7\\%$, but randInt(2,12) would give each sum $\\tfrac1{11}\\approx9.1\\%$.\n\n**The fix:** simulate each die by itself, then add. In the list editor (**STAT**, **Edit**), move the cursor onto the heading **L1** and type randInt(1,6,100), then **ENTER**. Do the same for **L2**. Then move onto the heading **L3**, type **L1+L2**, and press **ENTER**. Each row of L3 is now the sum of one pair of dice. Count sevens with sum(L3=7). For five dice once, use sum(randInt(1,6,5)).",
            },
            {
              type: "table",
              headers: ["Model", "What it assumes", "Chance of a sum of 7", "Correct?"],
              rows: [
                ["randInt(2,12,100)", "All 11 sums are equally likely", "$\\tfrac1{11}\\approx9.1\\%$", "No"],
                ["randInt(1,6,100) + randInt(1,6,100)", "Each die is fair, sums come from adding", "$\\tfrac6{36}\\approx16.7\\%$", "Yes"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "term",
          term: "Dot plot",
          meaning: "A picture where each result is one dot above a number line. A tall stack of dots means that result happened many times.",
          example: "In the dot plot below, one dot is one simulated game, and its position is the number of shots made in that game.",
        },
        {
          type: "example",
          title: "Set up a simple simulation",
          problem: "A basketball player makes 70% of her free throws. Describe a simulation of 15 free throws on the TI-84. Then find the simulated probability if the count of makes is 11.",
          steps: [
            { text: "Choose ten digits, because 70% is 7 out of 10. Assign 1 to 7 to a make and 8 to 10 to a miss. Check the digit rule: 7 digits out of 10 is the probability.", math: "\\frac{7}{10}=0.70=70\\%" },
            { text: "Write the command. We need 15 shots, so the third number is 15.", math: "\\text{randInt}(1,10,15)" },
            { text: "Store it in L1 and count the makes. Makes are the digits 1 to 7, which are all digits 7 or lower.", math: "\\text{sum}(L1\\le7)" },
            { text: "Suppose the calculator shows 11. Divide the count by the number of trials, 15, because the probability is the share of trials where the event happened.", math: "\\frac{11}{15}=11\\div15=0.7333\\ldots\\approx73.3\\%" },
          ],
          answer: "randInt(1,10,15), digits 1 to 7 = make. A count of 11 gives 11/15, about 73.3%, which is close to 70%.",
        },
        {
          type: "example",
          title: "Assign digits, then explain the gap",
          problem: "The forecast says there is a 40% chance of rain each day. Design a simulation of 30 days. It shows rain on 13 of the 30 days. What is the simulated probability, and why is it not exactly 40%?",
          steps: [
            { text: "Turn 40% into a fraction. $40\\%=\\tfrac{40}{100}=\\tfrac25$. So five digits are enough: 2 of them stand for rain.", math: "\\frac{2}{5}=0.40=40\\%" },
            { text: "Assign 1 and 2 to rain and 3, 4, 5 to no rain. That uses all 5 digits and none overlap. Then generate 30 days.", math: "\\text{randInt}(1,5,30)" },
            { text: "Count rainy days with sum(L1<=2). It returns 13. Divide by the 30 trials.", math: "\\frac{13}{30}=13\\div30=0.4333\\ldots\\approx43.3\\%" },
            { text: "Compare with 40%. The true expected count is $0.40\\times30=12$ days, and we got 13. Only 30 trials were run, so a gap like this is normal. A new run would give a different count, and many more trials would settle closer to 40%." },
          ],
          answer: "randInt(1,5,30) with 1 and 2 = rain. The simulated probability is 13/30, about 43.3%. It differs from 40% because 30 trials is a small run and results vary.",
        },
        {
          type: "example",
          title: "Three outcomes: the baseball scenario",
          problem: "A hitter has a 1/10 chance of a home run, a 3/10 chance of a hit that is not a home run, and a 6/10 chance of no hit. Design a simulation of 500 at-bats, and say how to count (a) home runs and (b) all hits including home runs. About how many of each should you expect?",
          steps: [
            { text: "Check the probabilities add to 1, since these are all the outcomes: $\\tfrac1{10}+\\tfrac3{10}+\\tfrac6{10}=\\tfrac{10}{10}=1$. Use ten digits.", math: "\\frac{1}{10}+\\frac{3}{10}+\\frac{6}{10}=1" },
            { text: "Give each outcome its own digits in proportion: 1 digit for a home run, 3 for a non-home-run hit, 6 for no hit. So 1 = home run, 2 to 4 = hit, 5 to 10 = no hit.", math: "1+3+6=10\\text{ digits}" },
            { text: "Generate the 500 at-bats.", math: "\\text{randInt}(1,10,500)" },
            { text: "Count home runs with sum(L1=1). Count all hits with sum(L1<=4), because digits 1 to 4 are the home run plus the other hits. Do not combine the two with \"and\": one at-bat cannot be a home run and a different kind of hit at once, so that count would always be 0." },
            { text: "Expected counts: use the Expected count equation above, $P\\times\\text{trials}$, which is the average count. Multiply each probability by the number of trials.", math: "0.10\\times500=50,\\quad 0.40\\times500=200" },
          ],
          answer: "randInt(1,10,500) with 1 = home run, 2 to 4 = hit, 5 to 10 = no hit. Home runs: sum(L1=1), about 50. All hits: sum(L1<=4), about 200. Real runs will vary around these.",
        },
        {
          type: "example",
          title: "Use a simulation to judge an unusual result",
          problem: "A player claims she makes 80% of her free throws. In one game she makes 11 of 20. A simulation of 50 games of 20 shots (80% each) gave the dot plot in the picture below. The lowest result was 12 makes. Is 11 of 20 consistent with her claim?",
          steps: [
            { text: "Set up the model of her claim. Four of five digits is 80%, so use randInt(1,5,20) with 1 to 4 = make. One run of 20 numbers is one simulated game. Repeat for 50 games, and record the makes in each game.", math: "\\frac{4}{5}=0.80" },
            { text: "Look at the dot plot. Each dot is one simulated game. Count games with 11 or fewer makes. The lowest was 12, so there are none.", math: "\\frac{0}{50}=0" },
            { text: "Compare with the usual cutoff. A result is called **unusual** if it happens in less than about 5% of simulated trials. $0\\%<5\\%$, so 11 makes would be unusual if she really made 80%." },
            { text: "Conclude carefully. This game is **evidence** that her true rate is below 80%. It does not **prove** it, because one game is a small sample and 50 simulated games give a rough estimate. A longer simulation would be more precise." },
          ],
          answer: "No, it is not consistent. Under an 80% claim, 11 or fewer makes happened in 0 of 50 simulated games, so the result is unusual and suggests she makes fewer than 80% of her shots.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "stat",
              chart: "dot",
              data: DOT_DATA,
              xLabel: "Free throws made out of 20 (50 simulated games, p = 0.8)",
              caption: "None of the 50 simulated games had 11 or fewer makes.",
            },
          },
        },
      ],
    },
    {
      id: "unusual",
      title: "Deciding whether a result is unusual",
      blocks: [
        {
          type: "text",
          text: "A simulation shows you what **chance alone** would do if a claim is true. You then see where the real result falls.",
        },
        {
          type: "term",
          term: "Unusual result",
          meaning: "A result that happens rarely in the simulation. A common cutoff is **less than 5%** of the simulated trials.",
          example: "If 1 of 50 simulated games is as extreme as the real game, that is 2%, which is under 5%.",
        },
        {
          type: "list",
          items: [
            "**Simulate** the claim many times.",
            "**Find the share** of simulated runs as extreme as the real result. \"As extreme\" means as far from what the claim predicts, or farther. For 11 makes when 80% predicts 16, it means 11 or fewer.",
            "If that share is **below about 5%**, the result is unusual, and the claim is doubtful.",
            "If it is **well above 5%**, chance alone explains the result, and you have no evidence against the claim.",
          ],
        },
        {
          type: "table",
          headers: ["Share of simulated runs as extreme as the real result", "Verdict", "Plain meaning"],
          rows: [
            ["Under 5%", "Unusual", "Chance alone rarely does this. The claim is doubtful."],
            ["About 5% or more", "Not unusual", "Chance alone can easily do this. Nothing is shown."],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Exact math agrees with the picture here. For a true 80% shooter, the chance of 11 or fewer makes out of 20 is about 1.0%, under 5%. A simulation estimates this without the heavy calculation.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and how this shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Expecting a short run to land exactly on the true probability", "Few trials vary a lot", "Expect a result near it, and run more trials for a better estimate"],
            ["Using randInt(2,12) for the sum of two dice", "It makes every sum equally likely", "Add two lists of randInt(1,6,n)"],
            ["Giving the wrong number of digits to an outcome", "Digits over total must equal the probability", "Choose a clean total, then multiply probability by total"],
            ["Mixing up the order of randInt's numbers or leaving off the trial count", "The command needs (lower, upper, trials)", "Say \"from lower to upper, how many times\""],
            ["Dividing by the successes", "The share is out of all trials", "Write (times) over (trials)"],
            ["Deciding a run is wrong because a classmate's differs", "Each run is a different random sample", "Compare the probabilities, which should be similar, not the counts"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Mr. Gloade's posted answer key uses randInt(2,12,10) for the sum of two dice and randInt(5,30,1) for one roll of five dice. Both treat every sum as equally likely, which is wrong. Use sum(randInt(1,6,5)) for five dice, and two added lists for two dice. Five dice give sums from 5 to 30, since the smallest is $5\\times1=5$ and the largest is $5\\times6=30$. The key also shows 1/6 as 16.6%. It is $0.1666\\ldots\\approx16.7\\%$.",
        },
        {
          type: "text",
          text: "On Mr. Gloade's tests and the EOC expect these tasks:\n\n- Write the **digit assignment** and the randInt command for a probability like 30%, 40% or 1/10.\n- Name what **sum(L1=k)** counts and compute the simulated probability as a fraction and a percent.\n- Explain why results change from run to run, and why more trials help.\n- Say whether a real result is **unusual** using a simulated dot plot or table.\n- Spot a flawed model, like randInt(2,12) for two dice.",
        },
      ],
    },
    {
      id: "practice",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: "A game spinner lands on red 20% of the time. Using randInt(1,5,50), how many digits do you assign to red, and what command counts the reds if red is the digit 1?",
          hint: "Use the digit rule: $d=P\\times\\text{total}$ with total 5. For one digit, use sum(L1=1).",
          answer: "$d=0.20\\times5=1$ digit. Red is 1, and sum(L1=1) counts the reds out of the 50 trials.",
        },
        {
          type: "try",
          prompt: "A 9-sided die is simulated with randInt(1,9,20). What is the true probability of rolling a 4? If 4 appears 3 times in the 20 trials, what is the simulated probability?",
          hint: "The true probability is 1 out of 9 digits. The simulated one is count over trials.",
          answer: "True: $\\tfrac19\\approx0.111=11.1\\%$. Simulated: $\\tfrac{3}{20}=0.15=15\\%$. They differ because 20 trials is small.",
        },
        {
          type: "try",
          prompt: "A player makes 60% of her shots. In 40 simulated games the event \"made at least 20 of 30\" happened 12 times. What is the simulated probability?",
          hint: "Divide the count by the number of simulated games, not by 30.",
          answer: "$\\tfrac{12}{40}=0.30=30\\%$. The 40 simulated games are the trials.",
        },
        {
          type: "try",
          prompt: "Why is randInt(2,12,100) not a good simulation of the sum of two dice, and what should you do instead?",
          hint: "Think about how many ways each sum can happen.",
          answer: "It makes all 11 sums equally likely, but 7 has 6 ways out of 36 and 2 has only 1. Use L1 = randInt(1,6,100), L2 = randInt(1,6,100), and L3 = L1 + L2.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or command", "Key point"],
    rows: [
      ["Simulation", "Random numbers imitate a chance process", "Use when the real experiment is impractical, costly or slow"],
      ["randInt", "randInt(lower, upper, trials)", "Both ends included, every integer equally likely"],
      ["Digit assignment", "$\\tfrac{\\text{digits}}{\\text{total}}=P(\\text{outcome})$", "Each outcome gets its own digits, none overlap, all digits used"],
      ["Counting", "sum(L1=k) or sum(L1<=k)", "Counts the trials where the test is true"],
      ["Simulated probability", "$P_{\\text{sim}}=\\tfrac{\\text{times}}{\\text{trials}}$", "Divide by trials, then write as a percent"],
      ["More trials", "Law of large numbers", "Estimates settle near the true probability. One run never matches exactly"],
      ["Digits to assign", "$d=P\\times\\text{total digits}$", "Round-number totals (5, 10, 20, 100) keep $d$ a whole number"],
      ["Expected count", "$P\\times\\text{trials}$", "The average count. A single run lands near it, not on it"],
      ["Sum of two dice", "randInt(1,6,n) + randInt(1,6,n)", "Not randInt(2,12). Sums are not equally likely"],
      ["Unusual result", "Share of runs as extreme as the real result", "Under about 5% means unusual, and the claim is doubtful"],
    ],
    caption: "Every equation and command from this page.",
  },
  practice: ["u8.simulations.assign", "u8.simulations.design", "u8.simulations.estimate", "u8.simulations.unusual"],
};
