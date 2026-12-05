import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u7-trig-applications",
  objectives: [
    "I can write a cosine model $y=\\pm a\\cos\\!\\left(\\frac{2\\pi}{T}t\\right)+d$ from a description of a wheel, tide, season or jump rope.",
    "I can decide between $+a\\cos$ and $-a\\cos$ from where the quantity starts.",
    "I can evaluate a model at a given time, converting units first and using radian mode.",
    "I can change a model when the amplitude, speed or midline of the situation changes, and say what each number means.",
  ],
  intuition: r`Many things in the real world repeat: a Ferris wheel, the tide, the number of daylight hours, a skipping rope. To model one, answer four questions. How high does it go and how low (that gives the amplitude and midline)? How long does one cycle take (the period)? Does it start at the top or the bottom (cosine or upside-down cosine)? Then plug in the time. The model is just the sinusoid from the last lesson with units and a story.`,
  vocabulary: [
    { term: "Model", definition: "An equation that describes how a real quantity changes, here a sinusoid in time." },
    { term: "Amplitude", definition: r`Half the distance from the maximum to the minimum: $\dfrac{\max-\min}{2}$.` },
    { term: "Midline", definition: r`The average of the maximum and minimum: $\dfrac{\max+\min}{2}$. In the model it is the number added at the end.` },
    { term: "Period", definition: "The length of one complete cycle, measured in the same unit as $t$ (seconds, minutes, hours or days)." },
    { term: "Radian mode", definition: r`The calculator setting that interprets the input of $\cos$ as radians. The $2\pi t/T$ inside the cosine is in radians, so degree mode gives wrong answers.` },
  ],
  formulaIds: [
    "u7.cosine-model",
    "u7.amplitude",
    "u7.midline",
    "u7.period",
    "u7.period-from-count",
    "u7.wheel-extremes",
  ],
  sections: [
    {
      id: "choose-start",
      title: "Cosine, or upside-down cosine?",
      body: r`A cosine starts at its maximum. A negative cosine, $-a\cos$, starts at its minimum. So decide where the quantity is at time $t=0$:

- starts at its **highest** value: $y=+a\cos(\dots)+d$
- starts at its **lowest** value: $y=-a\cos(\dots)+d$

A rider who boards at the bottom of a wheel starts at the minimum, so the model is an upside-down cosine. Daylight hours on the summer solstice (the longest day) start at the maximum, so it is a plain cosine. Because both use cosine there is never a phase shift to worry about.`,
      visual: { kind: "ferris-wheel", props: { radius: 25, center: 30, period: 5 }, caption: "Watch where the rider is at t = 0: that tells you the sign of a." },
    },
    {
      id: "recipe",
      title: "Four steps to a model",
      body: r`1. **Amplitude** $a=\dfrac{\max-\min}{2}$ (the radius of a wheel, never the diameter).
2. **Midline** $d=\dfrac{\max+\min}{2}$ (the axle height).
3. **Period** $T$ from the story. If you are given a count, $T=\dfrac{\text{total time}}{\text{number of cycles}}$.
4. **Inside the cosine** put $\dfrac{2\pi}{T}t$, and choose the sign of $a$ from the start.

$$y=\pm a\cos\!\left(\frac{2\pi}{T}\,t\right)+d$$

Finally, check $t=0$: the model should give the maximum or minimum you expect.`,
      callout: { tone: "warning", text: r`Never write $\cos(Tt)$ or $\cos(t/T)$. The period goes in the denominator along with $2\pi$: $\cos\!\left(\dfrac{2\pi t}{T}\right)$. A $3$-minute wheel is $\cos\!\left(\dfrac{2\pi t}{3}\right)$, not $\cos(3t)$.` },
    },
    {
      id: "evaluate",
      title: "Using the model: units and radians",
      body: r`To answer "how high at time $t$?", substitute $t$ and evaluate.

- **Match the units.** If the period is in minutes and the story says $42$ seconds, use $t=\dfrac{42}{60}=0.7$ minutes.
- **Use radian mode.** The input to cosine is the number $\dfrac{2\pi t}{T}$ in radians.
- **Round last**, to the place the problem asks for (often $0.01$).

Sanity check with the key points: at a quarter-period you should be at the midline, at half a period at the opposite extreme.`,
      callout: { tone: "tip", text: r`Before using a calculator, ask whether $t$ is a nice fraction of the period. If $t=\dfrac{T}{6}$ the angle is $\dfrac{\pi}{3}$ and $\cos=\dfrac12$ exactly.` },
    },
    {
      id: "other-contexts",
      title: "Seasons, tides and ropes",
      body: r`The same recipe works anywhere. Daylight hours repeat every year ($T=365.25$ days). Suppose a northern city has $15.4$ hours of daylight on the longest day (June 21) and $8.6$ on the shortest. Then $a=\dfrac{15.4-8.6}{2}=3.4$, $d=\dfrac{15.4+8.6}{2}=12$, and it starts at the maximum, so

$$y=3.4\cos\!\left(\frac{2\pi}{365.25}\,t\right)+12$$

where $t$ is days after June 21. On July 21, $30$ days later, $y\approx14.96$ hours.

For a jump rope, the period comes from a count: $10$ jumps in $4$ seconds is $T=0.4$ s, and the height starts at its lowest, so $-a\cos$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [0, 366],
          y: [6, 18],
          curves: [{ kind: "fn", expr: "3.4*cos(2*pi*x/365.25)+12", domain: [0, 366], tone: "accent" }],
          hlines: [{ y: 12, tone: "muted", label: "midline 12 h" }],
          points: [
            { x: 0, y: 15.4, label: "June 21: 15.4", tone: "accent" },
            { x: 182.625, y: 8.6, label: "Dec 21: 8.6", tone: "accent" },
          ],
          xLabel: "days after June 21",
          yLabel: "daylight (h)",
          caption: "Daylight over one year: y = 3.4 cos(2πt/365.25) + 12.",
        },
      },
    },
    {
      id: "modify",
      title: "What changes when the situation changes",
      body: r`Each number in the model has a meaning, so you can predict how a change shows up.

- Twice as high a jump: the amplitude and the midline both double (the rope still starts on the ground).
- Twice as fast: the period is **halved**, so the number multiplying $t$ doubles.
- A bigger wheel: amplitude grows, and the midline rises if the axle is higher.

A model change is a transformation: vertical stretch for $a$, horizontal compression for the period.`,
      callout: { tone: "teacher", text: r`Mr. Gloade's jump-rope problem doubles both the jump height and the speed, then asks for the new function. Write the amplitude, midline and period for the new situation, then rebuild the formula.` },
    },
  ],
  examples: [
    {
      id: "u7-ta-ex1",
      title: "Write a wheel model",
      difficulty: 1,
      problem: r`A Ferris wheel has diameter $60$ m, its axle is $40$ m above the ground and one turn takes $6$ minutes. A rider boards at the bottom. Write the height $y$ in meters as a function of time $t$ in minutes.`,
      steps: [
        { text: "Amplitude is the radius, half the diameter.", math: r`a=30` },
        { text: "Midline is the axle height.", math: r`d=40` },
        { text: "The coefficient of $t$ is $\\frac{2\\pi}{T}$.", math: r`\frac{2\pi}{6}=\frac{\pi}{3}` },
        { text: "The rider starts at the minimum, so use a negative cosine.", math: r`y=-30\cos\!\left(\frac{\pi}{3}t\right)+40` },
        { text: "Check $t=0$: it should be the bottom, $40-30=10$ m.", math: r`-30\cos0+40=10\ \checkmark` },
      ],
      answer: r`$y=-30\cos\!\left(\dfrac{\pi}{3}t\right)+40$`,
    },
    {
      id: "u7-ta-ex2",
      title: "Evaluate at a time",
      difficulty: 2,
      problem: r`A wheel has diameter $70$ m, axle height $45$ m and period $4$ minutes, and the rider boards at the bottom. How high is the rider after $1.5$ minutes? Round to the nearest hundredth.`,
      steps: [
        { text: "Build the model: $a=35$, $d=45$, and $\\frac{2\\pi}{4}=\\frac{\\pi}{2}$.", math: r`y=-35\cos\!\left(\frac{\pi}{2}t\right)+45` },
        { text: "Substitute $t=1.5$ and simplify the angle.", math: r`y=-35\cos\!\left(\frac{3\pi}{4}\right)+45` },
        { text: "In radian mode, $\\cos\\frac{3\\pi}{4}=-\\frac{\\sqrt2}{2}\\approx-0.7071$. A negative times a negative is positive.", math: r`y=-35(-0.7071)+45=24.75+45` },
        { text: "Add and round. Sanity check: $1.5$ min is between the axle level ($1$ min, $45$ m) and the top ($2$ min, $80$ m), so the answer should be between those.", math: r`y\approx69.75\text{ m}` },
      ],
      answer: r`About $69.75$ m.`,
    },
    {
      id: "u7-ta-ex3",
      title: "Convert the units first",
      difficulty: 3,
      problem: r`A wheel has diameter $40$ ft, axle height $28$ ft and period $3$ minutes. A rider boards at the bottom. How high is the rider after $50$ seconds? Round to $0.01$ ft.`,
      steps: [
        { text: "Model: radius $20$, midline $28$, coefficient $\\frac{2\\pi}{3}$.", math: r`y=-20\cos\!\left(\frac{2\pi}{3}t\right)+28` },
        { text: "The model uses minutes, so convert $50$ seconds.", math: r`t=\frac{50}{60}=\frac56\text{ min}` },
        { text: "Compute the angle: $\\frac{2\\pi}{3}\\cdot\\frac56=\\frac{5\\pi}{9}$ radians (that is $100^\\circ$).", math: r`y=-20\cos\!\left(\frac{5\pi}{9}\right)+28` },
        { text: "Calculator in radian mode: $\\cos\\frac{5\\pi}{9}\\approx-0.17365$.", math: r`y\approx-20(-0.17365)+28=3.473+28` },
        { text: "Round. The rider has gone past the axle level ($28$ ft), which fits $50$ s being a bit more than a quarter of $180$ s.", math: r`y\approx31.47\text{ ft}` },
      ],
      answer: r`About $31.47$ ft.`,
    },
    {
      id: "u7-ta-ex4",
      title: "Jump rope, doubled",
      difficulty: 4,
      problem: r`A jump rope's midpoint rises $6$ inches off the ground at its highest and takes $3.6$ seconds for $9$ turns. Its height starts at the ground. (a) Write a model. (b) Write the model if both the height and the speed are doubled.`,
      steps: [
        { text: "Amplitude is half the total height range, $6$ in. above the ground gives max $6$, min $0$.", math: r`a=\frac{6-0}{2}=3,\qquad d=\frac{6+0}{2}=3` },
        { text: "The period comes from the count: total time over number of turns.", math: r`T=\frac{3.6}{9}=0.4\text{ s}` },
        { text: "It starts at the minimum, so a negative cosine with $\\frac{2\\pi}{0.4}=5\\pi$.", math: r`y=-3\cos(5\pi t)+3` },
        { text: "Doubling the height doubles the max: $12$ in. So amplitude $6$ and midline $6$.", math: r`a=6,\qquad d=6` },
        { text: "Doubling the speed halves the period, $0.2$ s, so the coefficient doubles to $\\frac{2\\pi}{0.2}=10\\pi$.", math: r`y=-6\cos(10\pi t)+6` },
      ],
      answer: r`(a) $y=-3\cos(5\pi t)+3$.  (b) $y=-6\cos(10\pi t)+6$.`,
    },
    {
      id: "u7-ta-ex5",
      title: "Tide model, with a clock",
      difficulty: 5,
      problem: r`At a harbor the tide is highest, $6.8$ ft, at $2{:}00$ pm and lowest, $1.2$ ft, $6.2$ hours later. Let $t$ be hours after $2{:}00$ pm. (a) Write a model. (b) Find the tide height at $5{:}30$ pm. (c) At what time is the next low tide after $2{:}00$ pm, and what is the next high tide?`,
      steps: [
        { text: "Amplitude and midline from the extremes.", math: r`a=\frac{6.8-1.2}{2}=2.8,\qquad d=\frac{6.8+1.2}{2}=4` },
        { text: "High to low is HALF a cycle, so the period is double $6.2$.", math: r`T=2(6.2)=12.4\text{ h}` },
        { text: "It starts at the maximum at $t=0$, so a positive cosine.", math: r`y=2.8\cos\!\left(\frac{2\pi}{12.4}t\right)+4` },
        { text: "$5{:}30$ pm is $t=3.5$. Evaluate the angle first: $\\frac{2\\pi(3.5)}{12.4}\\approx1.7735$ radians.", math: r`y\approx2.8\cos(1.7735)+4=2.8(-0.2013)+4` },
        { text: "Compute and round.", math: r`y\approx3.44\text{ ft}` },
        { text: "The low tide is at half a period: $6.2$ h after $2{:}00$ pm, that is $8{:}12$ pm. The next high tide is a full period, $12.4$ h, after $2{:}00$ pm, that is $2{:}24$ am.", math: r`t=6.2\ (\text{low}),\qquad t=12.4\ (\text{high})` },
      ],
      answer: r`(a) $y=2.8\cos\!\left(\dfrac{2\pi}{12.4}t\right)+4$.  (b) About $3.44$ ft.  (c) Low tide at $8{:}12$ pm, next high tide at $2{:}24$ am.`,
    },
  ],
  checkpoints: [
    {
      id: "u7-ta-cp1",
      afterSection: "recipe",
      question: {
        prompt: r`A Ferris wheel has diameter $50$ m, axle height $30$ m and period $5$ minutes. A rider boards at the bottom. Write $y$ as a function of $t$ (minutes).`,
        answer: { kind: "expression", expr: "-25*cos(2*pi*t/5)+30", variables: ["t"], labels: ["y"], display: r`y=-25\cos\!\left(\frac{2\pi t}{5}\right)+30` },
        answerDisplay: r`y=-25\cos\!\left(\frac{2\pi t}{5}\right)+30`,
        inputHint: "Type like -25*cos(2*pi*t/5)+30",
        hints: [r`Amplitude is the radius, midline is the axle height, and the rider starts at the minimum.`, r`The coefficient of $t$ inside the cosine is $\dfrac{2\pi}{5}$.`],
        solution: [
          { text: "Radius and axle give the amplitude and midline.", math: r`a=25,\quad d=30` },
          { text: "Starting at the bottom, use a negative cosine with $\\frac{2\\pi}{T}$.", math: r`y=-25\cos\!\left(\frac{2\pi}{5}t\right)+30` },
        ],
        distractors: [
          { value: "25*cos(2*pi*t/5)+30", misconception: "sign-error", feedback: "This starts at the top. The rider boards at the bottom, so a is negative." },
          { value: "-50*cos(2*pi*t/5)+30", misconception: "amplitude-midline", feedback: "50 is the diameter. The amplitude is the radius." },
          { value: "-25*cos(5*t)+30", misconception: "period-frequency", feedback: "The period goes in 2pi/T, not in front of t." },
        ],
      },
    },
    { id: "u7-ta-cp2", afterSection: "recipe", question: { templateId: "u7.trig-applications.write-model", difficulty: 2 } },
    {
      id: "u7-ta-cp3",
      afterSection: "evaluate",
      question: {
        prompt: r`A wheel's model is $y=-20\cos\!\left(\dfrac{\pi}{3}t\right)+30$ with $t$ in minutes. How high is the rider at $t=2$ minutes?`,
        answer: { kind: "numeric", value: 40, exact: "40" },
        answerDisplay: "40",
        hints: [r`The angle is $\dfrac{2\pi}{3}$ radians, which has a nice exact cosine.`, r`$\cos\dfrac{2\pi}{3}=-\dfrac12$.`],
        solution: [
          { text: "Substitute $t=2$.", math: r`y=-20\cos\frac{2\pi}{3}+30` },
          { text: r`$\cos\frac{2\pi}{3}=-\frac12$, so the cosine term is $-20\cdot(-\frac12)=10$.`, math: r`y=10+30=40` },
        ],
        distractors: [
          { value: "20", misconception: "sign-error", feedback: "Careful: cos(2π/3) is negative, so -20 times it is positive." },
          { value: "10.01", misconception: "degree-radian", feedback: "That comes from a calculator in degree mode. Use radians." },
        ],
      },
    },
    { id: "u7-ta-cp4", afterSection: "evaluate", question: { templateId: "u7.trig-applications.model-eval", difficulty: 3 } },
    { id: "u7-ta-cp5", afterSection: "other-contexts", question: { templateId: "u7.trig-applications.interpret", difficulty: 2 } },
    { id: "u7-ta-cp6", afterSection: "modify", question: { templateId: "u7.trig-applications.modify", difficulty: 4 } },
    { id: "u7-ta-cp7", afterSection: "modify", question: { templateId: "u7.ferris-wheel.evaluate", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Using the diameter as the amplitude.",
      why: "Amplitude is the distance from the midline to the top, which is the radius.",
      fix: r`Halve the diameter, or compute $\dfrac{\max-\min}{2}$.`,
      id: "amplitude-midline",
    },
    {
      mistake: r`Putting the period in place of $b$: writing $\cos(3t)$ for a $3$-minute wheel.`,
      why: r`The cosine completes a cycle when its input grows by $2\pi$, so the input must be $\dfrac{2\pi}{T}t$.`,
      fix: r`Always write $b=\dfrac{2\pi}{T}$ first. For $T=3$: $\cos\!\left(\dfrac{2\pi}{3}t\right)$.`,
      id: "period-frequency",
    },
    {
      mistake: "Choosing a positive cosine when the passenger boards at the bottom.",
      why: r`At $t=0$, $\cos0=1$, so $+a\cos$ starts at the maximum. A start at the minimum needs $-a\cos$.`,
      fix: r`Plug in $t=0$ and compare with the story: bottom means the answer should be $d-a$.`,
      id: "sign-error",
    },
    {
      mistake: "Forgetting to convert seconds to minutes (or days to the unit of the period) before evaluating.",
      why: "The model's input $t$ is measured in the same unit as the period. $42$ in place of $0.7$ minutes gives the wrong point of the cycle.",
      fix: "Underline the unit of the period and convert the time given in the question before you substitute.",
      id: "arithmetic",
    },
    {
      mistake: "Calculator in degree mode.",
      why: r`The input $\dfrac{2\pi t}{T}$ is in radians. In degree mode the calculator thinks you mean tiny angles of a few degrees.`,
      fix: r`Check for "RAD" on the screen. Quick test: $\cos\pi$ should give $-1$.`,
      id: "degree-radian",
    },
    {
      mistake: "Counting days or hours incorrectly, for example June 21 to July 4 as 14 days.",
      why: "The time $t$ is the number of days AFTER the starting date, so the start day is $t=0$.",
      fix: r`Subtract: July 4 is $9+4=13$ days after June 21 ($9$ more June days plus $4$ July days).`,
    },
    {
      mistake: "Treating the lowest point as height 0.",
      why: "The minimum of a model is $d-a$, which is only $0$ if the wheel touches the ground.",
      fix: "Compute $d-a$ and use that as the starting height.",
      id: "amplitude-midline",
    },
  ],
  practice: {
    templateIds: [
      "f.right-triangle-trig.find-side",
      "f.right-triangle-trig.find-angle",
      "f.right-triangle-trig.word-problem",
      "u7.trig-applications.write-model",
      "u7.trig-applications.model-eval",
      "u7.trig-applications.interpret",
      "u7.trig-applications.modify",
      "u7.ferris-wheel.model",
      "u7.ferris-wheel.evaluate",
      "u7.sinusoid-equation.from-description",
      "u7.sinusoid-equation.from-graph",
    ],
  },
  mastery: {
    templateIds: [
      "u7.trig-applications.write-model",
      "u7.trig-applications.model-eval",
      "u7.trig-applications.interpret",
      "u7.ferris-wheel.model",
      "u7.ferris-wheel.evaluate",
    ],
    count: 5,
    difficulties: [2, 3, 4],
  },
  teacherNotes: r`Mr. Gloade's trig applications notes remind students that the calculator must be in radian mode. The Ferris wheel examples write the model as $y=\pm a\cos\!\left(\dfrac{2\pi x}{\text{period}}\right)+d$, usually an upside-down cosine because the rider starts at the bottom. He computes the amplitude as the radius or $\dfrac{\max-\min}{2}$, the midline (his "vertical shift") as $\dfrac{\max+\min}{2}$, and the period from the context, such as jump time divided by number of jumps.

Examples: a wheel of diameter $80$ m, axle $50$ m, $3$ minutes; a $30$ ft wheel with a $2$-minute period evaluated at $42$ s and $66$ s (convert to minutes first, answers to $0.01$); daylight length over a year with a $365.25$-day period; and a jump rope whose height and speed are doubled. Cosine is used throughout, so no phase shift is needed.`,
  supplemental: [
    {
      title: "Right-triangle trigonometry (SOH-CAH-TOA)",
      body: "In a right triangle, label the sides from the angle $\\theta$ you are using: **opposite** (across from $\\theta$), **adjacent** (next to $\\theta$, not the hypotenuse) and the **hypotenuse** (across from the right angle).\n\n$$\\sin\\theta=\\frac{\\text{opp}}{\\text{hyp}},\\qquad \\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}},\\qquad \\tan\\theta=\\frac{\\text{opp}}{\\text{adj}}$$\n\nExample: a ladder $10$ ft long leans against a wall and makes a $70^\\circ$ angle with the ground. How high does it reach? The wall height is opposite the angle and the ladder is the hypotenuse, so $\\sin70^\\circ=\\dfrac{h}{10}$ and $h=10\\sin70^\\circ\\approx9.4$ ft.\n\nTo find an angle, use the inverse: if the opposite side is $5$ and the adjacent side is $12$, then $\\theta=\\tan^{-1}\\!\\left(\\dfrac{5}{12}\\right)\\approx22.6^\\circ$. Set the calculator to degree mode for these problems. Angles of elevation and depression are measured from the horizontal.",
      reason: "In your study guide; not in Mr. Gloade's notes",
    },
    {
      title: "Solving for the time a model reaches a height",
      reason: "The teacher's applications only evaluate the model. Questions like \"when is the rider first at 21 m?\" are standard on NC Math 3 and appear in the practice bank at the hardest level.",
      body: r`To find $t$ for a given height, isolate the cosine, then undo it with the unit circle.

Example: a top-start wheel with $y=12\cos\!\left(\dfrac{\pi}{4}t\right)+15$ (period $8$ minutes). When is the rider at $21$ m?

$$12\cos\!\left(\tfrac{\pi}{4}t\right)+15=21\ \Rightarrow\ \cos\!\left(\tfrac{\pi}{4}t\right)=\tfrac12$$

On the unit circle cosine equals $\dfrac12$ at $\dfrac{\pi}{3}$ and $\dfrac{5\pi}{3}$ (in one turn), so $\dfrac{\pi}{4}t=\dfrac{\pi}{3}$ or $\dfrac{5\pi}{3}$. Multiply by $\dfrac{4}{\pi}$: $t=\dfrac43$ and $t=\dfrac{20}{3}$ minutes. There are two times per cycle (going down, then going up), and the pattern repeats every $8$ minutes.

For a number that is not a special value, use $\cos^{-1}$ on the calculator for the first answer $u_1$ (radians), and the second solution in the cycle is $2\pi-u_1$.`,
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 7, Day 3 table; Mistakes to avoid; Rule flashcard “Period of sin(bx)”; Formula sheet “Sine/cosine period”",
      issue: "The guide writes the period as $\\dfrac{2\\pi}{b}$ and never mentions a negative $b$.",
      correction: "Period $=\\dfrac{2\\pi}{|b|}$. For $y=\\sin(-2x)$ the period is $\\pi$; the negative sign reflects the graph and does not change the period.",
    },
    {
      source: "Your study guide — Unit 7, “Trig applications”",
      issue: "The guide's Trig Applications section is right-triangle SOH-CAH-TOA.",
      correction: "Mr. Gloade's Trig Applications is sinusoidal modeling (Ferris wheel, daylength, jump rope). Right-triangle trig is in a supplemental section below, with its own practice.",
    },
    {
      source: "Day 6 Trig Applications Notes key.pdf, p.2, example 3b (daylength on July 4)",
      issue: r`The key evaluates $y=2.17\cos\!\left(\dfrac{2\pi\cdot13}{365.25}\right)+12$ and reports $14.17$ hours, which is the maximum (day $0$). With the calculator in radian mode, $\dfrac{2\pi\cdot13}{365.25}=0.2236$ and $\cos=0.9751$, so $y=2.17(0.9751)+12\approx14.12$ hours.`,
      correction: r`About $14.12$ hours of daylight on July 4, which is $13$ days after the solstice.`,
    },
    {
      source: "Day 6 Trig Applications Notes key.pdf, p.1, example 1 notation",
      issue: r`The midline is annotated "(center axle - vertical shift)". The dash reads like a minus. Taken literally this is wrong: the midline equals the vertical shift $d$ and equals the axle height.`,
      correction: r`Midline $=d=$ center axle height ($50$ m in that example).`,
    },
    {
      source: "Day 6 Trig Applications Notes key.pdf, p.2, example 4b (jump rope)",
      issue: r`The new jump height is written as "$35\times2=7$". It should be $3.5\times2=7$. Also, doubling a $7$ in. jump gives a $14$ in. jump, so the maximum is $14$, with amplitude $7$ and midline $7$. The result is consistent but that is never stated.`,
      correction: r`$3.5\times2=7$: new amplitude $7$, midline $7$, maximum $14$ in., period $0.265\div2=0.1325$ s.`,
    },
    {
      source: "Day 6 Trig Applications Notes key.pdf, p.1, example 1 graph",
      issue: "The graph is drawn as a zigzag of straight segments even though the answer is a cosine. The real height of a rider is a smooth curve, so the straight-segment graph gives wrong heights between key points.",
      correction: "Plot the same key points and connect them with a smooth sinusoid whose peaks and valleys are rounded.",
    },
  ],
};
