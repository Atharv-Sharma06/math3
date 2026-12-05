import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u7-ferris-wheel",
  unitId: "u7",
  title: "Ferris Wheel Investigation",
  subtitle: "How a rider's height repeats, and the three numbers that describe it.",
  bigIdea: r`A rider on a **Ferris wheel** goes up and down in a pattern that repeats every turn. Three numbers describe the whole pattern: the **midline** (the axle height), the **amplitude** (the radius) and the **period** (the time for one turn). Once you can find these three numbers, you can sketch the graph, read a wheel from a graph, and predict the height at any time. This is the first step toward writing sine and cosine equations.`,
  before: ["f-functions", "f-coordinate-plane", "f-geometry-basics"],
  videos: [
    {
      youtubeId: "Vw-RwPBWS8g",
      title: "Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period - Domain & Range",
      seconds: 1115,
      why: r`This video graphs sine and cosine waves and covers transformations, period and phase shifts. It is a step up from the wheel, so watch it after you finish these notes. It matches the last part, **From the wheel to an equation**, where the wheel's wave is written as a cosine.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What the investigation is about",
      blocks: [
        {
          type: "text",
          text: r`Picture a Ferris wheel. You get on at the lowest point. The wheel turns at a steady speed. You rise, reach the top, come back down, and arrive at the bottom again. Then it all happens again, in exactly the same way.`,
        },
        {
          type: "text",
          text: r`In this investigation you ask one question: **how does a rider's height above the ground change as time passes?** You will measure a wheel, plot the rider's height at key times, and look for a pattern.`,
        },
        {
          type: "text",
          text: r`**What affects a rider's height?** Before any math, think about it. Three things matter:

- **How big the wheel is.** A bigger wheel lifts the rider higher.
- **How high the center of the wheel is above the ground.** A wheel on a tall stand lifts every rider higher.
- **How fast the wheel turns.** A fast wheel repeats its pattern sooner.

These three facts turn into three numbers on this page: the amplitude, the midline and the period.`,
        },
        {
          type: "term",
          term: "Height",
          meaning: r`How far the rider is above the ground, measured in meters (m).`,
          example: r`A rider at the top of a wheel might be $70$ m above the ground.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: r`A rule that gives exactly one output for each input. Here the input is the time and the output is the rider's height.`,
          example: r`At time $3$ minutes the height is $40$ m. At that time there is only one possible height.`,
        },
        {
          type: "term",
          term: "Periodic (cyclical) function",
          meaning: r`A function whose graph repeats the same pattern again and again, after the same amount of time each round.`,
          example: r`A Ferris wheel height repeats every turn. So do the hours of daylight over a year.`,
        },
        {
          type: "text",
          text: r`Why care? Many real things repeat: tides, sound waves, seasons, a swinging pendulum. They all follow the same kind of wave. The Ferris wheel is the easiest example to picture.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade is the teacher whose worksheet this page follows. It is called "Cyclical Motion with Ferris Wheels". It uses a few words for the parts of a wheel and the parts of a wave. Learn them first.`,
        },
        {
          type: "term",
          term: "Horizontal axis and vertical axis",
          meaning: r`The two number lines of a graph. The **horizontal axis** runs left to right and shows time here. The **vertical axis** runs up and down and shows height here.`,
        },
        {
          type: "term",
          term: "Axle",
          meaning: r`The center point of the wheel, where it spins. Its height above the ground is the **axle height**.`,
        },
        {
          type: "term",
          term: "Radius",
          meaning: r`The distance from the center of a circle to its edge. It is also how far the rider is from the axle.`,
        },
        {
          type: "term",
          term: "Diameter",
          meaning: r`The distance straight across a circle, through the center. The diameter is **twice** the radius.`,
          example: r`A wheel with radius $30$ m has diameter $2\times30=60$ m.`,
        },
        {
          type: "term",
          term: "Revolution",
          meaning: r`One complete turn of the wheel, back to where you started.`,
        },
        {
          type: "term",
          term: "Midline (center line)",
          meaning: r`The horizontal line halfway between the highest height and the lowest height. For a wheel it is the **axle height**.`,
        },
        {
          type: "term",
          term: "Amplitude",
          meaning: r`The distance from the midline up to the highest point (or down to the lowest point). For a wheel it is the **radius**. It is always a positive number.`,
        },
        {
          type: "term",
          term: "Period",
          meaning: r`The time for one complete cycle. For a wheel it is the time for one revolution, in minutes.`,
        },
        {
          type: "term",
          term: "Cycle",
          meaning: r`One full repeat of the pattern: from a point back to the same height, moving in the same direction.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`**Radius and diameter are easy to swap.** The amplitude is the **radius**. A wheel with diameter $60$ m has amplitude $30$ m. Always cut the diameter in half.`,
        },
      ],
    },
    {
      id: "picture",
      title: "The picture: one ride, step by step",
      blocks: [
        {
          type: "text",
          text: r`Start with Mr. Gloade's first wheel: **diameter $60$ m, axle $40$ m above the ground, one turn every $4$ minutes.** You board at the bottom at time $t=0$.`,
        },
        {
          type: "text",
          text: r`First find the lowest and highest points. The radius is half of $60$, which is $30$ m. The rider is always $30$ m from the axle. At the top the rider is $30$ m above the axle: $40+30=70$ m. At the bottom the rider is $30$ m below the axle: $40-30=10$ m.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`The bottom of the wheel is **not** at height $0$. The axle is $40$ m up and the radius is $30$ m, so the bottom is $10$ m above the ground. It is only $0$ if the problem says the wheel touches the ground.`,
        },
        {
          type: "text",
          text: r`Run the simulator below. Watch the rider's height as the wheel turns.`,
        },
        {
          type: "visual",
          visual: {
            kind: "ferris-wheel",
            props: { radius: 30, center: 40, period: 4 },
            caption: r`Radius $30$ m, axle $40$ m above the ground, one turn every $4$ minutes.`,
          },
        },
        {
          type: "text",
          text: r`A full turn takes $4$ minutes, so each quarter turn takes $4\div4=1$ minute. Follow the rider minute by minute.`,
        },
        {
          type: "table",
          headers: ["Time (min)", "Where the rider is", "Height (m)", "How it is found"],
          rows: [
            ["0", "Bottom", "10", r`$40-30$`],
            ["1", "Level with the axle, going up", "40", r`The axle height`],
            ["2", "Top", "70", r`$40+30$`],
            ["3", "Level with the axle, going down", "40", r`The axle height`],
            ["4", "Bottom again", "10", r`One full turn done, back to the start`],
          ],
          caption: r`Mr. Gloade's wheel. Heights at $t=6$ and $t=8$ minutes follow from the repeat: $6=4+2$ gives $70$ m, and $8=4+4$ gives $10$ m.`,
        },
        {
          type: "text",
          text: r`**The pattern you should notice:**

- The height goes **low, middle, high, middle, low**, and then repeats.
- Each step takes the same time, one quarter of a turn.
- After every $4$ minutes the rider is in the same spot again.
- The height does **not** change at a steady rate. Near the top and bottom the rider moves mostly sideways, so the height barely changes. Near axle level the rider moves mostly up or down, so the height changes fastest.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why does the pattern repeat?** The rider moves around a circle at a steady speed. After one full turn the rider is at the same place, so the height is the same as it was. The next turn is a copy of the first.`,
        },
      ],
    },
    {
      id: "three-numbers",
      title: "The three numbers and their equations",
      blocks: [
        {
          type: "text",
          text: r`The investigation shows that three numbers describe the wave. Each one has an equation. Here they are one at a time.`,
        },
      ],
      subsections: [
        {
          id: "extremes",
          title: "Highest and lowest points",
          blocks: [
            {
              type: "text",
              text: r`The rider is always one radius away from the axle. So the top is the axle height plus the radius, and the bottom is the axle height minus the radius.`,
            },
            {
              type: "equation",
              name: "Highest and lowest points",
              latex: r`y_{\max}=d+a,\qquad y_{\min}=d-a`,
              inWords: r`The highest height equals the midline plus the amplitude. The lowest height equals the midline minus the amplitude.`,
              symbols: [
                { symbol: r`y_{\max}`, meaning: r`The highest height. The small word "max" (short for maximum) says it is the largest value.` },
                { symbol: r`y_{\min}`, meaning: r`The lowest height. The small word "min" (short for minimum) says it is the smallest value.` },
                { symbol: "d", meaning: r`The midline. For a wheel, the axle height in meters.` },
                { symbol: "a", meaning: r`The amplitude. For a wheel, the radius in meters. Here it is a positive number.` },
              ],
              use: r`To find the top and bottom of a wheel from its axle height and radius. Use the positive amplitude here.`,
              example: r`Radius $a=25$ m, axle height $d=30$ m. Top: $30+25=55$ m. Bottom: $30-25=5$ m.`,
              formulaId: "u7.wheel-extremes",
            },
          ],
        },
        {
          id: "midline",
          title: "The midline",
          blocks: [
            {
              type: "text",
              text: r`The midline is halfway between the top and the bottom. To find a number halfway between two others, add them and divide by $2$. This is called taking the **average**.`,
            },
            {
              type: "equation",
              name: "Midline",
              latex: r`d=\frac{y_{\max}+y_{\min}}{2}`,
              inWords: r`The midline equals the highest height plus the lowest height, all divided by two.`,
              symbols: [
                { symbol: "d", meaning: r`The midline height. For a wheel, the axle height.` },
                { symbol: r`y_{\max},\ y_{\min}`, meaning: r`The highest and lowest heights of the graph.` },
                { symbol: r`\dfrac{\ \ }{2}`, meaning: r`The fraction bar means divide. Dividing the sum by $2$ gives the number halfway between.` },
              ],
              use: r`When you are given a graph, or the top and bottom, and need the axle height. The midline is the line $y=d$.`,
              example: r`Top $70$ m, bottom $10$ m: $d=\dfrac{70+10}{2}=\dfrac{80}{2}=40$ m.`,
              formulaId: "u7.midline",
            },
          ],
        },
        {
          id: "amplitude",
          title: "The amplitude",
          blocks: [
            {
              type: "text",
              text: r`The distance from the bottom to the top is the diameter. The amplitude is the distance from the midline to the top, which is half of that.`,
            },
            {
              type: "equation",
              name: "Amplitude",
              latex: r`\text{amplitude}=|a|=\frac{y_{\max}-y_{\min}}{2}`,
              inWords: r`The amplitude equals the highest height minus the lowest height, divided by two.`,
              symbols: [
                { symbol: "a", meaning: r`The number in front of the sine or cosine in an equation. It can be negative.` },
                { symbol: r`|a|`, meaning: r`Absolute value of $a$: its distance from $0$, always positive. $|-30|=30$ and $|30|=30$.` },
                { symbol: r`y_{\max},\ y_{\min}`, meaning: r`The highest and lowest heights.` },
              ],
              use: r`To get the radius from a graph or from the top and bottom. The amplitude is always positive. Diameter $=y_{\max}-y_{\min}$, which is twice the amplitude.`,
              example: r`Top $70$ m, bottom $10$ m: $\dfrac{70-10}{2}=\dfrac{60}{2}=30$ m.`,
              formulaId: "u7.amplitude",
            },
          ],
        },
        {
          id: "period",
          title: "The period",
          blocks: [
            {
              type: "text",
              text: r`The period is the time for one cycle. For a wheel you are usually told it directly: "one turn takes $4$ minutes". From a graph, you measure the time between two identical points, such as two low points.`,
            },
            {
              type: "text",
              text: r`Later in this unit the period comes from an equation, using a number $b$ that sits next to $t$ inside a sine or cosine. The equation links them.`,
            },
            {
              type: "term",
              term: "Radian",
              meaning: r`A way to measure how far you turn around a circle. A full turn is $2\pi$ radians, and a half turn is $\pi$ radians. The number $\pi$ (say "pi") is about $3.14159$.`,
              example: r`A quarter turn is $\dfrac{2\pi}{4}=\dfrac{\pi}{2}$ radians.`,
            },
            {
              type: "equation",
              name: "Period",
              latex: r`T=\frac{2\pi}{|b|}\qquad\left(b=\frac{2\pi}{T}\right)`,
              inWords: r`The period equals two pi divided by the absolute value of b. The second form says b equals two pi divided by the period.`,
              symbols: [
                { symbol: "T", meaning: r`The period: the time for one full cycle, in minutes for a wheel.` },
                { symbol: "b", meaning: r`The number multiplying $t$ inside the cosine, in radians per minute. It is **not** the period.` },
                { symbol: r`\pi`, meaning: r`Pi, a fixed number about $3.14159$. A full turn of a circle is $2\pi$ radians.` },
                { symbol: r`|b|`, meaning: r`Absolute value of $b$. A negative $b$ gives the same period as the positive one.` },
              ],
              use: r`To go between the period and $b$ in an equation. The angle is in radians, so a calculator must be in radian mode.`,
              example: r`For $T=4$ minutes: $b=\dfrac{2\pi}{4}=\dfrac{\pi}{2}$.`,
              formulaId: "u7.period",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`**The time to reach the top is not the period.** If the rider starts at the bottom, the top is only half a turn away. The period is twice that time.`,
            },
          ],
        },
        {
          id: "compare",
          title: "The three numbers side by side",
          blocks: [
            {
              type: "table",
              headers: ["Feature", "On the wheel", "On the graph", "How to find it"],
              rows: [
                ["Midline", "Axle height", "Horizontal line halfway between top and bottom", r`$\dfrac{\max+\min}{2}$`],
                ["Amplitude", "Radius (half the diameter)", "Distance from the midline to the top", r`$\dfrac{\max-\min}{2}$`],
                ["Period", "Minutes per turn", "Horizontal length of one cycle", "Time between two identical points"],
              ],
            },
            {
              type: "text",
              text: r`Here are five different wheels, each with its three numbers and its lowest and highest heights. Check one row yourself: for the wheel with midline $50$ and amplitude $30$, the lowest is $50-30=20$ and the highest is $50+30=80$.`,
            },
            {
              type: "table",
              headers: ["Wheel", "Midline (m)", "Amplitude (m)", "Period (min)", "Lowest (m)", "Highest (m)"],
              rows: [
                ["A", "40", "30", "4", "10", "70"],
                ["B", "30", "20", "4", "10", "50"],
                ["C", "60", "40", "3", "20", "100"],
                ["D", "50", "30", "2", "20", "80"],
                ["E", "55", "45", "6", "10", "100"],
              ],
              caption: r`Wheels A, B, C and E have diameters $60$, $40$, $80$ and $90$ m (twice each amplitude). Wheel D has diameter $60$ m.`,
            },
          ],
        },
      ],
    },
    {
      id: "graphing",
      title: "Sketching the graph from five points",
      blocks: [
        {
          type: "text",
          text: r`Now draw it. Put **time** on the horizontal axis and **height** on the vertical axis. A rider who boards at the bottom passes five key points in one turn, one quarter of a period apart.`,
        },
        {
          type: "equation",
          name: "Quarter-period spacing",
          latex: r`\Delta t=\frac{T}{4},\qquad t_k=k\,\Delta t\quad(k=0,1,2,3,4)`,
          inWords: r`The gap between key points is the period divided by four. The key times are zero, one gap, two gaps, three gaps and four gaps.`,
          symbols: [
            { symbol: r`\Delta t`, meaning: r`The Greek letter delta ($\Delta$) means "change in". So $\Delta t$ is the change in time between neighboring key points.` },
            { symbol: "T", meaning: r`The period, in minutes.` },
            { symbol: r`t_k`, meaning: r`The time of key point number $k$. The small $k$ below the line is a label, not a multiplication.` },
            { symbol: "k", meaning: r`A counting number from $0$ to $4$ that picks the key point.` },
          ],
          use: r`To get the five key times of one cycle when the cycle starts at $t=0$.`,
          example: r`$T=4$: $\Delta t=\dfrac44=1$, so the key times are $0,1,2,3,4$ minutes.`,
          formulaId: "u7.quarter-period",
        },
        {
          type: "table",
          headers: ["Key point", "Time", "Rider is at", "Height"],
          rows: [
            ["1", r`$0$`, "Bottom", r`midline $-$ amplitude`],
            ["2", r`$\tfrac{T}{4}$`, "Axle level, going up", "midline"],
            ["3", r`$\tfrac{T}{2}$`, "Top", r`midline $+$ amplitude`],
            ["4", r`$\tfrac{3T}{4}$`, "Axle level, going down", "midline"],
            ["5", r`$T$`, "Bottom", r`midline $-$ amplitude`],
          ],
          caption: r`The five key points for a rider who boards at the bottom.`,
        },
        {
          type: "visual",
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
              caption: "Diameter 60 m, axle 40 m, period 4 min. Five key points per revolution, two revolutions shown.",
            },
            caption: r`Two revolutions of Mr. Gloade's wheel. The curve flattens at the top and bottom and is steepest at the midline.`,
          },
        },
        {
          type: "text",
          text: r`**Method: sketch at least two revolutions.**

1. Find the radius: half the diameter.
2. Find the bottom (axle $-$ radius) and the top (axle $+$ radius).
3. Find the quarter step: period $\div\,4$.
4. Write the five points of the first turn: bottom, axle level, top, axle level, bottom.
5. Repeat the pattern for the second turn. It starts where the first ended.
6. Connect the points with a **smooth** wave.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: r`Mr. Gloade first has you connect the points with straight segments. The real height is a smooth curve that is flat at the top and bottom, so on a test draw a rounded wave through the same five points.`,
        },
        {
          type: "try",
          prompt: r`A wheel has diameter $40$ m, axle height $30$ m and period $4$ minutes. List the five key points for the first turn.`,
          answer: r`Radius $20$; bottom $30-20=10$; top $30+20=50$; quarter step $4\div4=1$. Points: $(0,10),(1,30),(2,50),(3,30),(4,10)$.`,
          hint: r`Find the radius, then the top and bottom, then the quarter step.`,
        },
        {
          type: "try",
          prompt: r`A wheel has diameter $80$ m, axle height $60$ m and period $3$ minutes. What are the five key points?`,
          answer: r`Radius $40$; bottom $60-40=20$; top $60+40=100$; quarter step $3\div4=0.75$. Points: $(0,20),(0.75,60),(1.5,100),(2.25,60),(3,20)$.`,
          hint: r`The quarter step does not have to be a whole number.`,
        },
      ],
    },
    {
      id: "reading-graph",
      title: "Reading a wheel from its graph",
      blocks: [
        {
          type: "text",
          text: r`You can also work backward. Given the graph of a rider's height, find the wheel. Mr. Gloade's worksheet asks you for the diameter, the axle height and the revolution time.`,
        },
        {
          type: "list",
          items: [
            r`**Diameter** $=$ highest height $-$ lowest height. This is the full distance from bottom to top.`,
            r`**Axle height (midline)** $=\dfrac{\text{highest}+\text{lowest}}{2}$.`,
            r`**Revolution time (period)** $=$ time between two identical points, such as two low points.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`If the graph starts at the lowest point, the first peak happens at half the period. Double that time to get the period.`,
        },
        {
          type: "try",
          prompt: r`A graph starts at its lowest point, $10$ m, at $t=0$. Its first peak is $100$ m at $t=3$. Find the diameter, the axle height and the period.`,
          answer: r`Diameter $100-10=90$ m. Axle height $\dfrac{100+10}{2}=55$ m. The peak is half a turn away, so the period is $2\times3=6$ minutes.`,
          hint: r`The first peak is half a period away from the start.`,
        },
      ],
    },
    {
      id: "to-equation",
      title: "From the wheel to an equation",
      blocks: [
        {
          type: "text",
          text: r`The investigation leads to one more idea: a single equation can give the height at any time. A rider at the bottom follows an **upside-down cosine** wave.`,
        },
        {
          type: "term",
          term: "Cosine (cos)",
          meaning: r`A function whose graph is a smooth wave. $\cos 0=1$, which is its highest value. Its lowest value is $-1$. Here the input is an angle in radians.`,
          example: r`$\cos 0=1$, $\cos\dfrac{\pi}{2}=0$, $\cos\pi=-1$.`,
        },
        {
          type: "text",
          text: r`A plain cosine starts at its top. A rider who boards at the **bottom** needs the wave flipped, so put a minus sign in front.`,
        },
        {
          type: "equation",
          name: "Cosine model for a wheel",
          latex: r`y=-a\cos\!\left(\frac{2\pi}{T}\,t\right)+d`,
          inWords: r`The height equals the negative of the amplitude times the cosine of two pi over the period times t, plus the midline.`,
          symbols: [
            { symbol: "y", meaning: r`The rider's height in meters at time $t$.` },
            { symbol: "t", meaning: r`Time in minutes since boarding. It must use the same unit as $T$.` },
            { symbol: "a", meaning: r`The amplitude (radius), a positive number. The minus sign in front flips the wave so it starts at the bottom.` },
            { symbol: "T", meaning: r`The period in minutes.` },
            { symbol: r`\dfrac{2\pi}{T}`, meaning: r`The number $b$ from the period equation. It makes one full cycle fit in $T$ minutes.` },
            { symbol: "d", meaning: r`The midline (axle height) in meters.` },
            { symbol: r`\cos\!\left(\ \right)`, meaning: r`The cosine function, applied to the number in the brackets (radians).` },
          ],
          use: r`When the rider boards at the **bottom**. If the rider boards at the **top**, use $+a\cos$ with no minus sign. Calculator in radian mode.`,
          example: r`$a=30$, $d=40$, $T=4$: $y=-30\cos\!\left(\dfrac{\pi}{2}t\right)+40$. At $t=0$: $-30(1)+40=10$ m, the bottom.`,
          formulaId: "u7.cosine-model",
        },
        {
          type: "text",
          text: r`**Which sign goes in front?** The sign tells you where the rider starts.

- Rider starts at the **bottom**: $-a\cos$ (minus sign).
- Rider starts at the **top**: $+a\cos$ (plus sign).

Some books write the number in front as one letter, $a$, which can be negative. Then the amplitude is $|a|$, the radius, and $a$ is negative when the ride starts at the bottom. The notes above keep $a$ positive and write the minus sign out loud.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why $\tfrac{2\pi}{T}$?** A full turn is $2\pi$ radians. The wheel does one full turn in $T$ minutes, so it turns $\tfrac{2\pi}{T}$ radians each minute. After $t$ minutes the angle turned is $\tfrac{2\pi}{T}t$.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Easy: the three numbers and the extremes",
          problem: r`A wheel has diameter $36$ m, axle height $25$ m, and one turn takes $6$ minutes. Find the midline, amplitude, period, lowest height and highest height.`,
          steps: [
            { text: r`The midline is the axle height.`, math: r`\text{midline}=25\text{ m}` },
            { text: r`The amplitude is the radius, half the diameter.`, math: r`\text{amplitude}=\frac{36}{2}=18\text{ m}` },
            { text: r`The period is the time for one turn.`, math: r`T=6\text{ min}` },
            { text: r`The lowest height is the midline minus the amplitude.`, math: r`25-18=7\text{ m}` },
            { text: r`The highest height is the midline plus the amplitude.`, math: r`25+18=43\text{ m}` },
          ],
          answer: r`Midline $25$ m, amplitude $18$ m, period $6$ min, lowest $7$ m, highest $43$ m.`,
        },
        {
          type: "example",
          title: "Medium: heights at later times",
          problem: r`A wheel has diameter $30$ m, axle height $20$ m and period $8$ minutes. A rider boards at the bottom. How high is the rider after $20$ minutes and after $22$ minutes?`,
          steps: [
            { text: r`Radius is half of $30$. Bottom is axle minus radius and top is axle plus radius.`, math: r`15,\quad 20-15=5,\quad 20+15=35` },
            { text: r`The quarter step is the period divided by $4$.`, math: r`\frac{8}{4}=2\text{ min}` },
            { text: r`List the heights at $t=0,2,4,6,8$: bottom, axle level, top, axle level, bottom.`, math: r`5,\ 20,\ 35,\ 20,\ 5` },
            { text: r`The pattern repeats every $8$ minutes. Remove whole turns: $20-16=4$ (two full turns are $16$ minutes). So $t=20$ acts like $t=4$.`, math: r`t=20\ \Rightarrow\ 35\text{ m}` },
            { text: r`For $t=22$: $22-16=6$. So it acts like $t=6$.`, math: r`t=22\ \Rightarrow\ 20\text{ m}` },
          ],
          answer: r`After $20$ minutes the rider is at the top, $35$ m. After $22$ minutes the rider is at axle level, $20$ m, going down.`,
        },
        {
          type: "example",
          title: "Medium: read the wheel from a graph",
          problem: r`The graph shows the height of a rider who boarded at the bottom. The lowest height is $10$ m, at $t=0$ and again at $t=6$. The highest is $100$ m, at $t=3$. Find the diameter, the axle height and the revolution time.`,
          steps: [
            { text: r`The diameter is the distance from lowest to highest.`, math: r`100-10=90\text{ m}` },
            { text: r`The axle height is halfway between them.`, math: r`\frac{100+10}{2}=55\text{ m}` },
            { text: r`The time between two low points is the period.`, math: r`T=6-0=6\text{ min}` },
            { text: r`Check: the first peak should be at half the period, and $\tfrac{6}{2}=3$. It matches.`, math: r`\frac{6}{2}=3\ \checkmark` },
          ],
          answer: r`Diameter $90$ m (radius $45$ m), axle height $55$ m, revolution time $6$ minutes.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 12],
              y: [0, 110],
              curves: [{ kind: "fn", expr: "-45*cos(pi*x/3)+55", domain: [0, 12], tone: "accent" }],
              hlines: [{ y: 55, tone: "muted", label: "midline 55" }],
              points: [
                { x: 0, y: 10, label: "(0, 10)", tone: "accent" },
                { x: 3, y: 100, label: "(3, 100)", tone: "accent" },
                { x: 6, y: 10, label: "(6, 10)", tone: "accent" },
              ],
              xLabel: "time (min)",
              yLabel: "height (m)",
            },
            caption: r`The graph for the example above: lowest $10$ m, highest $100$ m, one turn every $6$ minutes.`,
          },
        },
        {
          type: "example",
          title: "Hard: write the model and use it",
          problem: r`A wheel has diameter $90$ m, axle height $55$ m and period $6$ minutes. The rider boards at the bottom. Write the height as a function of time. Then find the height after $1$ minute.`,
          steps: [
            { text: r`Find the amplitude and midline. Amplitude is half of $90$; midline is the axle height.`, math: r`a=45,\quad d=55` },
            { text: r`Find $b$ from the period. One cycle in $6$ minutes means $b=\dfrac{2\pi}{T}$.`, math: r`b=\frac{2\pi}{6}=\frac{\pi}{3}` },
            { text: r`The rider starts at the bottom, so use a negative cosine.`, math: r`y=-45\cos\!\left(\frac{\pi}{3}t\right)+55` },
            { text: r`Check the start: at $t=0$ the height should be the bottom, $55-45=10$.`, math: r`y(0)=-45\cos 0+55=-45(1)+55=10\ \checkmark` },
            { text: r`Substitute $t=1$. The angle $\dfrac{\pi}{3}$ radians is $60^\circ$ and $\cos\dfrac{\pi}{3}=\dfrac12$.`, math: r`y(1)=-45\cdot\frac12+55=-22.5+55=32.5` },
          ],
          answer: r`$y=-45\cos\!\left(\dfrac{\pi}{3}t\right)+55$. After $1$ minute the rider is $32.5$ m high.`,
        },
        {
          type: "example",
          title: "Harder: the rider boards at the top",
          problem: r`A wheel has radius $12$ m, axle height $15$ m and period $8$ minutes. The rider boards at the **top**. Write the height model. Then find the first time the rider is $21$ m above the ground.`,
          steps: [
            { text: r`Boarding at the top means a plus cosine. Find $b=\dfrac{2\pi}{T}$ first.`, math: r`b=\frac{2\pi}{8}=\frac{\pi}{4}` },
            { text: r`Write the model with $a=12$ and $d=15$.`, math: r`y=12\cos\!\left(\frac{\pi}{4}t\right)+15` },
            { text: r`Set the height equal to $21$. Subtract $15$ from both sides, then divide both sides by $12$.`, math: r`12\cos\!\left(\frac{\pi}{4}t\right)=6\ \Rightarrow\ \cos\!\left(\frac{\pi}{4}t\right)=\frac12` },
            { text: r`A known fact: $\cos\dfrac{\pi}{3}=\dfrac12$, and $\dfrac{\pi}{3}$ is the first angle where the cosine falls to $\dfrac12$. So the angle is $\dfrac{\pi}{3}$.`, math: r`\frac{\pi}{4}t=\frac{\pi}{3}` },
            { text: r`Solve for $t$. Multiply both sides by $\dfrac{4}{\pi}$.`, math: r`t=\frac{\pi}{3}\cdot\frac{4}{\pi}=\frac43\text{ min}` },
            { text: r`Check: put $t=\dfrac43$ back in.`, math: r`y=12\cos\frac{\pi}{3}+15=12\cdot\frac12+15=21\ \checkmark` },
          ],
          answer: r`$y=12\cos\!\left(\dfrac{\pi}{4}t\right)+15$. The rider first reaches $21$ m after $\dfrac43$ minutes, about $1$ minute $20$ seconds.`,
        },
        {
          type: "try",
          prompt: r`A wheel has radius $25$ m, axle height $30$ m and period $5$ minutes. What are the lowest and highest heights?`,
          answer: r`Lowest $30-25=5$ m. Highest $30+25=55$ m.`,
          hint: r`The amplitude is already the radius. Subtract it from the axle height, then add it.`,
        },
        {
          type: "try",
          prompt: r`Use the model $y=-30\cos\!\left(\dfrac{\pi}{2}t\right)+40$. Find the height at $t=2$ minutes.`,
          answer: r`$\dfrac{\pi}{2}\cdot2=\pi$ and $\cos\pi=-1$, so $y=-30(-1)+40=30+40=70$ m, the top.`,
          hint: r`Multiply $\tfrac{\pi}{2}$ by $2$ first, then take the cosine.`,
        },
      ],
    },
    {
      id: "mistakes-and-tests",
      title: "Common mistakes and how this shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Using the diameter as the amplitude", "Amplitude is from the midline to the top, which is the radius", r`Halve the diameter. Check: midline $+$ amplitude should equal the top`],
            ["Thinking the bottom is at height $0$", "The bottom is axle height minus radius", r`Compute midline $-$ amplitude. Use $0$ only if told the wheel touches the ground`],
            ["Reading the time to the top as the period", "From the bottom, the top is half a turn away", "Measure low point to low point, or double the time to the first top"],
            ["Connecting the five points with straight lines", "The real height is a smooth wave", "Draw a rounded curve through the same five points"],
            ["Counting time from the top when the graph starts at the bottom", "The start of the graph tells which key point is at $t=0$", "Write the five key points with their times before you answer a height question"],
            ["Using $+a\cos$ for a rider who boards at the bottom", "A plus cosine starts at the top", r`Use $-a\cos$ for the bottom and check $y(0)$`],
            ["Mixing time units", "The period and $t$ must be in the same unit", "Convert seconds to minutes before substituting"],
          ],
        },
        {
          type: "text",
          text: r`**On Mr. Gloade's tests and the EOC (the North Carolina end-of-course exam)** expect these tasks:

- Find the midline, amplitude and period of a wheel from its description.
- Find the highest and lowest heights.
- Sketch at least two revolutions from five key points per turn.
- Read the diameter, axle height and revolution time from a graph.
- Find a height at a later time using the repeat.
- Write a cosine model and substitute a time. Use radian mode.`,
        },
        {
          type: "callout",
          tone: "remember",
          text: r`On Mr. Gloade's worksheet the rider always starts at the lowest point at $t=0$, so every graph starts at its minimum. Check the start of any graph before you answer.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Mr. Gloade's wheel (diameter 60 m, axle 40 m, 4 min)"],
    rows: [
      ["Radius and diameter", r`Diameter $=2\times$ radius`, r`Radius $=30$ m`],
      ["Midline", r`Axle height, or $\dfrac{\max+\min}{2}$`, r`$40$ m`],
      ["Amplitude", r`Radius, or $\dfrac{\max-\min}{2}$. Always positive`, r`$30$ m`],
      ["Highest and lowest", r`Midline $\pm$ amplitude`, r`$70$ m and $10$ m`],
      ["Period", "Time for one turn; time between two identical points", r`$4$ min`],
      ["Five key points", r`Spaced $\dfrac{T}{4}$ apart: bottom, axle, top, axle, bottom`, r`$(0,10),(1,40),(2,70),(3,40),(4,10)$`],
      ["Repeat", "Subtract whole periods from the time", r`$t=6$ acts like $t=2$: $70$ m`],
      ["Cosine model (start at bottom)", r`$y=-a\cos\!\left(\dfrac{2\pi}{T}t\right)+d$`, r`$y=-30\cos\!\left(\dfrac{\pi}{2}t\right)+40$`],
    ],
    caption: r`Everything on this page, with the rule for each idea and the same wheel as the example.`,
  },
  practice: [
    "u7.ferris-wheel.basics",
    "u7.ferris-wheel.read-graph",
    "u7.ferris-wheel.model",
    "u7.ferris-wheel.evaluate",
    "u7.sinusoid-features.read-equation",
    "u7.sinusoid-features.from-extrema",
  ],
};
