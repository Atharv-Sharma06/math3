import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u8-d3-simulations",
  objectives: [
    "I can explain when and why we use a simulation instead of a real experiment.",
    "I can assign digits to outcomes in proportion to their probabilities and write the matching randInt command.",
    "I can count outcomes with sum(L1=k) and compute a simulated probability as times divided by trials.",
    "I can explain why more trials give estimates closer to the true probability, and why one run never matches exactly.",
    "I can use a simulation to decide whether an observed result is unusual.",
  ],
  intuition:
    "When a real experiment is too slow, costly or impossible, we can imitate it with random numbers. Each outcome gets a share of the numbers that matches its probability, we generate many random trials, and count how often the event happens. The fraction of trials that succeed estimates the true probability, and comparing a real result to the simulated results tells us whether that result is surprising.",
  vocabulary: [
    { term: "Simulation", definition: "Using random numbers (usually on a calculator or computer) to imitate a random process many times." },
    { term: "Trial", definition: "One run of the simulated process, like one set of 20 free throws." },
    { term: "randInt(low, high, n)", definition: "TI-84 command that returns $n$ random integers from low to high, each equally likely. Found in MATH, PRB, 5." },
    { term: "Simulated probability", definition: "(number of trials with the event) divided by (total trials)." },
    { term: "Law of large numbers", definition: "As the number of trials grows, the simulated probability gets closer to the true probability." },
    { term: "Unusual result", definition: "A result that happens rarely in the simulation (a common cutoff is less than 5% of the time)." },
  ],
  formulaIds: ["u8.simulated-probability", "u8.digit-assignment"],
  sections: [
    {
      id: "why",
      title: "Why simulate?",
      body:
        "A simulation lets you run a random process many times without doing it for real. Use one when the real thing would take too long, cost too much or cannot be repeated.\n\nThe key rule: the simulation must give every outcome the same chance it has in real life.",
    },
    {
      id: "assign",
      title: "Assign digits in proportion to probability",
      body:
        "randInt makes every integer in its range equally likely, so you control probabilities by how many numbers you give each outcome.\n\nSuppose a hitter gets a hit 30% of the time. Use ten digits, 1 to 10. Give three digits to a hit (3 out of 10 is 30%) and the other seven to no hit. Each outcome gets its OWN digits, and none overlap.",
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
      id: "randint",
      title: "The randInt command on the TI-84",
      body:
        "Press MATH, scroll to PRB, and choose 5:randInt(. The format is **randInt(lower, upper, number of trials)**.\n\n- One die roll: randInt(1,6,1).\n- Ten rolls stored in a list: STAT, Edit, highlight L1, then type randInt(1,6,10) and ENTER.\n- Count a value: 2nd STAT, MATH, 5:sum( then 2nd 1 for L1. For example, sum(L1=3) counts the 3s.\n- Count a range: sum(L1<=4) counts every trial that came out 4 or less.",
      callout: { tone: "warning", text: "Do not forget the third number, or mix up the order. randInt(1,6,10) is ten rolls. randInt(10,1,6) is not." },
    },
    {
      id: "estimate",
      title: "Simulated probability and many trials",
      body:
        "The simulated probability is $\\dfrac{\\text{times the event happened}}{\\text{number of trials}}$. Ten rolls of a die might give 4 sixes (40%), and 999 rolls will land much closer to the true $\\frac16\\approx 16.7\\%$.\n\nRun the simulator and compare a small $n$ with a large $n$. Small samples wander. Large ones settle down.",
      visual: { kind: "margin-of-error-simulator", props: { p: 0.3, n: 50 }, caption: "Each dot is one simulated run. More trials per run means a tighter cluster around the true probability." },
      callout: { tone: "note", text: "A different run gives a different answer. That is not an error: it is the natural variation you saw with margin of error." },
    },
    {
      id: "sums",
      title: "Sums of several dice",
      body:
        "A sum of two dice is not equally likely: only one way gives 2 but six ways give 7. So randInt(2,12) is the wrong model, because it makes every sum from 2 to 12 equally likely (1 in 11).\n\nSimulate each die separately and add: put randInt(1,6,100) in L1 and again in L2, then L3 = L1 + L2. For five dice once, use sum(randInt(1,6,5)).",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Sum", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
          rows: [["Ways out of 36", "1", "2", "3", "4", "5", "6", "5", "4", "3", "2", "1"]],
          caption: "Two dice: 7 has six ways, but 2 and 12 have one each.",
        },
      },
    },
    {
      id: "unusual",
      title: "Is a result unusual?",
      body:
        "Suppose a player says she makes 80% of her free throws, and then makes only 11 of 20 in a game. Is that believable?\n\nSimulate many games of 20 shots using the 80% claim (randInt(1,5,20), with 1 to 4 meaning a make), record the makes in each game, and see how often a result as low as 11 shows up. In 50 simulated games, the lowest was 12 makes.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "stat",
          chart: "dot",
          data: [12, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19],
          xLabel: "Free throws made out of 20 (50 simulated games, p = 0.8)",
          caption: "None of the 50 simulated games had 11 or fewer makes.",
        },
      },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Set up a simple simulation",
      difficulty: 1,
      problem: "A basketball player makes 70% of her free throws. Describe how to simulate 15 free throws on the TI-84, and find the simulated probability if the count of makes is 11.",
      steps: [
        { text: "Ten digits make 70% easy: 7 of the 10 digits is 70%. Assign 1 to 7 as a make and 8 to 10 as a miss.", math: "\\frac{7}{10}=70\\%" },
        { text: "Generate the shots.", math: "\\text{randInt}(1,10,15)" },
        { text: "Count the makes by entering sum(L1<=7) after storing the numbers in L1." },
        { text: "If the count is 11 of 15 trials, the simulated probability is times over trials.", math: "\\frac{11}{15}\\approx 0.733=73.3\\%" },
      ],
      answer: "randInt(1,10,15) with 1 to 7 = make. A count of 11 gives 11/15, about 73.3%.",
    },
    {
      id: "e2",
      title: "Assign digits, then count",
      difficulty: 2,
      problem: "The forecast says there is a 40% chance of rain each day. Design a simulation of 30 days. The simulation shows rain on 13 of the 30 days. What is the simulated probability, and why is it not exactly 40%?",
      steps: [
        { text: "40% is 2 out of 5, so five digits are enough. Assign 1 and 2 as rain, and 3, 4, 5 as no rain.", math: "\\frac{2}{5}=40\\%" },
        { text: "Generate 30 days.", math: "\\text{randInt}(1,5,30)" },
        { text: "Count the rainy days with sum(L1<=2). Suppose it returns 13.", math: "\\frac{13}{30}\\approx 0.433=43.3\\%" },
        { text: "It is not exactly 40% because only 30 random trials were run. A short run varies, and a new run would give a different count. With many more trials the result would settle closer to 40%." },
      ],
      answer: "randInt(1,5,30) with 1 and 2 = rain. The simulated probability is 13/30, about 43.3%, close to 40% but not equal because of random variation with only 30 trials.",
    },
    {
      id: "e3",
      title: "Simulating the sum of two dice",
      difficulty: 3,
      problem: "A student wants to estimate the probability of rolling a sum of 7 with two dice and suggests using randInt(2,12,100). What is wrong with that, and what should she do?",
      steps: [
        { text: "randInt(2,12,100) makes each of the 11 sums equally likely. That means a sum of 7 would come up about 1/11, or 9.1% of the time.", math: "\\frac{1}{11}\\approx 9.1\\%" },
        { text: "But with real dice there are 6 ways to make 7 out of 36 equally likely rolls, so the true chance is larger.", math: "\\frac{6}{36}=\\frac16\\approx 16.7\\%" },
        { text: "The fix: simulate each die. Put randInt(1,6,100) in L1 and randInt(1,6,100) in L2, then let L3 = L1 + L2." },
        { text: "Count the sevens with sum(L3=7) and divide by 100. The answer should be near 16.7%, with some variation." },
      ],
      answer: "randInt(2,12) treats every sum as equally likely (9.1%), but the true chance of 7 is 6/36, about 16.7%. Use L1 = randInt(1,6,100), L2 = randInt(1,6,100), L3 = L1 + L2, and count sum(L3=7).",
    },
    {
      id: "e4",
      title: "Use a simulation to judge an unusual result",
      difficulty: 4,
      problem: "A player claims she makes 80% of her free throws. In one game she makes 11 of 20. A simulation of 50 games of 20 shots (80% each) is shown in the dot plot below: the lowest result was 12 makes. Is 11 of 20 consistent with her claim?",
      diagram: {
        type: "stat",
        chart: "dot",
        data: [12, 13, 13, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 18, 18, 18, 19],
        xLabel: "Makes out of 20",
      },
      steps: [
        { text: "Set up: randInt(1,5,20) with 1 to 4 = make (4 of 5 digits is 80%). One run of 20 numbers is one simulated game. Repeat for 50 games." },
        { text: "Count how many simulated games had 11 or fewer makes. From the plot, that is 0 of 50.", math: "\\frac{0}{50}=0" },
        { text: "Compare to the cutoff. That is 0%, well under the usual 5% cutoff, so 11 makes would be unusual if she truly made 80%." },
        { text: "Conclusion: this game is evidence her real percentage is below 80%. It does not prove it. One game is a small sample, and a longer simulation would give a more precise probability for the event." },
      ],
      answer: "No. Under an 80% claim, 11 or fewer makes occurred in 0 of 50 simulated games, so the result is unusual and suggests she makes fewer than 80% of her shots.",
    },
  ],
  checkpoints: [
    {
      id: "c1",
      afterSection: "assign",
      question: {
        prompt: "An event has probability 30%. Using the digits 1 to 10 in randInt(1,10,n), how many digits should you assign to the event?",
        answer: { kind: "numeric", value: 3 },
        answerDisplay: "3",
        hints: ["Probability = digits assigned divided by total digits.", "There are 10 digits."],
        solution: [
          { text: "Set up the proportion.", math: "\\frac{d}{10}=0.30" },
          { text: "Solve.", math: "d=3" },
        ],
        distractors: [{ value: "30", misconception: "concept-misread", feedback: "You only have 10 digits to assign. 30 is the percent, not the count." }],
      },
    },
    { id: "c2", afterSection: "assign", question: { templateId: "u8.simulations.assign", difficulty: 1 } },
    { id: "c3", afterSection: "randint", question: { templateId: "u8.simulations.design", difficulty: 2 } },
    { id: "c4", afterSection: "estimate", question: { templateId: "u8.simulations.estimate", difficulty: 2 } },
    { id: "c5", afterSection: "unusual", question: { templateId: "u8.simulations.unusual", difficulty: 4 } },
  ],
  misconceptions: [
    {
      mistake: "Expecting a short simulation to land exactly on the true probability (like exactly 10% or 16.7%).",
      why: "A small number of trials varies a lot. Only with many trials does the simulated probability settle close to the true one.",
      fix: "Expect results near the true probability, and run more trials for a better estimate.",
      id: "concept-misread",
    },
    {
      mistake: "Using randInt(2,12) to model the sum of two dice.",
      why: "randInt makes every integer in the range equally likely, but the sums of two dice are not (7 is most likely).",
      fix: "Simulate each die with randInt(1,6) and add the results.",
      id: "concept-misread",
    },
    {
      mistake: "Assigning the wrong number of digits to an event, so the simulated probabilities do not match.",
      why: "Probability equals digits assigned over total digits. Three out of ten digits is 30%, not two or four.",
      fix: "Pick a total (5, 10, 20, 100) that makes the probability a clean fraction, then assign that many digits.",
      id: "fraction-arithmetic",
    },
    {
      mistake: "Mixing up the order of randInt's arguments, or leaving out the number of trials.",
      why: "The command is randInt(lower, upper, number of trials). The calculator needs all three to produce a list.",
      fix: "Read it as \"from lower to upper, how many times.\"",
    },
    {
      mistake: "Deciding that one simulation run is wrong because it differs from a classmate's.",
      why: "Each run is a different random sample, so results vary.",
      fix: "Compare the simulated probabilities, which should be similar, not the counts.",
    },
    {
      mistake: "Dividing by the number of successes (or a total that is not the number of trials) when finding a simulated probability.",
      why: "The probability is times the event occurred divided by the number of trials.",
      fix: "Write the fraction as (times) over (trials) and check the denominator is the trial count.",
    },
  ],
  practice: {
    templateIds: ["u8.simulations.assign", "u8.simulations.design", "u8.simulations.estimate", "u8.simulations.unusual"],
  },
  mastery: {
    templateIds: ["u8.simulations.assign", "u8.simulations.design", "u8.simulations.estimate", "u8.simulations.unusual"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade defines a simulation as using a computer to determine outcomes of random events, used when a real experiment is impractical or to save time, money or effort. The calculator command is MATH, PRB, 5:randInt(lower, upper, number of rolls). Steps: one die is randInt(1,6,1); ten rolls into L1 is STAT Edit, highlight L1, randInt(1,6,10). Count outcomes with 2nd STAT MATH 5:sum( with 2nd 1 for L1. Simulated probability is times over trials, written as a fraction and then a percent. He compares 10, 100 and 999 rolls and notes that probabilities approach 16.6% (1/6). The baseball example has 500 at-bats with a 1/10 chance of a home run and a 3/10 chance of a non-HR hit, assigned as 1 = HR, 2-4 = hit, 5-10 = no hit with randInt(1,10,500) and counting with sum(L1=1). Practice includes a 9-sided die with randInt(1,9,20) and tables of counts and percents. His closing explanation: the more simulations taken, the closer the probabilities get to the true probability.",
  corrections: [
    {
      source: "Simulation Notes key p.2 (two dice, randInt(2,12,10)); Stats Review Key Q20-21 and Q22 (randInt(5,30,1) for five dice)",
      issue: "randInt(2,12,10) is given as the simulation for the sum of two dice, and randInt(5,30,1) for one roll of five dice. randInt makes every integer in the range equally likely, but sums of dice are not (7 is most likely for two dice).",
      correction: "Simulate each die: sum(randInt(1,6,5)) for five dice once; for two dice use randInt(1,6,n) + randInt(1,6,n) as two lists added together. randInt(2,12) is correct only for a single fair 11-sided spinner numbered 2 to 12.",
    },
    {
      source: "Simulation Notes key p.2 (baseball scenario)",
      issue: "\"How many hits AND home runs\" uses sum(L1=1 and (L1=2 or 3 or 4)), which is always 0 because the outcomes cannot happen together. The scenario also treats a home run separately from a hit.",
      correction: "For any hit, including home runs, count sum(L1<=4).",
    },
    {
      source: "Simulation Notes key (probabilities approach 16.6%)",
      issue: "1/6 is rounded down to 16.6%.",
      correction: "1/6 = 0.1666..., which rounds to 16.7%.",
    },
    {
      source: "Stats Review Key Q22 (five dice)",
      issue: "The frequency table is laid out for sums 1 through 10, and the extracted table is garbled.",
      correction: "Five dice give sums from 5 to 30, so sums 1 through 4 can never occur. Tabulate sums 5 to 30 (or use bins) and model each die separately.",
    },
  ],
};
