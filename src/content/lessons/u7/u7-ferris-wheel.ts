import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u7-ferris-wheel",
  objectives: [
    "I can describe how a rider's height on a Ferris wheel changes with time and why the pattern repeats.",
    "I can find the midline, amplitude and period of a wheel from its diameter, axle height and revolution time.",
    "I can sketch at least two revolutions of a height-versus-time graph using five key points per revolution.",
    "I can read the diameter, axle height and revolution time from a height-versus-time graph.",
  ],
  intuition: r`A Ferris wheel is the unit circle in disguise. A rider travels around a circle at a steady speed, so the rider's height goes up and down in a smooth, repeating wave. Three numbers describe the whole wave: how high the center axle is (the **midline**), how far the rider rises and falls from it (the **amplitude**, the radius), and how long one trip around takes (the **period**).`,
  vocabulary: [
    { term: "Periodic (cyclical) function", definition: "A function whose graph repeats the same pattern over and over at regular intervals." },
    { term: "Midline", definition: r`The horizontal line halfway between the highest and lowest values: $y=\dfrac{\max+\min}{2}$. For a wheel it is the height of the center axle.` },
    { term: "Amplitude", definition: r`The distance from the midline to the highest (or lowest) point: $\dfrac{\max-\min}{2}$. For a wheel it is the radius, which is half the diameter. Always positive.` },
    { term: "Period", definition: "The time for one complete cycle. For a wheel, the minutes per revolution." },
    { term: "Cycle", definition: "One full repetition of the pattern, from a point back to the same height going the same direction." },
  ],
  formulaIds: ["u7.wheel-extremes", "u7.amplitude", "u7.midline", "u7.period", "u7.quarter-period"],
  sections: [
    {
      id: "wheel-motion",
      title: "Height changes in a repeating pattern",
      body: r`Ride a wheel that takes $4$ minutes per turn. You start at the bottom, rise past the axle level, reach the top, come back down, and arrive at the bottom again. After that the pattern repeats forever.

Notice the rider is not rising at a constant rate. Near the bottom and top the rider is moving mostly sideways, so the height barely changes. Around the axle level the rider is moving mostly up or down, so the height changes fastest. Run the simulator and watch the height trace.`,
      visual: { kind: "ferris-wheel", props: { radius: 30, center: 40, period: 4 }, caption: r`Radius $30$ m, axle $40$ m above the ground, one turn every $4$ minutes.` },
    },
    {
      id: "three-numbers",
      title: "Three numbers describe the wave",
      body: r`From a wheel's dimensions you can read all three features.

- **Midline** = axle height. It is the average of the top and the bottom.
- **Amplitude** = radius = half the diameter. Use the radius, not the diameter.
- **Period** = time for one revolution.

The rider's highest point is midline plus amplitude, and the lowest is midline minus amplitude. The lowest point is **not** height $0$ unless the axle is exactly one radius off the ground.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Wheel", "Midline", "Amplitude", "Period", "Lowest", "Highest"],
          rows: [
            [r`Diameter $60$ m, axle $40$ m, $4$ min`, r`$40$ m`, r`$30$ m`, r`$4$ min`, r`$10$ m`, r`$70$ m`],
            [r`Diameter $40$ m, axle $30$ m, $4$ min`, r`$30$ m`, r`$20$ m`, r`$4$ min`, r`$10$ m`, r`$50$ m`],
            [r`Diameter $90$ m, axle $55$ m, $6$ min`, r`$55$ m`, r`$45$ m`, r`$6$ min`, r`$10$ m`, r`$100$ m`],
          ],
          caption: "Midline and amplitude from the axle and the radius; lowest and highest from midline minus and plus amplitude.",
        },
      },
      callout: { tone: "warning", text: r`Amplitude is the **radius**. A wheel of diameter $60$ m has amplitude $30$ m, and it travels $60$ m from bottom to top.` },
    },
    {
      id: "five-points",
      title: "Sketching a graph from five points",
      body: r`Put time on the horizontal axis and height on the vertical axis. A rider who boards at the bottom passes through five important points in one revolution, spaced a quarter period apart:

1. $t=0$: bottom (midline minus amplitude)
2. $t=\tfrac{T}{4}$: axle level, moving up
3. $t=\tfrac{T}{2}$: top (midline plus amplitude)
4. $t=\tfrac{3T}{4}$: axle level, moving down
5. $t=T$: bottom again

Plot those five points, then connect them with a **smooth** curve that flattens at the top and bottom. Repeat the pattern for at least two revolutions.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [0, 8],
          y: [0, 80],
          curves: [{ kind: "fn", expr: "-30*cos(pi*x/2)+40", domain: [0, 8], tone: "accent" }],
          hlines: [{ y: 40, tone: "muted", label: "midline 40" }],
          points: [
            { x: 0, y: 10, label: "(0, 10)", tone: "accent" },
            { x: 1, y: 40, label: "(1, 40)", tone: "accent" },
            { x: 2, y: 70, label: "(2, 70)", tone: "accent" },
            { x: 3, y: 40, label: "(3, 40)", tone: "accent" },
            { x: 4, y: 10, label: "(4, 10)", tone: "accent" },
          ],
          xLabel: "time (min)",
          yLabel: "height (m)",
          caption: "Diameter 60 m, axle 40 m, period 4 min. Five key points per revolution.",
        },
      },
      callout: { tone: "teacher", text: r`Mr. Gloade has you connect the points with straight segments at first. The true height is a smooth curve that is flat at the top and bottom, so on a test draw a smooth wave through the same five points.` },
    },
    {
      id: "read-graph",
      title: "Reading a wheel from its graph",
      body: r`Work backward from a height-versus-time graph.

- Highest and lowest heights: read the top and bottom of the wave. Diameter $=\text{highest}-\text{lowest}$.
- Axle height (midline) $=\dfrac{\text{highest}+\text{lowest}}{2}$.
- Period = the time between two identical points, such as two low points or two high points.

A common slip is to read the time to reach the top and call it the period. That is only **half** a period when the rider starts at the bottom.`,
      callout: { tone: "tip", text: r`If the graph starts at the lowest point, the first peak happens at $t=\dfrac{T}{2}$, so double that time to get the period.` },
    },
  ],
  examples: [
    {
      id: "u7-fw-ex1",
      title: "Top, bottom and quarter turns",
      difficulty: 1,
      problem: r`A Ferris wheel has diameter $50$ m, its axle is $30$ m above the ground, and one turn takes $5$ minutes. A rider boards at the bottom. Find the midline, amplitude, period, and the rider's lowest and highest heights.`,
      steps: [
        { text: "Midline is the axle height.", math: r`\text{midline}=30\text{ m}` },
        { text: "Amplitude is the radius, half the diameter.", math: r`\text{amplitude}=\frac{50}{2}=25\text{ m}` },
        { text: "Period is the time per turn.", math: r`\text{period}=5\text{ min}` },
        { text: "Lowest is midline minus amplitude and highest is midline plus amplitude.", math: r`30-25=5\text{ m},\qquad 30+25=55\text{ m}` },
      ],
      answer: r`Midline $30$ m, amplitude $25$ m, period $5$ min, lowest $5$ m, highest $55$ m.`,
    },
    {
      id: "u7-fw-ex2",
      title: "Heights at later times",
      difficulty: 2,
      problem: r`A wheel has diameter $40$ m, axle height $30$ m, and period $4$ minutes. A rider boards at the bottom. How high is the rider after $6$ minutes and after $7$ minutes?`,
      steps: [
        { text: "Find the bottom and top: radius $20$, so bottom $30-20=10$ and top $30+20=50$.", math: r`10\text{ m and }50\text{ m}` },
        { text: "Key points each quarter period ($1$ minute): $10,30,50,30,10$ for $t=0,1,2,3,4$.", math: r`(0,10),(1,30),(2,50),(3,30),(4,10)` },
        { text: "The pattern repeats every $4$ minutes. $6=4+2$, so $t=6$ behaves like $t=2$.", math: r`t=6\ \Rightarrow\ 50\text{ m}` },
        { text: "$7=4+3$, so $t=7$ behaves like $t=3$.", math: r`t=7\ \Rightarrow\ 30\text{ m}` },
      ],
      answer: r`After $6$ minutes the rider is at the top, $50$ m. After $7$ minutes the rider is at axle level, $30$ m, on the way down.`,
    },
    {
      id: "u7-fw-ex3",
      title: "Read the wheel from a graph",
      difficulty: 3,
      problem: r`The graph shows the height of a rider who boarded at the bottom. Find the wheel's diameter, axle height and revolution time.`,
      diagram: {
        type: "graph",
        x: [0, 10],
        y: [0, 100],
        curves: [{ kind: "fn", expr: "-40*cos(2*pi*x/5)+55", domain: [0, 10], tone: "accent" }],
        points: [
          { x: 0, y: 15, label: "(0, 15)", tone: "accent" },
          { x: 2.5, y: 95, label: "(2.5, 95)", tone: "accent" },
          { x: 5, y: 15, label: "(5, 15)", tone: "accent" },
        ],
        xLabel: "time (min)",
        yLabel: "height (m)",
      },
      steps: [
        { text: "The diameter is the full distance from the lowest to the highest point.", math: r`95-15=80\text{ m}` },
        { text: "The axle is level with the midline, halfway between the lowest and highest heights.", math: r`\frac{95+15}{2}=55\text{ m}` },
        { text: "The graph is at its lowest at $t=0$ and again at $t=5$. The time between two identical points is the period.", math: r`T=5\text{ min}` },
        { text: "Check: the first peak is at $t=2.5$, which is half of $5$, as expected for a rider starting at the bottom.", math: r`\frac{5}{2}=2.5\ \checkmark` },
      ],
      answer: r`Diameter $80$ m (radius $40$ m), axle height $55$ m, revolution time $5$ minutes.`,
    },
    {
      id: "u7-fw-ex4",
      title: "From picture to a first equation",
      difficulty: 4,
      problem: r`A wheel has diameter $90$ m, axle height $55$ m and period $6$ minutes. The rider boards at the bottom. Write the height as a function of time and use it to find the height after $1$ minute.`,
      steps: [
        { text: "A rider starting at the bottom follows an upside-down cosine. Amplitude $45$, midline $55$.", math: r`y=-45\cos(bt)+55` },
        { text: "One cycle must take $6$ minutes, so $b$ satisfies $\\dfrac{2\\pi}{b}=6$.", math: r`b=\frac{2\pi}{6}=\frac{\pi}{3}` },
        { text: "Check the start: $t=0$ should be the bottom, $55-45=10$.", math: r`y(0)=-45\cos0+55=10\ \checkmark` },
        { text: "Substitute $t=1$. The angle $\\frac{\\pi}{3}$ has cosine $\\frac12$.", math: r`y(1)=-45\cos\frac{\pi}{3}+55=-45\cdot\frac12+55=32.5` },
      ],
      answer: r`$y=-45\cos\!\left(\dfrac{\pi}{3}t\right)+55$, and the rider is $32.5$ m high after $1$ minute.`,
    },
    {
      id: "u7-fw-ex5",
      title: "Start somewhere else",
      difficulty: 5,
      problem: r`A wheel has radius $12$ m, axle height $15$ m and period $8$ minutes. This time the rider boards at the TOP. Write the model, then find the first time the rider is $21$ m above the ground.`,
      steps: [
        { text: "Starting at the maximum means a plain (positive) cosine.", math: r`y=12\cos\!\left(\frac{2\pi}{8}t\right)+15=12\cos\!\left(\frac{\pi}{4}t\right)+15` },
        { text: "Set the height equal to $21$ and isolate the cosine.", math: r`12\cos\!\left(\frac{\pi}{4}t\right)+15=21\ \Rightarrow\ \cos\!\left(\frac{\pi}{4}t\right)=\frac12` },
        { text: "The first positive angle with cosine $\\frac12$ is $\\frac{\\pi}{3}$ (a $60^\\circ$ reference angle).", math: r`\frac{\pi}{4}t=\frac{\pi}{3}` },
        { text: "Solve for $t$.", math: r`t=\frac{\pi}{3}\cdot\frac{4}{\pi}=\frac43\text{ min}` },
        { text: "Sanity check: $\\frac43$ min is exactly one sixth of the period ($60^\\circ$ of the way around), and the rider has dropped from $27$ m to $21$ m, which is half the way down to the midline $15$ m. Plausible.", math: r`y\!\left(\tfrac43\right)=12\cdot\tfrac12+15=21\ \checkmark` },
      ],
      answer: r`$y=12\cos\!\left(\dfrac{\pi}{4}t\right)+15$, and the rider first reaches $21$ m after $\dfrac43$ minutes (about $1$ min $20$ s).`,
    },
  ],
  checkpoints: [
    {
      id: "u7-fw-cp1",
      afterSection: "three-numbers",
      question: {
        prompt: r`A Ferris wheel has diameter $50$ m and its axle is $30$ m above the ground. How high is the lowest point of the wheel, in meters?`,
        answer: { kind: "numeric", value: 5, exact: "5" },
        answerDisplay: "5",
        hints: [r`The lowest point is midline minus amplitude.`, r`The amplitude is the radius, half of $50$.`],
        solution: [
          { text: "Radius is half the diameter.", math: r`r=\frac{50}{2}=25` },
          { text: "Lowest point = axle height minus radius.", math: r`30-25=5` },
        ],
        distractors: [
          { value: "0", misconception: "amplitude-midline", feedback: "The lowest point is the axle height minus the radius, not the ground." },
          { value: "25", misconception: "amplitude-midline", feedback: "25 is the radius (the amplitude), not a height." },
        ],
      },
    },
    { id: "u7-fw-cp2", afterSection: "three-numbers", question: { templateId: "u7.ferris-wheel.basics", difficulty: 1 } },
    {
      id: "u7-fw-cp3",
      afterSection: "five-points",
      question: {
        prompt: r`A wheel has radius $20$ m, axle height $25$ m and period $6$ minutes. A rider boards at the bottom. How high, in meters, is the rider after $1.5$ minutes?`,
        answer: { kind: "numeric", value: 25, exact: "25" },
        answerDisplay: "25",
        hints: [r`$1.5$ minutes is what fraction of the period?`, "A quarter of the way around from the bottom, the rider is level with the axle."],
        solution: [
          { text: r`$\dfrac{T}{4}=\dfrac{6}{4}=1.5$ minutes, so this is the first quarter-turn point.` },
          { text: "At a quarter turn from the bottom the rider is at axle level.", math: r`y=25` },
        ],
        distractors: [
          { value: "5", misconception: "amplitude-midline", feedback: "5 m is the bottom (t = 0). After a quarter turn the rider has risen a full radius." },
          { value: "45", misconception: "amplitude-midline", feedback: "45 m is the top, which comes after half a period (3 minutes)." },
        ],
      },
    },
    { id: "u7-fw-cp4", afterSection: "read-graph", question: { templateId: "u7.ferris-wheel.read-graph", difficulty: 2 } },
    { id: "u7-fw-cp5", afterSection: "read-graph", question: { templateId: "u7.ferris-wheel.read-graph", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Using the diameter as the amplitude.",
      why: "Amplitude is the distance from the midline up to the top (or down to the bottom). That is the radius. The diameter is the distance from the bottom to the top.",
      fix: "Halve the diameter. As a check, midline plus amplitude should equal the top of the wheel.",
      id: "amplitude-midline",
    },
    {
      mistake: "Thinking the lowest point is at height 0.",
      why: "The wheel's bottom is usually above the ground. The lowest height is axle height minus radius.",
      fix: r`Compute midline $-$ amplitude and use that number. Use $0$ only if the problem says the wheel touches the ground.`,
      id: "amplitude-midline",
    },
    {
      mistake: "Reading the period as the time to reach the top.",
      why: "From the bottom, the top is only half a revolution away. The period is the time to get back to the same point going the same direction.",
      fix: "Measure from one low point to the next low point, or double the time from the bottom to the first top.",
      id: "period-frequency",
    },
    {
      mistake: "Counting time from the top when the graph starts at the bottom.",
      why: "The graph's starting point tells which key point is at $t=0$. If the rider boards at the bottom, the pattern is bottom, axle, top, axle, bottom.",
      fix: "Write the list of five key points with their times before you answer a height question.",
    },
    {
      mistake: "Connecting the five points with straight lines and concluding that height changes at a constant rate.",
      why: "Height follows a smooth curve. Near the top and the bottom it changes slowly, and near the axle level it changes fastest, so the straight-line graph gives wrong heights between the key points.",
      fix: "Plot the five key points, then draw a smooth, rounded wave through them.",
    },
  ],
  practice: {
    templateIds: [
      "u7.ferris-wheel.basics",
      "u7.ferris-wheel.read-graph",
      "u7.ferris-wheel.model",
      "u7.ferris-wheel.evaluate",
      "u7.sinusoid-features.read-equation",
      "u7.sinusoid-features.from-extrema",
    ],
  },
  mastery: {
    templateIds: ["u7.ferris-wheel.basics", "u7.ferris-wheel.read-graph", "u7.sinusoid-features.from-extrema"],
    count: 5,
    difficulties: [1, 2, 3],
  },
  teacherNotes: r`This investigation is a worksheet called "Cyclical Motion with Ferris Wheels". Mr. Gloade starts with the wheel of diameter $60$ m, axle $40$ m, $4$ minutes per turn: the bottom is $10$ m, the top $70$ m, and the heights at $3$, $6$ and $8$ minutes are $40$, $70$ and $10$ m. Students graph five points per revolution (bottom, axle level, top, axle level, bottom) for at least two revolutions with axes "Height in Meters" and "Time in Minutes".

Then students graph two more wheels, read the diameter, axle height and revolution time off two given graphs, and finally define the mid-line (center line), amplitude and period and compute them for five wheels. The passenger always starts at the lowest point at $t=0$, so every graph starts at its minimum.`,
  corrections: [
    {
      source: "Your study guide — Unit 7, Day 3 table; Mistakes to avoid; Rule flashcard “Period of sin(bx)”; Formula sheet “Sine/cosine period”",
      issue: "The guide writes the period as $\\dfrac{2\\pi}{b}$ and never mentions a negative $b$.",
      correction: "Period $=\\dfrac{2\\pi}{|b|}$. For $y=\\sin(-2x)$ the period is $\\pi$; the negative sign reflects the graph and does not change the period.",
    },
    {
      source: "Your study guide — Unit 7, Day 3 bullet",
      issue: "The guide says sine starts at the midline going up and cosine starts at its maximum.",
      correction: "True when $a>0$ and $b>0$. If $a<0$ (or $b<0$ for sine) the graph is reflected: sine starts going down and cosine starts at its minimum, like $h(t)=-20\\cos\\!\\left(\\tfrac{\\pi t}{2}\\right)+25$.",
    },
    {
      source: "Your study guide — Unit 7, Ferris wheel investigation",
      issue: "The guide says \"$a=$ radius\" for Ferris wheel models.",
      correction: "$|a|=$ radius. In a cosine model $a$ is negative when the ride starts at the bottom, as in $-20\\cos\\!\\left(\\tfrac{\\pi t}{2}\\right)+25$.",
    },
    {
      source: "Day 2 Ferris Wheels Investiagtion Key.pdf, p.1, question 4",
      issue: r`The question asks how long a person has been riding after they have reached the highest point the first time, but the key answers $2$ minutes. That is the time from boarding until the first arrival at the top, which is half of the $4$-minute period.`,
      correction: r`Reword as "how long after boarding does the rider first reach the highest point?" The answer, $2$ minutes, is half the period.`,
    },
    {
      source: "Day 2 Ferris Wheels Investiagtion Key.pdf, pp.1-3 graphs",
      issue: "The height graphs are drawn with straight line segments between the quarter-revolution points. The real height of a point on a wheel is a smooth sinusoid, so the straight segments give wrong heights between key points.",
      correction: "Plot the same five key points per revolution but connect them with a smooth sine/cosine-shaped curve that flattens at the top and bottom.",
    },
  ],
};
