import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d5-work-problems",
  objectives: [
    "I can add individual work rates and set the sum equal to the combined rate to find shared-work times.",
    "I can set up distance-rate-time equations with wind or current, using equal times.",
    "I can write and solve \"a number and its reciprocal\" equations.",
    "I can model an average cost per person as (fixed fee + per-person charge) divided by the number of people.",
    "I can evaluate and solve a rational model such as $C(t)=\\frac{kt}{t^2+m}$ and interpret each solution in context.",
  ],
  intuition: T`Rational equations are most useful when something is shared or divided. If you can paint a room in $3$ hours, you do $\frac{1}{3}$ of the room each hour. That "part per hour" is a **rate**, and rates add when people work together, but times do not. For travel, speed is distance divided by time, so a trip with the same time for two vehicles gives you an equation with a fraction on each side.`,
  vocabulary: [
    { term: "Work rate", definition: T`The fraction of a job done per unit of time. If a job takes $a$ hours alone, the rate is $\frac{1}{a}$ job per hour.` },
    { term: "Combined rate", definition: T`The sum of everyone's individual rates (minus any rate that undoes work, such as a drain).` },
    { term: "Distance-rate-time", definition: T`$d=rt$, so $t=\frac{d}{r}$. Two trips taking the same time give $\frac{d_1}{r_1}=\frac{d_2}{r_2}$.` },
    { term: "Reciprocal", definition: T`The reciprocal of a number $x$ is $\frac{1}{x}$.` },
    { term: "Rational model", definition: T`A real-world formula that is a rational function, such as a drug concentration $C(t)=\frac{50t}{t^2+25}$.` },
  ],
  formulaIds: ["u6.combined-work", "u6.distance-rate-time", "u6.average-cost", "u6.rational-model"],
  sections: [
    {
      id: "rates-add",
      title: "Rates add, times do not",
      body: T`If Ana paints a fence in $3$ hours and Ben paints it in $5$ hours, they do not finish in $8$ hours or in $4$ hours. In one hour Ana does $\frac{1}{3}$ of the fence and Ben does $\frac{1}{5}$. Together in one hour they do $\frac{1}{3}+\frac{1}{5}$ of it.

If $t$ is the time together, they do $\frac{1}{t}$ of the job each hour, so $\frac{1}{3}+\frac{1}{5}=\frac{1}{t}$. The combined time is always shorter than the faster worker alone.`,
      visual: { kind: "work-rate-visual", props: {}, caption: T`Change the individual times and watch the rates add. The combined time is shorter than either alone.` },
    },
    {
      id: "work-setup",
      title: "Setting up shared-work equations",
      body: T`Use the same plan each time.

1. For each worker with time $a$ alone, write the rate $\frac{1}{a}$.
2. Add the rates of workers who help. **Subtract** the rate of anything that undoes the work, such as a drain.
3. Set the sum equal to $\frac{1}{t}$, or equivalently, $\frac{t}{a}+\frac{t}{b}=1$ for one job.
4. Multiply every term by the LCD and solve.

Make sure every time uses the same unit. Mixing minutes and hours is a classic mistake.`,
      callout: { tone: "teacher", text: T`In class, each person contributes $\frac{x}{\text{time alone}}$ and the sum equals $1$ job. You then multiply by the LCD (such as $60$, $120$, $15$) and report an exact fraction, then a decimal like $1.9$ hr.` },
    },
    {
      id: "distance-problems",
      title: "Distance, current and wind",
      body: T`Since $t=\frac{d}{r}$, two vehicles that travel for the same time satisfy $\frac{d_1}{r_1}=\frac{d_2}{r_2}$.

A current or wind changes the effective speed. **With** it (downstream, tailwind) add its speed to the vehicle's. **Against** it (upstream, headwind) subtract.

If the boat's speed in still water is $b$ and the current is $c$, downstream speed is $b+c$ and upstream speed is $b-c$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Trip", "Distance", "Speed", "Time = d/r"],
          rows: [
            ["Downstream", "$d_1$", "$b+c$", "$\\frac{d_1}{b+c}$"],
            ["Upstream", "$d_2$", "$b-c$", "$\\frac{d_2}{b-c}$"],
          ],
        },
        caption: T`If the two trips take the same time, set $\frac{d_1}{b+c}=\frac{d_2}{b-c}$.`,
      },
    },
    {
      id: "number-and-cost",
      title: "Reciprocal and average-cost problems",
      body: T`**A number and its reciprocal.** "A number minus $4$ times its reciprocal is $3$" becomes $x-\frac{4}{x}=3$. Multiply by $x$ to get $x^2-3x-4=0$. Check both roots.

**Average cost.** If a rental costs a fixed fee $F$ plus $p$ per person, the average cost per person for $x$ people is $\frac{F+px}{x}$. Setting this equal to a target and solving tells you how many people are needed.`,
    },
    {
      id: "rational-models",
      title: "Rational models and interpreting answers",
      body: T`Some formulas are rational functions. A drug concentration might be $C(t)=\frac{50t}{t^2+25}$ mg/dl at time $t$ hours.

To **evaluate**, substitute $t$. To **solve** $C(t)=4$, clear the fraction and solve the quadratic. Then interpret: here both roots are valid times, because the concentration is exactly $4$ at each of them and above $4$ in between.`,
      callout: { tone: "warning", text: T`Both answers can be valid. Do not throw one away just because the problem asks for "a time". Use the context: the larger root is when the concentration drops back down.` },
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Two people working together",
      difficulty: 1,
      problem: T`Ana can paint a fence in $3$ hours and Ben can paint it in $5$ hours. How long does it take them together?`,
      steps: [
        { text: "Write each rate in jobs per hour.", math: T`\text{Ana}=\frac{1}{3},\quad \text{Ben}=\frac{1}{5}` },
        { text: "Rates add, and together they finish one job in $t$ hours.", math: T`\frac{1}{3}+\frac{1}{5}=\frac{1}{t}` },
        { text: "Multiply every term by the LCD $15t$.", math: T`5t+3t=15` },
        { text: "Solve.", math: T`8t=15\ \Rightarrow\ t=\frac{15}{8}=1.875` },
        { text: "Sanity check: $1.875$ hours is less than the faster worker's $3$ hours, as it must be." },
      ],
      answer: T`$t=\dfrac{15}{8}\approx 1.9$ hours`,
    },
    {
      id: "e2",
      title: "Two hoses and a drain",
      difficulty: 2,
      problem: T`A pool has two fill hoses. Hose A fills it in $6$ hours and hose B in $4$ hours. A drain empties a full pool in $12$ hours. With everything open, how long does it take to fill the pool?`,
      steps: [
        { text: "The hoses add water. The drain removes it, so its rate is subtracted.", math: T`\frac{1}{6}+\frac{1}{4}-\frac{1}{12}=\frac{1}{t}` },
        { text: "Multiply every term by the LCD, $12t$.", math: T`2t+3t-t=12` },
        { text: "Combine and solve.", math: T`4t=12\ \Rightarrow\ t=3` },
        { text: "Check: $\\frac{1}{6}+\\frac{1}{4}-\\frac{1}{12}=\\frac{2+3-1}{12}=\\frac{1}{3}$ of the pool per hour, so $3$ hours." },
      ],
      answer: T`$3$ hours`,
    },
    {
      id: "e3",
      title: "Average cost per child",
      difficulty: 2,
      problem: T`A party room costs a fixed \$120 plus \$6 per child. How many children make the average cost \$10 per child?`,
      steps: [
        { text: "The average cost per child is the total cost divided by the number of children $x$.", math: T`\frac{120+6x}{x}=10` },
        { text: "Multiply both sides by $x$ (so $x\\neq 0$).", math: T`120+6x=10x` },
        { text: "Solve.", math: T`120=4x\ \Rightarrow\ x=30` },
        { text: "Check: the total is \\$120 + \\$180 = \\$300, and \\$300 divided by $30$ children is \\$10.", math: T`\frac{120+6(30)}{30}=\frac{300}{30}=10` },
      ],
      answer: T`$30$ children`,
    },
    {
      id: "e4",
      title: "Two vehicles, same time",
      difficulty: 3,
      problem: T`A car travels $240$ miles in the same time a truck travels $160$ miles. The car's speed is $20$ mph faster than the truck's. Find both speeds.`,
      steps: [
        { text: "Let $x$ be the truck's speed. The car's speed is $x+20$.", math: T`\text{truck: } x\ \text{mph},\quad \text{car: } x+20\ \text{mph}` },
        { text: "Same time means $\\frac{d}{r}$ is equal for both.", math: T`\frac{240}{x+20}=\frac{160}{x}` },
        { text: "Cross-multiply (one fraction on each side).", math: T`240x=160(x+20)` },
        { text: "Solve.", math: T`240x=160x+3200\ \Rightarrow\ 80x=3200\ \Rightarrow\ x=40` },
        { text: "The question asks for both speeds, so also compute the car's speed. Check the times: $\\frac{240}{60}=4$ and $\\frac{160}{40}=4$.", math: T`x+20=60` },
      ],
      answer: T`Truck $40$ mph, car $60$ mph`,
    },
    {
      id: "e5",
      title: "Boat and current",
      difficulty: 3,
      problem: T`A boat goes $45$ miles downstream in the same time it goes $27$ miles upstream. The current is $6$ mph. What is the boat's speed in still water?`,
      steps: [
        { text: "Let $b$ be the still-water speed. Downstream adds the current and upstream subtracts it.", math: T`b+6\ \ (\text{downstream}),\quad b-6\ \ (\text{upstream})` },
        { text: "Equal times gives the equation.", math: T`\frac{45}{b+6}=\frac{27}{b-6}` },
        { text: "Cross-multiply.", math: T`45(b-6)=27(b+6)` },
        { text: "Distribute and solve.", math: T`45b-270=27b+162\ \Rightarrow\ 18b=432\ \Rightarrow\ b=24` },
        { text: "Check: downstream $\\frac{45}{30}=1.5$ h and upstream $\\frac{27}{18}=1.5$ h.", math: T`b=24\ \text{mph}` },
      ],
      answer: T`$24$ mph`,
    },
    {
      id: "e6",
      title: "A concentration model with two solutions",
      difficulty: 5,
      problem: T`The concentration of an antibiotic in the blood is $C(t)=\dfrac{50t}{t^2+25}$ mg/dl, $t$ hours after a dose. (a) Find $C(4)$. (b) When is $C(t)=4$? (c) The drug works when $C\ge 4$. For which times is it effective?`,
      steps: [
        { text: "(a) Substitute $t=4$.", math: T`C(4)=\frac{50(4)}{16+25}=\frac{200}{41}\approx 4.88\ \text{mg/dl}` },
        { text: "(b) Set $C(t)=4$ and clear the fraction. The denominator $t^2+25$ is never $0$, so there is no restriction.", math: T`50t=4(t^2+25)\ \Rightarrow\ 4t^2-50t+100=0` },
        { text: "Divide by $2$ and factor.", math: T`2t^2-25t+50=0\ \Rightarrow\ (2t-5)(t-10)=0` },
        { text: "Solve each factor.", math: T`t=2.5\ \text{or}\ t=10` },
        { text: "(c) Test between the roots: $C(5)=\\frac{250}{50}=5\\ge 4$. Outside, such as $C(1)=\\frac{50}{26}<4$ and $C(20)=\\frac{1000}{425}<4$. So the drug is effective from $2.5$ to $10$ hours.", math: T`2.5\le t\le 10` },
      ],
      answer: T`(a) $\approx 4.88$ mg/dl. (b) $t=2.5$ h and $t=10$ h. (c) effective for $2.5\le t\le 10$.`,
    },
  ],
  checkpoints: [
    { id: "cp-together", afterSection: "work-setup", question: { templateId: "u6.work-problems.together", difficulty: 2 } },
    { id: "cp-travel", afterSection: "distance-problems", question: { templateId: "u6.work-problems.travel", difficulty: 3 } },
    {
      id: "cp-reciprocal",
      afterSection: "number-and-cost",
      question: {
        prompt: T`A number plus $6$ times its reciprocal equals $5$. Find all such numbers.`,
        answer: { kind: "set", values: [2, 3], exact: ["2", "3"] },
        answerDisplay: T`x=2,\ x=3`,
        hints: [T`Write the equation $x+\frac{6}{x}=5$.`, T`Multiply every term by $x$ to get a quadratic.`],
        solution: [
          { text: "Write the equation.", math: T`x+\frac{6}{x}=5` },
          { text: "Multiply every term by $x$ and move everything to one side.", math: T`x^2+6=5x\ \Rightarrow\ x^2-5x+6=0` },
          { text: "Factor and solve. Neither root is $0$, so both work.", math: T`(x-2)(x-3)=0\ \Rightarrow\ x=2,\ 3` },
        ],
        distractors: [{ value: "2", misconception: "missed-solution", feedback: T`A quadratic can have two solutions, and both $2$ and $3$ satisfy the equation.` }],
        inputHint: "Example: 2, -5",
      },
    },
    { id: "cp-model", afterSection: "rational-models", question: { templateId: "u6.work-problems.model", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: T`Adding the times: "$3$ hours and $5$ hours, so together it takes $8$ hours" or averaging to $4$.`,
      why: T`Working together is faster than either alone. Times do not add; the amounts done per hour do.`,
      fix: T`Convert to rates ($\frac{1}{3}$ and $\frac{1}{5}$ job/hour), add them, set equal to $\frac{1}{t}$.`,
      id: "fraction-arithmetic",
    },
    {
      mistake: T`Treating a drain as another filler and adding its rate.`,
      why: T`The drain undoes work, so its rate subtracts from the combined rate.`,
      fix: T`Ask "does this help finish or undo?" and use $+$ or $-$ accordingly.`,
      id: "sign-error",
    },
    {
      mistake: T`Adding the current when going upstream and subtracting it going downstream.`,
      why: T`A current pushes the boat along downstream and holds it back upstream.`,
      fix: T`Downstream (with the current): $b+c$. Upstream (against): $b-c$.`,
      id: "concept-misread",
    },
    {
      mistake: T`Reporting $x$ when the question asks for another quantity, such as the car's speed $x+20$.`,
      why: T`The variable is a helper. The question may ask for a different expression.`,
      fix: T`Reread the last sentence of the problem before you write the final answer.`,
      id: "concept-misread",
    },
    {
      mistake: T`Mixing units, such as one time in minutes and another in hours, in the same equation.`,
      why: T`Rates only add if they are measured per the same unit of time.`,
      fix: T`Convert everything to one unit before writing the equation.`,
      id: "arithmetic",
    },
    {
      mistake: T`Discarding one of two valid answers of a model, or rounding too early.`,
      why: T`In the antibiotic model both $t=2.5$ and $t=10$ give $C=4$, so neither is extraneous. Rounding in the middle of a problem spreads error.`,
      fix: T`Reject an answer only if it fails a restriction or makes no sense in context. Keep exact fractions until the last step.`,
      id: "extraneous-solution",
    },
  ],
  practice: {
    templateIds: [
      "u6.work-problems.together",
      "u6.work-problems.unknown-time",
      "u6.work-problems.travel",
      "u6.work-problems.model",
      "u6.solve-rational.linear",
      "u6.solve-rational.quadratic",
    ],
  },
  mastery: {
    templateIds: [
      "u6.work-problems.together",
      "u6.work-problems.travel",
      "u6.work-problems.model",
      "u6.work-problems.unknown-time",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`The notes use a table with $d$ (distance) and $S$ or $r$ (speed) and the ratio form $\frac{d_a}{S_a}=\frac{d_b}{S_b}$. The speed of the current or wind is added going downstream or with the wind and subtracted going upstream or against it. For work, each person contributes $\frac{x}{\text{time alone}}$, the sum equals $1$ job, and you multiply by the LCD ($60$, $120$, $15$). A draining hose is subtracted. Final answers are given as an exact fraction first and then a decimal (for example $\frac{15}{8}=1.9$ hr). The Day 5 homework file ("Rational Functions Applications.pdf") was not available when this app was built, so use the 14 word problems in the notes as your practice list.`,
  corrections: [
    {
      source: "Day 8 Rational Work Problems Notes key.pdf (the file name says Day 8 but it is Day 5), problem 10b",
      issue: T`The problem text says one of the two answers "won't make sense", but both $t=2.5$ and $t=10$ solve $C(t)=4$, and $C(t)\ge 4$ for $2.5\le t\le 10$. Neither is extraneous.`,
      correction: T`Both times are valid. $t=2.5$ h is when the drug first becomes effective and $t=10$ h is when it stops being effective. "When do you take it again" is answered by $t=10$.`,
    },
    {
      source: "Day 8 Rational Work Problems Notes key.pdf, problem 10b (factoring step)",
      issue: T`After $4t^2-50t+100=0$ the key writes $2(2t-25t+50)=0$, dropping the square on the first $t$.`,
      correction: T`$4t^2-50t+100=2(2t^2-25t+50)=2(2t-5)(t-10)$.`,
    },
    {
      source: "Rational Functions Applications.pdf (linked as Day 5 homework)",
      issue: T`The downloaded file is a Google Drive 404 error page, not the worksheet, so those homework problems were not available.`,
      correction: T`This lesson builds its examples from the Day 5 notes key instead. Ask Mr. Gloade for the worksheet if you need the exact assigned problems.`,
    },
  ],
};
