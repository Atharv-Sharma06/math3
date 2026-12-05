import type { TopicNotes } from "@/lib/content/notes-types";

const T = String.raw;

export const notes: TopicNotes = {
  id: "u6-d5-work-problems",
  unitId: "u6",
  title: "Rational Work Problems",
  subtitle: "Turn a story about people, boats and medicine into an equation with fractions, then solve it.",
  bigIdea: T`A **rational equation** is an equation that has a variable in the bottom of a fraction. Many real stories lead to one: people sharing a job, boats and planes fighting a current or wind, a cost shared among a group, or a drug fading from the blood. The skill is to pick a good variable, write each piece as a fraction, set up one equation, clear the fractions, and then check the answer against the story.`,
  before: ["f-fractions", "f-variables-expressions", "f-solving-equations", "f-factoring", "f-quadratics", "u6-d2-add-subtract", "u6-d3-solve-rational"],
  videos: [
    {
      youtubeId: "nW9WDlcicxE",
      title: "Upstream & Downstream Word Problems - Distance Rate Time",
      seconds: 655,
      why: T`Word problems about boats going upstream and downstream, using distance, rate and time. Watch it with **Distance, current and wind**.`,
    },
    {
      youtubeId: "zUE59CNlFsI",
      title: "Time and Work Problems - Shortcuts and Tricks",
      seconds: 2035,
      why: T`Time-and-work problems, where people or machines share a job. It is a long video that also shows shortcuts, so use it after you can do the method in **Shared work: rates add**.`,
    },
    {
      youtubeId: "iI5WPrd8uc0",
      title: "How To Solve Rational Equations",
      seconds: 606,
      why: T`How to clear the fractions in a rational equation and solve what is left. This is the algebra step inside every problem here. Watch it with **The method, step by step**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What these problems are and why you care",
      blocks: [
        {
          type: "text",
          text: T`A **word problem** is a math problem told as a story. You must turn the story into an equation before you can solve it. This page covers four kinds of story. They all end in an equation with a fraction that has a variable on the bottom.

- **Shared work:** two people paint a fence together. How long does it take?
- **Distance, speed and time:** a boat goes downstream and upstream. How fast is the boat?
- **A number and its reciprocal:** a number plus a multiple of its "flip" (the **reciprocal**, which is $1$ divided by the number) equals a value.
- **Cost and models:** a fixed fee is shared by a group, or a formula tells you how much medicine is in the blood at a time.`,
        },
        {
          type: "term",
          term: "Rational equation",
          meaning: T`An equation that contains a fraction whose bottom (denominator) has a variable in it. A **variable** is a letter, such as $t$ or $x$, that stands for a number we do not know yet. The bottom of a fraction is called the **denominator** (defined just below).`,
          example: T`$\dfrac{1}{3}+\dfrac{1}{5}=\dfrac{1}{t}$ is rational because $t$ is in a denominator.`,
        },
        {
          type: "term",
          term: "Denominator and numerator",
          meaning: T`In a fraction, the number on the bottom is the **denominator**. It says how many equal parts make one whole. The number on top is the **numerator**. It says how many of those parts you have.`,
          example: T`In $\dfrac{3}{8}$ the whole is cut into $8$ equal parts and you have $3$ of them.`,
        },
        {
          type: "term",
          term: "Least common denominator (LCD)",
          meaning: T`The smallest expression that every denominator divides into evenly. Multiplying every term by the LCD is the standard way to remove all the fractions at once.`,
          example: T`For $\dfrac{1}{3}$ and $\dfrac{1}{5}$ the LCD is $15$, because $3\times5=15$ and both $3$ and $5$ divide $15$ with no remainder.`,
        },
        {
          type: "text",
          text: T`Every problem on this page uses the same four-part plan: **choose a variable, write each piece, set up one equation, solve and check**. The words and pictures below show how it works for each kind of story.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Rate",
          meaning: T`How much of something happens in **one unit of time**. "Per" means "for each", so "miles per hour" is miles for each hour.`,
          example: T`A car that goes $120$ miles in $2$ hours has a rate of $120\div2=60$ miles per hour.`,
        },
        {
          type: "term",
          term: "Work rate",
          meaning: T`The fraction of a whole job that gets done in one unit of time. If a job takes $a$ hours alone, the work rate is $\dfrac{1}{a}$ of the job per hour.`,
          example: T`Ana paints a fence in $3$ hours. In one hour she paints $\dfrac{1}{3}$ of the fence.`,
        },
        {
          type: "term",
          term: "Combined rate",
          meaning: T`The work rate of everyone working together. You get it by **adding** the individual work rates. If something undoes the work (such as a drain), you **subtract** its rate.`,
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: T`The reciprocal of a number $x$ is $\dfrac{1}{x}$, the number flipped upside down. A number times its reciprocal is $1$. The number $0$ has no reciprocal.`,
          example: T`The reciprocal of $4$ is $\dfrac{1}{4}$. The reciprocal of $\dfrac{2}{3}$ is $\dfrac{3}{2}$.`,
        },
        {
          type: "term",
          term: "Current and wind",
          meaning: T`A **current** is moving water. **Wind** is moving air. Either one pushes a boat or a plane, so the speed you actually travel at is changed by it.`,
        },
        {
          type: "term",
          term: "Downstream, upstream, tailwind, headwind",
          meaning: T`**Downstream** and **tailwind** mean you travel with the current or wind, so it helps you. **Upstream** and **headwind** mean you travel against it, so it slows you.`,
        },
        {
          type: "term",
          term: "Fixed fee",
          meaning: T`A cost that is the same no matter how many people use the service. A **per-person charge** is an extra cost for each person.`,
          example: T`A party room costs \$120 no matter what (the fixed fee) plus \$6 for each child (the per-person charge).`,
        },
        {
          type: "term",
          term: "Extraneous solution",
          meaning: T`An answer that you get while solving but that does **not** work in the original equation or the story. For example, it might make a denominator $0$ or give a negative speed.`,
        },
      ],
    },
    {
      id: "work-rates",
      title: "Shared work: rates add, times do not",
      blocks: [
        {
          type: "text",
          text: T`Ana paints a fence in $3$ hours. Ben paints the same fence in $5$ hours. A common wrong guess is $3+5=8$ hours, or the average $4$ hours. Both are wrong. Two people working together must finish **faster** than either one alone, so the answer has to be less than $3$ hours.`,
        },
        {
          type: "visual",
          visual: {
            kind: "work-rate-visual",
            props: {},
            caption: T`Change the individual times and watch the rates add. The combined time is always shorter than the faster worker alone.`,
          },
        },
        {
          type: "text",
          text: T`The picture shows the key idea: look at **one hour** of work, not the whole job.

- In one hour Ana paints $\dfrac{1}{3}$ of the fence.
- In one hour Ben paints $\dfrac{1}{5}$ of the fence.
- In one hour together they paint $\dfrac{1}{3}+\dfrac{1}{5}$ of the fence.

Amounts of work per hour can be added because they are parts of the same whole. Times cannot be added this way, because a time is a length of waiting, not a share of the job.`,
        },
        {
          type: "table",
          headers: ["Worker", "Time alone", "Work rate (job per hour)", "Work in 1 hour"],
          rows: [
            ["Ana", "$3$ hours", "$\\dfrac{1}{3}$", "One third of the fence"],
            ["Ben", "$5$ hours", "$\\dfrac{1}{5}$", "One fifth of the fence"],
            ["Together", "$t$ hours", "$\\dfrac{1}{t}$", "$\\dfrac{1}{3}+\\dfrac{1}{5}$ of the fence"],
          ],
          caption: T`The bottom row is the sum of the rows above it.`,
        },
      ],
      subsections: [
        {
          id: "rate-equation",
          title: "The equations for shared work",
          blocks: [
            {
              type: "equation",
              name: "Work rate of one worker",
              latex: T`\text{rate}=\frac{1}{a}`,
              inWords: T`The rate is one divided by the time the worker needs alone.`,
              symbols: [
                { symbol: T`\text{rate}`, meaning: T`The part of the whole job done in one unit of time, such as one hour.` },
                { symbol: "1", meaning: T`One whole job. We count the job as "1" so every rate is a fraction of it.` },
                { symbol: "a", meaning: T`The time (for example in hours) the worker needs to do the whole job alone.` },
                { symbol: T`\dfrac{1}{a}`, meaning: T`The fraction bar means "divide": $1$ job divided over $a$ hours.` },
              ],
              use: T`Use it once for each worker, machine or pipe. The time $a$ must be more than $0$.`,
              example: T`A worker who needs $4$ hours alone has a rate of $\dfrac{1}{4}$ job per hour. In $2$ hours that worker does $2\times\dfrac{1}{4}=\dfrac{1}{2}$ of the job.`,
            },
            {
              type: "equation",
              name: "Combined work rates",
              latex: T`\frac{1}{a}+\frac{1}{b}=\frac{1}{t}`,
              inWords: T`One over the first worker's time, plus one over the second worker's time, equals one over the time they need together.`,
              symbols: [
                { symbol: "a", meaning: T`Time the first worker needs alone (hours, minutes, any one unit).` },
                { symbol: "b", meaning: T`Time the second worker needs alone (the same unit as $a$).` },
                { symbol: "t", meaning: T`Time they need working together (the same unit again). This is usually what you solve for.` },
                { symbol: "+", meaning: T`Rates add because the workers are both helping to finish the job.` },
                { symbol: "=", meaning: T`The two workers' rates together equal the combined rate.` },
              ],
              use: T`Use it when two helpers finish one job together. For a third helper add $\dfrac{1}{c}$ on the left. For something that undoes the work, such as a drain, **subtract** its rate, for example $\dfrac{1}{a}+\dfrac{1}{b}-\dfrac{1}{d}=\dfrac{1}{t}$. All times must use the same unit. When everyone helps (no drain), the answer $t$ is shorter than the fastest worker's time. A drain can make $t$ longer than a filler's time alone.`,
              example: T`Workers who take $6$ and $3$ hours alone: $\dfrac{1}{6}+\dfrac{1}{3}=\dfrac{1}{6}+\dfrac{2}{6}=\dfrac{3}{6}=\dfrac{1}{2}$. So $t=2$ hours, which is less than $3$.`,
              formulaId: "u6.combined-work",
            },
            {
              type: "equation",
              name: "Combined work, share-of-job form",
              latex: T`\frac{t}{a}+\frac{t}{b}=1`,
              inWords: T`The share of the job the first worker does in $t$ hours, plus the share the second does, equals one whole job.`,
              symbols: [
                { symbol: T`\dfrac{t}{a}`, meaning: T`The fraction of the job the first worker finishes in $t$ hours. It is $t$ hours times the rate $\dfrac{1}{a}$.` },
                { symbol: T`\dfrac{t}{b}`, meaning: T`The fraction of the job the second worker finishes in $t$ hours.` },
                { symbol: "1", meaning: T`One whole job. The two shares must add up to exactly one job.` },
              ],
              use: T`This is the form Mr. Gloade uses in class: each person contributes $\dfrac{x}{\text{time alone}}$ and the sum equals $1$ job. It is the same equation as above multiplied by $t$ on both sides.`,
              example: T`With $a=6$, $b=3$ and $t=2$: $\dfrac{2}{6}+\dfrac{2}{3}=\dfrac{2}{6}+\dfrac{4}{6}=\dfrac{6}{6}=1$.`,
            },
          ],
        },
        {
          id: "why-t-shorter",
          title: "Check: is the answer reasonable?",
          blocks: [
            {
              type: "callout",
              tone: "why",
              text: T`Adding a positive rate always makes the combined rate bigger than either single rate. A bigger rate means a **smaller** time, because time is $\dfrac{1}{\text{rate}}$. So if $\dfrac{1}{a}+\dfrac{1}{b}=\dfrac{1}{t}$, then $\dfrac{1}{t}>\dfrac{1}{a}$, which forces $t<a$. If everyone is helping and your answer is bigger than the faster worker's time, you made a mistake.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "The method, step by step",
      blocks: [
        {
          type: "text",
          text: T`Follow the same plan for every shared-work problem.

1. **Write each rate.** For a worker who needs $a$ hours alone, write $\dfrac{1}{a}$. Use one unit of time for everyone. If some times are in minutes and some in hours, change them first.
2. **Decide the sign.** Add the rate of anything that helps finish the job. Subtract the rate of anything that undoes it.
3. **Set the sum equal to $\dfrac{1}{t}$.** The letter $t$ is the time they need together.
4. **Clear the fractions.** Multiply **every** term on both sides by the LCD. The LCD contains each denominator, so every fraction becomes a whole number or an expression with no fractions.
5. **Solve** the resulting equation, which is usually a plain linear equation.
6. **Check** that $t$ is positive, then give units. If everyone helps (no drain), $t$ must also be shorter than the fastest worker's time. With a drain, $t$ can be longer.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: T`Your teacher, Mr. Gloade, reports the exact fraction first, then a decimal. For example $t=\dfrac{15}{8}$ hours, which is $1.875$ and rounds to $1.9$ hours. Keep fractions exact until the last line, because rounding early spreads error.`,
        },
      ],
      subsections: [
        {
          id: "clearing",
          title: "Why you multiply by the LCD",
          blocks: [
            {
              type: "text",
              text: T`Suppose you have $\dfrac{1}{3}+\dfrac{1}{5}=\dfrac{1}{t}$. The denominators are $3$, $5$ and $t$. The smallest expression all three divide into is $15t$. Multiplying each term by $15t$ cancels each denominator:

- $15t\times\dfrac{1}{3}=5t$, because $15\div3=5$ and the $3$ cancels.
- $15t\times\dfrac{1}{5}=3t$, because $15\div5=3$ and the $5$ cancels.
- $15t\times\dfrac{1}{t}=15$, because the $t$ cancels.

Multiplying both sides of an equation by the same non-zero number keeps it true, which is why this is allowed. Here $t\ne0$, because a job cannot take $0$ hours.`,
            },
          ],
        },
      ],
    },
    {
      id: "work-examples",
      title: "Worked examples: shared work",
      blocks: [
        {
          type: "example",
          title: "Two people painting a fence",
          problem: T`Ana can paint a fence in $3$ hours and Ben can paint it in $5$ hours. How long does it take them together?`,
          steps: [
            { text: T`Write each work rate as a fraction of the job per hour. Ana needs $3$ hours, so her rate is $\dfrac{1}{3}$. Ben needs $5$ hours, so his rate is $\dfrac{1}{5}$.`, math: T`\text{Ana}=\frac{1}{3},\quad \text{Ben}=\frac{1}{5}` },
            { text: T`Both of them help, so you add the rates. Set the sum equal to $\dfrac{1}{t}$, where $t$ is the time together.`, math: T`\frac{1}{3}+\frac{1}{5}=\frac{1}{t}` },
            { text: T`Multiply every term by the LCD $15t$ to clear the fractions. $15t\div3=5t$, $15t\div5=3t$ and $15t\div t=15$.`, math: T`5t+3t=15` },
            { text: T`Combine the like terms (terms with the same letter) $5t+3t=8t$.`, math: T`8t=15` },
            { text: T`Divide both sides by $8$ to get $t$ alone.`, math: T`t=\frac{15}{8}=1.875` },
            { text: T`Check against the story. $1.875$ hours is less than Ana's $3$ hours, so the answer is reasonable.` },
          ],
          answer: T`$t=\dfrac{15}{8}$ hours, which is about $1.9$ hours.`,
        },
        {
          type: "example",
          title: "Two hoses and a drain",
          problem: T`A pool has two fill hoses. Hose A fills it in $6$ hours and hose B fills it in $4$ hours. A drain empties a full pool in $12$ hours. With everything open, how long does it take to fill the pool?`,
          steps: [
            { text: T`Hoses add water, so their rates are positive: $\dfrac{1}{6}$ and $\dfrac{1}{4}$. The drain removes water, so its rate $\dfrac{1}{12}$ is **subtracted**.`, math: T`\frac{1}{6}+\frac{1}{4}-\frac{1}{12}=\frac{1}{t}` },
            { text: T`The denominators are $6$, $4$, $12$ and $t$. The LCD is $12t$. Multiply every term by it: $12t\div6=2t$, $12t\div4=3t$, $12t\div12=t$, $12t\div t=12$.`, math: T`2t+3t-t=12` },
            { text: T`Combine like terms: $2t+3t=5t$ and $5t-t=4t$.`, math: T`4t=12` },
            { text: T`Divide both sides by $4$.`, math: T`t=3` },
            { text: T`Check with fractions. $\dfrac{1}{6}+\dfrac{1}{4}-\dfrac{1}{12}=\dfrac{2}{12}+\dfrac{3}{12}-\dfrac{1}{12}=\dfrac{4}{12}=\dfrac{1}{3}$ of the pool per hour, so the pool fills in $3$ hours.` },
          ],
          answer: T`$3$ hours.`,
        },
        {
          type: "example",
          title: "Times in minutes: four students and one worksheet",
          problem: T`Four students each solve one problem alone in $3$, $4$, $6$ and $12$ minutes. Working together on one problem, how long does it take them?`,
          steps: [
            { text: T`All four times are in minutes, so the units already match. Write each rate in problems per minute.`, math: T`\frac{1}{3},\ \frac{1}{4},\ \frac{1}{6},\ \frac{1}{12}` },
            { text: T`Everyone helps, so add the rates and set the sum equal to $\dfrac{1}{t}$.`, math: T`\frac{1}{3}+\frac{1}{4}+\frac{1}{6}+\frac{1}{12}=\frac{1}{t}` },
            { text: T`The LCD of $3$, $4$, $6$ and $12$ is $12$. Rewrite each fraction with denominator $12$: multiply top and bottom of $\dfrac{1}{3}$ by $4$, of $\dfrac{1}{4}$ by $3$, of $\dfrac{1}{6}$ by $2$.`, math: T`\frac{4}{12}+\frac{3}{12}+\frac{2}{12}+\frac{1}{12}` },
            { text: T`Add the numerators $4+3+2+1=10$ and keep the denominator.`, math: T`\frac{10}{12}=\frac{5}{6}=\frac{1}{t}` },
            { text: T`Two fractions that are equal have equal reciprocals. Flip both sides.`, math: T`t=\frac{6}{5}=1.2` },
            { text: T`Check: $1.2$ minutes is less than the fastest student's $3$ minutes.` },
          ],
          answer: T`$t=\dfrac{6}{5}=1.2$ minutes per problem.`,
        },
        {
          type: "example",
          title: "Two workers with times in minutes",
          problem: T`Worker A finishes a job in $120$ minutes and worker B in $90$ minutes. How long do they need together?`,
          steps: [
            { text: T`Both times are in minutes, so the units match. Write each rate in jobs per minute.`, math: T`\frac{1}{120},\ \frac{1}{90}` },
            { text: T`Both help, so add the rates and set the sum equal to $\dfrac{1}{t}$.`, math: T`\frac{1}{120}+\frac{1}{90}=\frac{1}{t}` },
            { text: T`The LCD of $120$, $90$ and $t$ is $360t$, because $360$ is the smallest number both $120$ and $90$ divide into. Multiply every term by $360t$: $360t\div120=3t$, $360t\div90=4t$, $360t\div t=360$.`, math: T`3t+4t=360` },
            { text: T`Combine like terms and divide by $7$.`, math: T`7t=360\ \Rightarrow\ t=\frac{360}{7}\approx51.4` },
            { text: T`Check: $51.4$ minutes is less than the faster worker's $90$ minutes.` },
          ],
          answer: T`$t=\dfrac{360}{7}\approx51.4$ minutes.`,
        },
        {
          type: "example",
          title: "Find one worker's time when the group time is known",
          problem: T`Worker A needs $6$ hours alone. Working with worker B, the two finish the job in $2.4$ hours. How long does B need alone?`,
          steps: [
            { text: T`Let $b$ be B's time alone. A's rate is $\dfrac{1}{6}$, B's rate is $\dfrac{1}{b}$, and the combined rate is $\dfrac{1}{2.4}$.`, math: T`\frac{1}{6}+\frac{1}{b}=\frac{1}{2.4}` },
            { text: T`Change $2.4$ into a fraction: $2.4=\dfrac{12}{5}$, so $\dfrac{1}{2.4}=\dfrac{5}{12}$. This avoids decimals in the denominator.`, math: T`\frac{1}{6}+\frac{1}{b}=\frac{5}{12}` },
            { text: T`Subtract $\dfrac{1}{6}=\dfrac{2}{12}$ from both sides to isolate B's rate.`, math: T`\frac{1}{b}=\frac{5}{12}-\frac{2}{12}=\frac{3}{12}=\frac{1}{4}` },
            { text: T`The reciprocals of equal fractions are equal, so flip both sides.`, math: T`b=4` },
            { text: T`Check: $\dfrac{1}{6}+\dfrac{1}{4}=\dfrac{2}{12}+\dfrac{3}{12}=\dfrac{5}{12}$ job per hour, and $\dfrac{12}{5}=2.4$ hours. It matches.` },
          ],
          answer: T`B needs $4$ hours alone.`,
        },
        {
          type: "try",
          prompt: T`Pipe A fills a tank in $10$ hours and pipe B fills it in $15$ hours. How long do they take together?`,
          answer: T`$6$ hours. $\dfrac{1}{10}+\dfrac{1}{15}=\dfrac{1}{t}$. Multiply by $30t$: $3t+2t=30$, so $5t=30$ and $t=6$.`,
          hint: T`The LCD of $10$, $15$ and $t$ is $30t$.`,
        },
        {
          type: "try",
          prompt: T`A faucet fills a tub in $4$ hours. The open drain empties a full tub in $12$ hours. If both are open, how long does the empty tub take to fill?`,
          answer: T`$6$ hours. $\dfrac{1}{4}-\dfrac{1}{12}=\dfrac{1}{t}$. Multiply by $12t$: $3t-t=12$, so $2t=12$ and $t=6$.`,
          hint: T`The drain undoes the work, so subtract its rate.`,
        },
      ],
    },
    {
      id: "distance",
      title: "Distance, current and wind",
      blocks: [
        {
          type: "text",
          text: T`Speed tells you how far you go in one unit of time. If you know the distance and the speed, the time is the distance divided by the speed. That is the whole idea behind these problems.`,
        },
        {
          type: "equation",
          name: "Distance, rate and time",
          latex: T`d=rt,\qquad t=\frac{d}{r}`,
          inWords: T`Distance equals rate times time. Dividing both sides by the rate, time equals distance divided by rate.`,
          symbols: [
            { symbol: "d", meaning: T`Distance traveled, such as miles. It is a length.` },
            { symbol: "r", meaning: T`Rate, which here is speed, such as miles per hour (mph). It must be more than $0$.` },
            { symbol: "t", meaning: T`Time spent traveling, such as hours.` },
            { symbol: T`\dfrac{d}{r}`, meaning: T`The fraction bar means divide: distance divided by speed.` },
          ],
          use: T`Use $d=rt$ when you want a distance. Use $t=\dfrac{d}{r}$ when you want a time. The units have to match: miles with miles per hour gives hours.`,
          example: T`A car goes $240$ miles at $60$ mph. Time $=\dfrac{240}{60}=4$ hours.`,
        },
        {
          type: "equation",
          name: "Equal-time ratio",
          latex: T`\frac{d_1}{r_1}=\frac{d_2}{r_2}`,
          inWords: T`The distance of trip one divided by its speed equals the distance of trip two divided by its speed.`,
          symbols: [
            { symbol: T`d_1,\ d_2`, meaning: T`The distances of trip one and trip two. The small lowered numbers $1$ and $2$ are **subscripts**: labels, not multipliers.` },
            { symbol: T`r_1,\ r_2`, meaning: T`The speeds of trip one and trip two.` },
            { symbol: T`\dfrac{d_1}{r_1}`, meaning: T`The time for trip one, since time is distance over speed.` },
          ],
          use: T`Use it when two trips take the **same time**. Each side is a time, so the equation says the two times are equal. Both speeds must be more than $0$.`,
          example: T`Trip one: $60$ miles at $30$ mph, $\dfrac{60}{30}=2$. Trip two: $100$ miles at $50$ mph, $\dfrac{100}{50}=2$. The two times are equal.`,
          formulaId: "u6.distance-rate-time",
        },
        {
          type: "equation",
          name: "Speed with a current or wind",
          latex: T`r_{\text{with}}=b+c,\qquad r_{\text{against}}=b-c`,
          inWords: T`Traveling with the current or wind, your speed is your own speed plus the current's. Traveling against it, your speed is your own speed minus the current's.`,
          symbols: [
            { symbol: "b", meaning: T`Your own speed with no current or wind (for a boat, the "still-water" speed; for a plane, the "air" speed).` },
            { symbol: "c", meaning: T`The speed of the current or wind.` },
            { symbol: T`r_{\text{with}}`, meaning: T`Your actual speed downstream or with a tailwind.` },
            { symbol: T`r_{\text{against}}`, meaning: T`Your actual speed upstream or into a headwind.` },
          ],
          use: T`Use it to write the speeds in $\dfrac{d_1}{r_1}=\dfrac{d_2}{r_2}$. For the trip to be possible, $b>c$ so the upstream speed $b-c$ is positive.`,
          example: T`A boat with $b=10$ mph in a $2$ mph current goes $10+2=12$ mph downstream and $10-2=8$ mph upstream.`,
        },
        {
          type: "visual",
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
          type: "callout",
          tone: "why",
          text: T`A current pushes a boat along when it goes the same way, so the boat covers more ground each hour: speed $b+c$. Going against the current, the water carries the boat backward by $c$ each hour, so the boat covers less ground: speed $b-c$. The same reasoning holds for a plane in a tailwind or headwind.`,
        },
      ],
      subsections: [
        {
          id: "cross-multiply",
          title: "Solving a fraction equal to a fraction",
          blocks: [
            {
              type: "text",
              text: T`Equal-time problems give one fraction on each side: $\dfrac{A}{B}=\dfrac{C}{D}$. Multiply both sides by $B\times D$ and the denominators cancel, leaving $A\times D=C\times B$. This shortcut is **cross-multiplying**. It only works when there is exactly one fraction on each side, and when $B\ne0$ and $D\ne0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "distance-examples",
      title: "Worked examples: distance problems",
      blocks: [
        {
          type: "example",
          title: "Two vehicles, same time",
          problem: T`A car travels $240$ miles in the same time a truck travels $160$ miles. The car's speed is $20$ mph faster than the truck's. Find both speeds.`,
          steps: [
            { text: T`Let $x$ be the truck's speed in mph. The car is $20$ mph faster, so its speed is $x+20$.`, math: T`\text{truck: } x,\qquad \text{car: } x+20` },
            { text: T`The times are equal, and time is distance divided by speed. Write the car's time equal to the truck's time.`, math: T`\frac{240}{x+20}=\frac{160}{x}` },
            { text: T`There is one fraction on each side, so cross-multiply: multiply the top of each fraction by the bottom of the other. This needs $x\ne0$ and $x\ne-20$.`, math: T`240x=160(x+20)` },
            { text: T`Distribute the $160$ over the parentheses: $160\times x=160x$ and $160\times20=3200$.`, math: T`240x=160x+3200` },
            { text: T`Subtract $160x$ from both sides to collect the $x$ terms, then divide by $80$.`, math: T`80x=3200\ \Rightarrow\ x=40` },
            { text: T`The question asks for **both** speeds. Find the car's: $x+20=40+20=60$.`, math: T`\text{car}=60\ \text{mph}` },
            { text: T`Check the times: $\dfrac{240}{60}=4$ hours and $\dfrac{160}{40}=4$ hours. They match.` },
          ],
          answer: T`Truck $40$ mph, car $60$ mph.`,
        },
        {
          type: "example",
          title: "Boat and current",
          problem: T`A boat goes $45$ miles downstream in the same time it goes $27$ miles upstream. The current is $6$ mph. What is the boat's speed in still water?`,
          steps: [
            { text: T`Let $b$ be the still-water speed. Downstream the current helps, upstream it hurts.`, math: T`\text{downstream}=b+6,\qquad \text{upstream}=b-6` },
            { text: T`The times are equal, so distance over speed is the same for both trips.`, math: T`\frac{45}{b+6}=\frac{27}{b-6}` },
            { text: T`Cross-multiply. This needs $b\ne-6$ and $b\ne6$, and the boat can only go upstream if $b>6$.`, math: T`45(b-6)=27(b+6)` },
            { text: T`Distribute: $45\times b=45b$, $45\times6=270$, $27\times b=27b$, $27\times6=162$.`, math: T`45b-270=27b+162` },
            { text: T`Subtract $27b$ from both sides and add $270$ to both sides to collect the numbers.`, math: T`18b=432` },
            { text: T`Divide both sides by $18$.`, math: T`b=24` },
            { text: T`Check: downstream $\dfrac{45}{24+6}=\dfrac{45}{30}=1.5$ hours. Upstream $\dfrac{27}{24-6}=\dfrac{27}{18}=1.5$ hours. They match, and $24>6$.` },
          ],
          answer: T`$24$ mph.`,
        },
        {
          type: "try",
          prompt: T`A plane flies $450$ miles with a tailwind in the same time it flies $330$ miles against it. The wind speed is $30$ mph. Find the plane's speed in still air.`,
          answer: T`$195$ mph. $\dfrac{450}{p+30}=\dfrac{330}{p-30}$ gives $450p-13500=330p+9900$, so $120p=23400$ and $p=195$. Check: $\dfrac{450}{225}=2$ and $\dfrac{330}{165}=2$.`,
          hint: T`With the wind the speed is $p+30$. Against it, $p-30$.`,
        },
        {
          type: "try",
          prompt: T`A bus travels $150$ miles in the time a car travels $200$ miles. The car is $10$ mph faster than the bus. How fast is each?`,
          answer: T`Bus $30$ mph, car $40$ mph. $\dfrac{150}{x}=\dfrac{200}{x+10}$ gives $150x+1500=200x$, so $50x=1500$ and $x=30$. Check: $\dfrac{150}{30}=5$ and $\dfrac{200}{40}=5$.`,
          hint: T`Let $x$ be the bus speed, so the car is $x+10$.`,
        },
      ],
    },
    {
      id: "number-and-cost",
      title: "Reciprocal and average-cost problems",
      blocks: [
        {
          type: "text",
          text: T`These two types do not involve time. They still turn into equations with a variable on the bottom of a fraction.`,
        },
      ],
      subsections: [
        {
          id: "reciprocal",
          title: "A number and its reciprocal",
          blocks: [
            {
              type: "text",
              text: T`"A number minus $4$ times its reciprocal is $3$" translates piece by piece. Call the number $x$. Its reciprocal is $\dfrac{1}{x}$. "$4$ times its reciprocal" is $4\cdot\dfrac{1}{x}=\dfrac{4}{x}$. "Minus" is subtraction and "is" means equals.`,
            },
            {
              type: "equation",
              name: "Number and reciprocal equation",
              latex: T`x-\frac{4}{x}=3`,
              inWords: T`A number, minus four times its reciprocal, equals three.`,
              symbols: [
                { symbol: "x", meaning: T`The unknown number. It cannot be $0$, because $0$ has no reciprocal.` },
                { symbol: T`\dfrac{4}{x}`, meaning: T`Four times the reciprocal of $x$.` },
                { symbol: "3", meaning: T`The value the problem says the expression equals.` },
              ],
              use: T`Use this pattern when a problem says "a number plus or minus a multiple of its reciprocal". Multiply every term by $x$ to clear the fraction. The result is a **quadratic** (an equation with an $x^2$ term) with up to two answers, so check each one.`,
              example: T`Test $x=4$ in $x-\dfrac{4}{x}$: $4-\dfrac{4}{4}=4-1=3$, so $4$ makes the equation true.`,
            },
          ],
        },
        {
          id: "average-cost",
          title: "Average cost per person",
          blocks: [
            {
              type: "text",
              text: T`An **average** is a total divided by how many things share it. If a rental has a fixed fee plus a charge for each person, the total depends on how many people come. Dividing that total by the number of people gives the average cost per person.`,
            },
            {
              type: "equation",
              name: "Average cost per person",
              latex: T`A(x)=\frac{F+px}{x}`,
              inWords: T`The average cost for $x$ people equals the fixed fee plus the per-person price times $x$, all divided by $x$.`,
              symbols: [
                { symbol: T`A(x)`, meaning: T`Function notation: "the average cost $A$ when there are $x$ people". The parentheses show the input, not a multiplication.` },
                { symbol: "F", meaning: T`The fixed fee, in dollars. It is paid once no matter how many people come.` },
                { symbol: "p", meaning: T`The charge per person, in dollars.` },
                { symbol: "x", meaning: T`The number of people. It must be a whole number more than $0$.` },
                { symbol: T`F+px`, meaning: T`The total cost: the fixed fee plus $p$ dollars for each of the $x$ people.` },
              ],
              use: T`Use it when a fixed cost is shared by $x$ people who also each pay a per-person charge. Set $A(x)$ equal to a target and solve for $x$.`,
              example: T`A room costs \$120 plus \$6 per child. For $x=10$ children: $\dfrac{120+6(10)}{10}=\dfrac{180}{10}=18$ dollars each.`,
              formulaId: "u6.average-cost",
            },
          ],
        },
      ],
    },
    {
      id: "number-cost-examples",
      title: "Worked examples: reciprocals and cost",
      blocks: [
        {
          type: "example",
          title: "A number minus 4 times its reciprocal",
          problem: T`A number minus $4$ times its reciprocal equals $3$. Find the number.`,
          steps: [
            { text: T`Call the number $x$ and write the sentence as an equation. Note $x\ne0$.`, math: T`x-\frac{4}{x}=3` },
            { text: T`Multiply **every** term by $x$ to clear the fraction. $x\cdot x=x^2$, $x\cdot\dfrac{4}{x}=4$, and $x\cdot3=3x$.`, math: T`x^2-4=3x` },
            { text: T`Move everything to one side by subtracting $3x$, so the equation equals $0$. A quadratic must be set to $0$ before you factor it.`, math: T`x^2-3x-4=0` },
            { text: T`Factor, which means rewrite as two brackets multiplied together. Find two numbers that multiply to the last number $-4$ and add to the middle number $-3$. Those are $-4$ and $1$, because $(-4)(1)=-4$ and $-4+1=-3$. If a quadratic does not factor, use the quadratic formula from the quadratics notes.`, math: T`(x-4)(x+1)=0` },
            { text: T`A product is $0$ only when one factor is $0$. Set each factor to $0$.`, math: T`x=4\quad\text{or}\quad x=-1` },
            { text: T`Check both in the original. $x=4$: $4-\dfrac{4}{4}=4-1=3$. $x=-1$: $-1-\dfrac{4}{-1}=-1+4=3$. Both work, and neither is $0$.` },
          ],
          answer: T`$x=4$ or $x=-1$.`,
        },
        {
          type: "example",
          title: "Average cost per child",
          problem: T`A party room costs a fixed \$120 plus \$6 per child. How many children make the average cost \$10 per child?`,
          steps: [
            { text: T`Total cost for $x$ children is $120+6x$. The average is the total divided by $x$, and we want it to equal $10$.`, math: T`\frac{120+6x}{x}=10` },
            { text: T`Multiply both sides by $x$ to clear the fraction. This needs $x\ne0$.`, math: T`120+6x=10x` },
            { text: T`Subtract $6x$ from both sides to collect the $x$ terms.`, math: T`120=4x` },
            { text: T`Divide both sides by $4$.`, math: T`x=30` },
            { text: T`Check: total is $120+6(30)=120+180=300$ dollars, and $\dfrac{300}{30}=10$ dollars per child.` },
          ],
          answer: T`$30$ children.`,
        },
        {
          type: "try",
          prompt: T`A number plus $12$ times its reciprocal equals $7$. Find all such numbers.`,
          answer: T`$x=3$ or $x=4$. $x+\dfrac{12}{x}=7$ gives $x^2+12=7x$, so $x^2-7x+12=0$ and $(x-3)(x-4)=0$. Check: $3+\dfrac{12}{3}=7$ and $4+\dfrac{12}{4}=7$.`,
          hint: T`Multiply every term by $x$, then move everything to one side.`,
        },
        {
          type: "try",
          prompt: T`A hall costs a fixed \$200 plus \$5 per guest. For how many guests is the average cost \$9 per guest?`,
          answer: T`$50$ guests. $\dfrac{200+5x}{x}=9$ gives $200+5x=9x$, so $200=4x$ and $x=50$. Check: $\dfrac{200+250}{50}=\dfrac{450}{50}=9$.`,
          hint: T`Multiply both sides by $x$, then collect the $x$ terms on one side.`,
        },
      ],
    },
    {
      id: "models",
      title: "Rational models: concentration over time",
      blocks: [
        {
          type: "text",
          text: T`Some real formulas are rational functions. A **model** is a formula that describes a real situation. The one in your teacher Mr. Gloade's notes tracks how much medicine is in the blood. The amount is called the **concentration**, measured in mg/dl (milligrams of drug in each deciliter of blood; both are just small units of weight and volume). At first there is none, then the amount rises, reaches a peak, and falls again as the body clears the drug.`,
        },
        {
          type: "equation",
          name: "Concentration model",
          latex: T`C(t)=\frac{kt}{t^2+m}`,
          inWords: T`The concentration at time $t$ equals the constant $k$ times $t$, divided by $t$ squared plus the constant $m$.`,
          symbols: [
            { symbol: T`C(t)`, meaning: T`Function notation: the concentration (for example in mg/dl) at time $t$. The $t$ in parentheses is the input.` },
            { symbol: "t", meaning: T`Time since the dose, in hours. Here $t\ge0$.` },
            { symbol: "k", meaning: T`A positive constant that scales the concentration up or down.` },
            { symbol: "m", meaning: T`A positive constant. Because $m>0$, the denominator $t^2+m$ is never $0$.` },
            { symbol: T`t^2`, meaning: T`The exponent $2$ means $t\times t$.` },
          ],
          use: T`Use it to find the concentration at a time (substitute $t$) or to find the time when the concentration reaches a level (set $C(t)$ equal to that level and solve). The peak (the highest concentration) happens at $t=\sqrt{m}$, where $\sqrt{m}$ means "the positive number that, multiplied by itself, gives $m$". For example $\sqrt{25}=5$.`,
          example: T`For $k=50$ and $m=25$, at $t=4$: $C(4)=\dfrac{50\cdot4}{4^2+25}=\dfrac{200}{16+25}=\dfrac{200}{41}\approx4.88$.`,
          formulaId: "u6.rational-model",
        },
        {
          type: "equation",
          name: "Solving for the time when the level is c",
          latex: T`c\,t^2-k\,t+c\,m=0`,
          inWords: T`If the concentration equals the level $c$, you get a quadratic in $t$ with $c$ as the leading number, $-k$ in the middle and $c\,m$ at the end.`,
          symbols: [
            { symbol: "c", meaning: T`The concentration level you are asked about, such as $4$ mg/dl.` },
            { symbol: T`c\,m`, meaning: T`The constant $c$ times the constant $m$ (no operation sign means multiply).` },
            { symbol: T`k,\ m,\ t`, meaning: T`As in the model above.` },
          ],
          use: T`It comes from setting $\dfrac{kt}{t^2+m}=c$, multiplying both sides by $t^2+m$ to get $kt=c(t^2+m)$, then moving all terms to one side. Solve the quadratic by factoring or the quadratic formula. Each positive root is a valid time.`,
          example: T`With $k=50$, $m=25$, $c=4$: $4t^2-50t+100=0$.`,
        },
        {
          type: "callout",
          tone: "why",
          text: T`When $C(t)=c$ produces **two** positive times, that is exactly what the story says should happen. The concentration climbs through level $c$ on its way up to the peak, and then falls back through level $c$ on its way down. So both roots are real times, not extraneous.`,
        },
      ],
    },
    {
      id: "model-example",
      title: "Worked example: the concentration model",
      blocks: [
        {
          type: "example",
          title: "Antibiotic concentration",
          problem: T`The concentration of an antibiotic in the blood is $C(t)=\dfrac{50t}{t^2+25}$ mg/dl, $t$ hours after a dose. (a) Find $C(4)$. (b) When is $C(t)=4$? (c) The drug works when $C\ge4$. For which times is it effective?`,
          steps: [
            { text: T`(a) Substitute $t=4$ everywhere. Square first: $4^2=16$. Then add in the denominator: $16+25=41$. The numerator is $50\times4=200$.`, math: T`C(4)=\frac{50(4)}{4^2+25}=\frac{200}{41}\approx4.88\ \text{mg/dl}` },
            { text: T`(b) Set $C(t)=4$. The denominator $t^2+25$ is never $0$ (a square is never negative, so it is at least $25$), so there is no excluded value.`, math: T`\frac{50t}{t^2+25}=4` },
            { text: T`Multiply both sides by $t^2+25$ to clear the fraction. The left side becomes $50t$. The right side becomes $4(t^2+25)=4t^2+100$.`, math: T`50t=4t^2+100` },
            { text: T`Move everything to one side by subtracting $50t$ from both sides, so the equation equals $0$.`, math: T`4t^2-50t+100=0` },
            { text: T`Every term has a factor of $2$, so divide the whole equation by $2$ to make the numbers smaller.`, math: T`2t^2-25t+50=0` },
            { text: T`Factor. The first number $2$ times the last number $50$ is $100$. Find two numbers that multiply to $100$ and add to $-25$: they are $-5$ and $-20$. Use them to split the middle term, then pull out a common factor from each pair: $2t^2-5t-20t+50=t(2t-5)-10(2t-5)=(2t-5)(t-10)$.`, math: T`(2t-5)(t-10)=0` },
            { text: T`Set each factor to $0$: $2t-5=0$ gives $t=\dfrac{5}{2}=2.5$ and $t-10=0$ gives $t=10$. Check $t=2.5$: $\dfrac{50(2.5)}{6.25+25}=\dfrac{125}{31.25}=4$. Check $t=10$: $\dfrac{500}{125}=4$. Both work.`, math: T`t=2.5\ \text{or}\ t=10` },
            { text: T`(c) The peak is at $t=\sqrt{25}=5$, with $C(5)=\dfrac{250}{50}=5$. That is above $4$. A check outside the roots confirms it falls below: $C(1)=\dfrac{50}{26}\approx1.92<4$ and $C(20)=\dfrac{1000}{425}\approx2.35<4$. So the drug is at least $4$ between the two roots.`, math: T`2.5\le t\le10` },
          ],
          answer: T`(a) about $4.88$ mg/dl. (b) $t=2.5$ hours and $t=10$ hours. (c) The drug is effective for $2.5\le t\le10$ hours.`,
        },
        {
          type: "try",
          prompt: T`For $C(t)=\dfrac{50t}{t^2+25}$, find $C(5)$ and $C(10)$.`,
          answer: T`$C(5)=\dfrac{250}{25+25}=\dfrac{250}{50}=5$ mg/dl and $C(10)=\dfrac{500}{100+25}=\dfrac{500}{125}=4$ mg/dl.`,
          hint: T`Substitute the time, square it, add $25$, and divide.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          text: T`**Adding or averaging the times.** "$3$ hours and $5$ hours, so together $8$ hours" or "$4$ hours" is wrong. Together is faster than either alone. Add the **rates** $\dfrac{1}{3}+\dfrac{1}{5}$ instead.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Adding the drain.** A drain, leak or anything that undoes the work has its rate **subtracted**. Ask "does this help finish the job or undo it?" before choosing a sign.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Wrong sign for current or wind.** Downstream or with a tailwind is $b+c$. Upstream or into a headwind is $b-c$. Draw a quick arrow to see which way the current pushes.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Answering with the helper variable.** If $x$ is the truck's speed and the question asks for the car, report $x+20$, not $x$. Reread the last sentence of the problem before you write the answer.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Mixed units.** Rates only add when they are per the same unit of time. Convert all times to hours, or all to minutes, before writing the equation.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Throwing out a good answer, or keeping a bad one.** In the antibiotic model both $t=2.5$ and $t=10$ are valid. Reject an answer only if it fails the original equation, makes a denominator $0$, or breaks the story (for example a negative speed). Always check.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How it shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            T`**Equal-time travel.** Two vehicles, a boat with a current or a plane with a wind. You set up $\dfrac{d_1}{r_1}=\dfrac{d_2}{r_2}$ and cross-multiply.`,
            T`**Shared work.** Two or more workers (sometimes in minutes), or hoses with a drain. You add rates, multiply by the LCD, and give the exact fraction and then a decimal.`,
            T`**Number and reciprocal.** One quadratic with two answers (or one double answer). Check each.`,
            T`**Average cost.** A fixed fee plus a per-person charge, with a whole-number answer.`,
            T`**Concentration model.** Evaluate at a time, then solve $C(t)=4$ and interpret both times.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: T`On every problem: define your variable, write the equation, clear fractions by multiplying every term, solve, **check in the original**, and answer the exact question with units.`,
        },
      ],
    },
    {
      id: "compare",
      title: "Comparing the four problem types",
      blocks: [
        {
          type: "table",
          headers: ["Type", "Key relationship", "Typical equation", "Excluded or special"],
          rows: [
            ["Shared work", "Rates add (subtract for a drain)", "$\\dfrac{1}{a}+\\dfrac{1}{b}=\\dfrac{1}{t}$", "$t>0$; same units; with no drain, $t$ is less than the fastest time"],
            ["Distance, equal times", "$t=\\dfrac{d}{r}$", "$\\dfrac{d_1}{r_1}=\\dfrac{d_2}{r_2}$", "Speeds more than $0$; upstream needs $b>c$"],
            ["Number and reciprocal", "Reciprocal of $x$ is $\\dfrac{1}{x}$", "$x-\\dfrac{4}{x}=3$", "$x\\ne0$; may have two answers"],
            ["Average cost", "Total divided by $x$", "$\\dfrac{F+px}{x}=\\text{target}$", "$x>0$, whole number"],
            ["Concentration model", "Evaluate or solve $C(t)=c$", "$\\dfrac{kt}{t^2+m}=c$", "Both roots may be valid times"],
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["Work rate", "A job taking $a$ hours alone is $\\dfrac{1}{a}$ job per hour", "$3$ hours alone gives $\\dfrac{1}{3}$ per hour"],
      ["Shared work", "Add rates; subtract a drain; set equal to $\\dfrac{1}{t}$", "$\\dfrac{1}{3}+\\dfrac{1}{5}=\\dfrac{1}{t}$ gives $t=\\dfrac{15}{8}$ hours"],
      ["Clearing fractions", "Multiply every term on both sides by the LCD", "$15t$ turns $\\dfrac{1}{3}+\\dfrac{1}{5}=\\dfrac{1}{t}$ into $5t+3t=15$"],
      ["Distance and time", "$t=\\dfrac{d}{r}$; equal times give $\\dfrac{d_1}{r_1}=\\dfrac{d_2}{r_2}$", "$\\dfrac{240}{x+20}=\\dfrac{160}{x}$ gives truck $40$, car $60$"],
      ["Current and wind", "With it: $b+c$. Against it: $b-c$", "$\\dfrac{45}{b+6}=\\dfrac{27}{b-6}$ gives $b=24$ mph"],
      ["Number and reciprocal", "Multiply every term by $x$, get a quadratic, check both roots", "$x-\\dfrac{4}{x}=3$ gives $x=4$ or $x=-1$"],
      ["Average cost", "$\\dfrac{F+px}{x}$ equals the target; multiply by $x$", "$\\dfrac{120+6x}{x}=10$ gives $x=30$"],
      ["Concentration model", "Substitute to evaluate; set $C(t)=c$ and solve the quadratic", "$C(4)\\approx4.88$; $C(t)=4$ at $t=2.5$ and $t=10$"],
      ["Always check", "Reasonable size, units, original equation, exact question", "With no drain, together time is less than the fastest worker's time"],
    ],
  },
  practice: [
    "u6.work-problems.together",
    "u6.work-problems.unknown-time",
    "u6.work-problems.travel",
    "u6.work-problems.model",
    "u6.solve-rational.linear",
    "u6.solve-rational.quadratic",
  ],
};
