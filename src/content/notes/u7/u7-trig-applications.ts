import type { TopicNotes } from "@/lib/content/notes-types";

// String.raw keeps LaTeX backslashes as written (one backslash in the source = one in the rendered math).
const r = String.raw;

export const notes: TopicNotes = {
  id: "u7-trig-applications",
  unitId: "u7",
  title: "Trig Applications",
  subtitle: "Using sine and cosine to describe things that repeat, and triangles to find lengths you cannot measure.",
  bigIdea: r`Many real things repeat in a loop: a Ferris wheel, the tide, the hours of daylight in a year, a jump rope. A **cosine model** $y=\pm a\cos\!\left(\frac{2\pi}{T}t\right)+d$ describes any of them once you know the highest value, the lowest value and the time for one loop. This page also re-teaches right-triangle trigonometry, the other kind of "trig application", where sine, cosine and tangent turn one known side and one angle into a missing side.`,
  before: ["f-right-triangles", "u7-d1-arc-measure-length-sector-area", "u7-d2-unit-circle", "u7-ferris-wheel", "u7-d3-graphing-sine-cosine"],
  videos: [
    {
      youtubeId: "Vw-RwPBWS8g",
      title: "Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period - Domain & Range",
      seconds: 1115,
      why: r`Covers how amplitude, period and shifts change the graph of sine and cosine. It is about graphing, not Ferris wheel word problems, so watch it with **The pieces of the model** to see what $a$, $d$ and the period do to the curve.`,
    },
    {
      youtubeId: "bm8oYKKlCXI",
      title: "How To Graph Trigonometric Functions | Trigonometry",
      seconds: 1357,
      why: r`A second walk through graphing trigonometric functions. Use it with **Seeing the model on a graph** if the picture of one cycle is still unclear.`,
    },
    {
      youtubeId: "QM1T6eL8t48",
      title: "Trigonometry - How To Solve Right Triangles",
      seconds: 617,
      why: r`Solving right triangles with trigonometry. It matches the section **Right-triangle trig: lengths you cannot measure**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What trig applications are and why you care",
      blocks: [
        {
          type: "text",
          text: r`This is a practice day. It covers two kinds of "trig applications". The first is **modeling**: writing an equation for something that repeats in a loop, then using the equation to answer questions. The second is **right-triangle trigonometry**: using an angle and one side of a right triangle to find another side.`,
        },
        {
          type: "term",
          term: "Periodic (repeating)",
          meaning: "Something that goes through the same pattern again and again, with equal time for each pass.",
          example: "A Ferris wheel rider goes up, down, up, down. The height pattern repeats every turn.",
        },
        {
          type: "term",
          term: "Cycle",
          meaning: "One full pass through the pattern, from a starting point until the pattern is about to repeat.",
          example: "One full turn of a Ferris wheel is one cycle.",
        },
        {
          type: "term",
          term: "Model",
          meaning: "An equation that describes how a real quantity changes. You put in a time and it gives back an estimate of the quantity.",
          example: "An equation that gives the rider's height $y$ for any time $t$.",
        },
        {
          type: "text",
          text: r`Why it matters:

- Many situations repeat: tides, seasons, sound waves, heartbeats, wheels. One kind of equation describes all of them.
- A model lets you answer questions you did not measure, such as how high the rider is at 42 seconds.
- On Mr. Gloade's tests and the EOC (the North Carolina end-of-course exam) you are asked to write the equation, evaluate it, change it, and read what each number means.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Maximum and minimum",
          meaning: "The highest value and the lowest value the quantity reaches. They are written $\\max$ and $\\min$ in short.",
          example: "A wheel's rider is at most 90 m high and at least 10 m high.",
        },
        {
          type: "term",
          term: "Radius and diameter",
          meaning: "The **diameter** of a circle is the distance straight across it through the center. The **radius** is half of that: the distance from the center to the edge.",
          example: "A wheel with diameter 80 m has radius $80\\div2=40$ m.",
        },
        {
          type: "term",
          term: "Axle",
          meaning: "The center point of a wheel, where it is held up. Its height above the ground is the height of the center of the circle.",
        },
        {
          type: "term",
          term: "Amplitude",
          meaning: r`How far the quantity moves **above or below its middle**. It is half the distance from the lowest value to the highest: $\dfrac{\max-\min}{2}$. For a wheel it is the radius.`,
          example: "Highest 90 and lowest 10: amplitude is $\\dfrac{90-10}{2}=40$.",
        },
        {
          type: "term",
          term: "Midline",
          meaning: r`The horizontal line exactly halfway between the highest and lowest values: $\dfrac{\max+\min}{2}$. In the model it is the number $d$ added at the end. For a wheel it is the height of the axle.`,
          example: "Highest 90 and lowest 10: midline is $\\dfrac{90+10}{2}=50$.",
        },
        {
          type: "term",
          term: "Period",
          meaning: "The time for one complete cycle. It is measured in the same unit as the time $t$ (seconds, minutes, hours or days).",
          example: "A wheel that takes 3 minutes for one turn has period $T=3$ minutes.",
        },
        {
          type: "term",
          term: "Radian",
          meaning: r`A way to measure an angle. A full turn is $2\pi\approx6.283$ radians, which is the same as $360^\circ$. Half a turn is $\pi$ radians, a quarter turn is $\frac{\pi}{2}$ radians.`,
        },
        {
          type: "term",
          term: "Radian mode",
          meaning: r`The calculator setting that reads the number inside $\cos$ as radians. The model puts a radian number inside the cosine, so the calculator must be in radian mode (the screen may show RAD). Test: $\cos\pi$ should give $-1$.`,
        },
        {
          type: "term",
          term: "Cosine (the function)",
          meaning: r`A rule written $\cos$. You give it an angle and it gives back a number between $-1$ and $1$. As the angle grows, the number rises and falls in a smooth wave. You will only need a few of its values, shown in the table below.`,
          example: r`$\cos0=1$ and $\cos\pi=-1$.`,
        },
        {
          type: "table",
          headers: ["Angle (radians)", "Part of a turn", "$\\cos$ of the angle"],
          rows: [
            ["$0$", "none", "$1$ (highest)"],
            [r`$\dfrac{\pi}{2}$`, "quarter turn", "$0$ (middle)"],
            [r`$\pi$`, "half turn", "$-1$ (lowest)"],
            [r`$\dfrac{3\pi}{2}$`, "three-quarter turn", "$0$ (middle)"],
            [r`$2\pi$`, "full turn", "$1$ (back to the highest)"],
          ],
          caption: "Cosine goes highest, middle, lowest, middle, highest in one full turn. Every model on this page is built from this pattern.",
        },
        {
          type: "term",
          term: "Pi",
          meaning: r`A fixed number, about $3.14159$. It shows up because a half turn is $\pi$ radians. Your calculator has a $\pi$ key.`,
        },
        {
          type: "term",
          term: "Sinusoid",
          meaning: "A smooth wave-shaped graph made by stretching, shifting or flipping the graph of sine or cosine. Every model on this page is a sinusoid.",
        },
      ],
    },
    {
      id: "picture",
      title: "Seeing the model on a graph",
      blocks: [
        {
          type: "text",
          text: "Picture before rule. Watch a rider on a Ferris wheel. The rider's **height above the ground** goes up and down, but the rider moves around a circle at a steady pace. If you plot height against time, the circle's motion becomes a wave.",
        },
        {
          type: "visual",
          visual: {
            kind: "ferris-wheel",
            props: { radius: 25, center: 30, period: 5 },
            caption: "Run the simulator and watch the rider's height against time. Notice where the rider is at t = 0.",
          },
        },
        {
          type: "text",
          text: r`Here is the wheel from Mr. Gloade's notes: diameter $80$ m, axle $50$ m above the ground, one turn in $3$ minutes, rider boards at the bottom. The radius is $40$ m, so the lowest point is $50-40=10$ m and the highest is $50+40=90$ m. Five points mark one turn: bottom, axle level, top, axle level, bottom, each a **quarter of the period** apart ($3\div4=0.75$ minutes).`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 6],
              y: [0, 100],
              step: 10,
              curves: [{ kind: "fn", expr: "-40*cos(2*pi*x/3)+50", domain: [0, 6], tone: "accent" }],
              hlines: [{ y: 50, tone: "muted", label: "midline 50 m (axle)" }],
              points: [
                { x: 0, y: 10, label: "bottom 10", tone: "accent" },
                { x: 0.75, y: 50, label: "axle level 50", tone: "accent" },
                { x: 1.5, y: 90, label: "top 90", tone: "accent" },
                { x: 2.25, y: 50, label: "axle level 50", tone: "accent" },
                { x: 3, y: 10, label: "bottom 10", tone: "accent" },
              ],
              xLabel: "time (minutes)",
              yLabel: "height (m)",
              caption: "Height of the rider on the 80 m wheel: y = -40 cos(2πt/3) + 50. One cycle takes 3 minutes. The curve is smooth, not zigzag.",
            },
          },
        },
        {
          type: "table",
          headers: ["Time $t$ (min)", "Where the rider is", "Height $y$ (m)"],
          rows: [
            ["$0$", "Bottom (start)", "$10$"],
            ["$0.75$ (quarter turn)", "Level with the axle, going up", "$50$"],
            ["$1.5$ (half turn)", "Top", "$90$"],
            ["$2.25$ (three-quarter turn)", "Level with the axle, going down", "$50$"],
            ["$3$ (full turn)", "Back at the bottom", "$10$"],
          ],
          caption: "Five key points for one cycle of the 80 m wheel.",
        },
        {
          type: "callout",
          tone: "remember",
          text: r`The graph of a rider who starts at the bottom starts at its **lowest** point. It is the graph of $\cos$ flipped upside down. A plain $\cos$ graph starts at its highest point.`,
        },
      ],
    },
    {
      id: "pieces",
      title: "The pieces of the model",
      blocks: [
        {
          type: "text",
          text: "The model has four pieces: amplitude $a$, midline $d$, period $T$ and a sign. You find each one from the story, one at a time. Some books and Mr. Gloade's notes write the time variable as $x$ instead of $t$. It is the same thing. These are the equations you need, in the order you use them.",
        },
      ],
      subsections: [
        {
          id: "amplitude-midline",
          title: "Highest, lowest, amplitude and midline",
          blocks: [
            {
              type: "text",
              text: "Often the story gives the highest and lowest values. A wheel gives the axle height and the radius instead. These three equations convert between the two.",
            },
            {
              type: "equation",
              name: "Amplitude",
              latex: r`a=\frac{y_{\max}-y_{\min}}{2}`,
              inWords: "The amplitude equals the highest value minus the lowest value, all divided by two.",
              symbols: [
                { symbol: "a", meaning: "The amplitude: how far the quantity goes above or below its middle. It is always positive here. For a wheel it is the radius." },
                { symbol: r`y_{\max}`, meaning: "The highest value of $y$. The small word max is a label, not a multiplication." },
                { symbol: r`y_{\min}`, meaning: "The lowest value of $y$." },
                { symbol: "2", meaning: "Dividing by 2 takes half of the total distance between lowest and highest, because the amplitude is measured from the middle." },
              ],
              use: r`Use it when the story gives the highest and lowest values. For a wheel you can skip it and use the radius, which is half the diameter. Do not use the full distance (the diameter) as the amplitude.`,
              example: r`Highest $9$, lowest $-1$: $a=\dfrac{9-(-1)}{2}=\dfrac{10}{2}=5$.`,
              formulaId: "u7.amplitude",
            },
            {
              type: "equation",
              name: "Midline",
              latex: r`d=\frac{y_{\max}+y_{\min}}{2}`,
              inWords: "The midline height equals the highest value plus the lowest value, divided by two. That is the average of the two.",
              symbols: [
                { symbol: "d", meaning: "The midline: the height of the horizontal line halfway between the highest and lowest values. It is the number added at the end of the model. For a wheel it is the axle height." },
                { symbol: r`y_{\max},\ y_{\min}`, meaning: "The highest and lowest values of $y$." },
                { symbol: "2", meaning: "Dividing the sum by 2 gives the average of two numbers." },
              ],
              use: r`Use it when the story gives the highest and lowest values. The midline is not the same as $y=0$ unless the highest and lowest values are opposites.`,
              example: r`Highest $9$, lowest $-1$: $d=\dfrac{9+(-1)}{2}=\dfrac{8}{2}=4$.`,
              formulaId: "u7.midline",
            },
            {
              type: "equation",
              name: "Highest and lowest points from the wheel",
              latex: r`y_{\max}=d+a,\qquad y_{\min}=d-a`,
              inWords: "The top is the midline plus the amplitude. The bottom is the midline minus the amplitude.",
              symbols: [
                { symbol: r`y_{\max}`, meaning: "The highest height." },
                { symbol: r`y_{\min}`, meaning: "The lowest height." },
                { symbol: "d", meaning: "The midline (axle height for a wheel)." },
                { symbol: "a", meaning: "The amplitude (radius for a wheel), used as a positive number." },
              ],
              use: r`Use it to find the top and bottom of a wheel, or to check a model. The bottom of a wheel is **not** $0$ unless the axle height equals the radius.`,
              example: r`Radius $25$ m, axle $30$ m: top $=30+25=55$ m, bottom $=30-25=5$ m.`,
              formulaId: "u7.wheel-extremes",
            },
          ],
        },
        {
          id: "period",
          title: "The period and what goes inside the cosine",
          blocks: [
            {
              type: "text",
              text: r`The cosine function repeats every time its input grows by $2\pi$ (one full turn in radians). We want it to repeat every $T$ units of time. So the input should be a number that equals $2\pi$ exactly when $t=T$. Multiplying $t$ by $\dfrac{2\pi}{T}$ does that.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Check it. Put $t=T$ into $\dfrac{2\pi}{T}t$: you get $\dfrac{2\pi}{T}\cdot T=2\pi$. That is one full turn, so the cosine has gone through exactly one cycle. If you put $t=\dfrac T2$, you get $\pi$, half a turn, so the rider is on the opposite side of the wheel.`,
            },
            {
              type: "equation",
              name: "Period and the number multiplying t",
              latex: r`T=\frac{2\pi}{|b|},\qquad b=\frac{2\pi}{T}`,
              inWords: "The period equals two pi divided by the size of b. Turned around, b equals two pi divided by the period.",
              symbols: [
                { symbol: "T", meaning: "The period: the time for one full cycle, in the same unit as $t$." },
                { symbol: "b", meaning: "The number that multiplies $t$ inside the cosine. It is **not** the period. It tells how many radians the angle grows per unit of time." },
                { symbol: "|b|", meaning: "Absolute value (the size of $b$ with the sign dropped). A negative $b$ gives the same period." },
                { symbol: r`2\pi`, meaning: r`One full turn in radians, about $6.283$.` },
              ],
              use: r`Use $T=\dfrac{2\pi}{|b|}$ to read the period from an equation. Use $b=\dfrac{2\pi}{T}$ to build the equation from a period.`,
              example: r`A $3$-minute wheel: $b=\dfrac{2\pi}{3}\approx2.094$. A model with $b=\pi$ has period $T=\dfrac{2\pi}{\pi}=2$.`,
              formulaId: "u7.period",
            },
            {
              type: "equation",
              name: "Period from a count",
              latex: r`T=\frac{\text{total time}}{\text{number of cycles}}`,
              inWords: "The period equals the total time divided by how many cycles happened in that time.",
              symbols: [
                { symbol: "T", meaning: "The time for **one** cycle." },
                { symbol: r`\text{total time}`, meaning: "How long the counting lasted, in the unit you want for the model." },
                { symbol: r`\text{number of cycles}`, meaning: "How many complete cycles (jumps, turns) happened in that time." },
              ],
              use: r`Use it when the story says how many repeats happen in some time instead of giving the period. If you divide the other way, you get the rate (cycles per unit of time), not the period.`,
              example: r`$10$ jumps in $2.65$ seconds: $T=\dfrac{2.65}{10}=0.265$ seconds per jump.`,
              formulaId: "u7.period-from-count",
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Never write $\cos(Tt)$ or $\cos(t/T)$. A $3$-minute wheel is $\cos\!\left(\dfrac{2\pi}{3}t\right)$, **not** $\cos(3t)$. The period goes in the bottom of the fraction together with $2\pi$.`,
            },
          ],
        },
        {
          id: "sign",
          title: "Cosine or upside-down cosine",
          blocks: [
            {
              type: "text",
              text: r`At $t=0$ the cosine's input is $0$ and $\cos0=1$. So $+a\cos(\dots)$ starts at its **highest** value. $-a\cos(\dots)$ starts at its **lowest** value. Decide the sign by asking where the quantity is when the clock starts.`,
            },
            {
              type: "table",
              headers: ["Where it starts at $t=0$", "Sign of $a$", "Model", "Value at $t=0$"],
              rows: [
                ["Highest value (top, longest day, high tide)", "$+$", r`$y=a\cos\!\left(\frac{2\pi}{T}t\right)+d$`, "$d+a$"],
                ["Lowest value (rider boards at the bottom, rope on the ground)", "$-$", r`$y=-a\cos\!\left(\frac{2\pi}{T}t\right)+d$`, "$d-a$"],
              ],
            },
            {
              type: "text",
              text: r`Because both versions use cosine, you never need a phase shift (a sideways slide). The sign is enough. If a story starts in the middle of a cycle, choose a clock start that makes it begin at the top or bottom, or ask your teacher whether to use a different wave. Mr. Gloade's problems always start at the top or the bottom.`,
            },
          ],
        },
        {
          id: "cosine-model",
          title: "The whole model",
          blocks: [
            {
              type: "equation",
              name: "Cosine model for repeating motion",
              latex: r`y=\pm\,a\cos\!\left(\frac{2\pi}{T}\,t\right)+d`,
              inWords: "The quantity equals plus or minus the amplitude, times the cosine of two pi over the period times the time, plus the midline.",
              symbols: [
                { symbol: "y", meaning: "The quantity being modeled (height, daylight hours, tide height). It depends on $t$." },
                { symbol: "t", meaning: "Time since the start, in the same unit as the period." },
                { symbol: "a", meaning: "The amplitude, a positive number: $\\dfrac{\\max-\\min}{2}$ (the radius of a wheel)." },
                { symbol: r`\pm`, meaning: "Plus or minus: you pick one. Plus if it starts at the top, minus if it starts at the bottom." },
                { symbol: "T", meaning: "The period: time for one cycle." },
                { symbol: r`\cos`, meaning: "The cosine function, with its input in radians." },
                { symbol: r`\dfrac{2\pi}{T}t`, meaning: "The angle, in radians. It reaches $2\\pi$ (one full turn) when $t=T$." },
                { symbol: "d", meaning: "The midline: the number added at the end. For a wheel it is the axle height." },
              ],
              use: r`Use it for anything that repeats smoothly and starts at its highest or lowest value. The calculator must be in radian mode, and $t$ must be in the unit of $T$.`,
              example: r`Wheel: $a=30$, $d=40$, $T=4$ minutes, starts at the bottom. $\dfrac{2\pi}{4}=\dfrac{\pi}{2}$, so $y=-30\cos\!\left(\dfrac{\pi}{2}t\right)+40$. Check: at $t=0$, $y=-30(1)+40=10$.`,
              formulaId: "u7.cosine-model",
            },
            {
              type: "callout",
              tone: "tip",
              text: r`Always do the check at $t=0$. The model should give $d-a$ (bottom start) or $d+a$ (top start). If it does not, the sign is wrong.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: write a model, then use it",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Find the highest and lowest values.** For a wheel, top $=$ axle $+$ radius and bottom $=$ axle $-$ radius.",
            r`**Amplitude** $a=\dfrac{\max-\min}{2}$ (the radius, never the diameter).`,
            r`**Midline** $d=\dfrac{\max+\min}{2}$ (the axle height).`,
            r`**Period** $T$ from the story. If the story gives a count, $T=\dfrac{\text{total time}}{\text{number of cycles}}$. If it says high tide to low tide, that is **half** a cycle, so double it.`,
            r`**Angle multiplier** $b=\dfrac{2\pi}{T}$.`,
            "**Sign:** plus if it starts at the top, minus if it starts at the bottom.",
            r`**Check** $t=0$.`,
          ],
        },
      ],
      subsections: [
        {
          id: "evaluate",
          title: "Using the model: units, radians and rounding",
          blocks: [
            {
              type: "text",
              text: "To answer \"how high at time $t$?\", put the time into the model and calculate.",
            },
            {
              type: "list",
              items: [
                r`**Match the units.** If $T$ is in minutes and the story says $42$ seconds, change it first: $t=\dfrac{42}{60}=0.7$ minutes. A minute has $60$ seconds, so divide seconds by $60$.`,
                r`**Use radian mode.** The input $\dfrac{2\pi t}{T}$ is in radians.`,
                "**Round last.** Keep full calculator values until the end, then round to the place asked (often $0.01$).",
                r`**Check with key points.** At $t=\dfrac T4$ you are at the midline. At $t=\dfrac T2$ you are at the opposite extreme.`,
              ],
            },
            {
              type: "equation",
              name: "Seconds to minutes",
              latex: r`t_{\text{min}}=\frac{t_{\text{sec}}}{60}`,
              inWords: "The time in minutes equals the time in seconds divided by sixty.",
              symbols: [
                { symbol: r`t_{\text{min}}`, meaning: "The time in minutes. The small word is a label." },
                { symbol: r`t_{\text{sec}}`, meaning: "The time in seconds." },
                { symbol: "60", meaning: "There are $60$ seconds in one minute." },
              ],
              use: "Use it when the model's period is in minutes but the question gives seconds. For hours to minutes, multiply by $60$ instead.",
              example: r`$66$ seconds: $t=\dfrac{66}{60}=1.1$ minutes.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Do not put $42$ into a model whose period is in minutes. That is $42$ minutes, many turns later. Underline the unit of the period first, then convert the time in the question to that unit.`,
            },
          ],
        },
        {
          id: "solve-time",
          title: "Going backward: when is it at a given height?",
          blocks: [
            {
              type: "text",
              text: r`Sometimes you know the height and want the time. Isolate the cosine, then undo it with the inverse cosine, written $\cos^{-1}$ (also called arccos). It answers: which angle has this cosine?`,
            },
            {
              type: "equation",
              name: "Solving for the time at a given height",
              latex: r`\cos\!\left(\frac{2\pi}{T}t\right)=\frac{y-d}{\pm a},\qquad t=\frac{T}{2\pi}\,u\ \text{ or }\ t=\frac{T}{2\pi}\,(2\pi-u)`,
              inWords: "First move the midline over and divide by the amplitude (with its sign) to get the cosine by itself. Call the inverse cosine of that number u. The times are T over two pi times u, or T over two pi times two pi minus u.",
              symbols: [
                { symbol: "y", meaning: "The height you are asked about." },
                { symbol: r`\pm a`, meaning: "The signed amplitude from the model. Use the sign that is actually in your model." },
                { symbol: "u", meaning: r`The angle $\cos^{-1}\!\left(\frac{y-d}{\pm a}\right)$ in radians, between $0$ and $\pi$. The calculator gives it in radian mode.` },
                { symbol: r`2\pi-u`, meaning: "The second angle in the same turn that has the same cosine. Cosine is the same at the angle $u$ and at $2\\pi-u$." },
                { symbol: r`\frac{T}{2\pi}`, meaning: "Undoes the multiplication by $\\frac{2\\pi}{T}$ to turn the angle back into a time." },
              ],
              use: r`Use it for questions like "when is the rider first at this height?". There are two times in each cycle (once going up, once going down), except when the value is exactly $-1$ or $1$, which happens only once per cycle (at the bottom or top). The pattern repeats: add $T$, $2T$, and so on for later times. The value $\dfrac{y-d}{\pm a}$ must be between $-1$ and $1$ (including those two values), or the height is never reached.`,
              example: r`Wheel $y=-20\cos\!\left(\frac{2\pi}{3}t\right)+28$ at $y=35$: $\cos(\dots)=\dfrac{35-28}{-20}=-0.35$, so $u=\cos^{-1}(-0.35)\approx1.9284$ and $t=\dfrac{3}{2\pi}(1.9284)\approx0.92$ minutes.`,
            },
          ],
        },
      ],
    },
    {
      id: "other-contexts",
      title: "Seasons, tides and ropes",
      blocks: [
        {
          type: "text",
          text: "The recipe is the same for any repeating situation. Only the story changes. Here is how the pieces show up in other settings.",
        },
        {
          type: "table",
          headers: ["Situation", "$y$", "Period $T$", "Starts at", "Sign"],
          rows: [
            ["Ferris wheel (rider boards at bottom)", "Height in m or ft", "Time for one turn", "Bottom (min)", "$-$"],
            ["Daylight hours (clock starts at the longest day)", "Hours of daylight", "$365.25$ days", "Maximum", "$+$"],
            ["Tide (clock starts at high tide)", "Water height", "Twice the time from high to low", "Maximum", "$+$"],
            ["Jump rope (starts on the ground)", "Height of rope", "Total time $\\div$ number of jumps", "Minimum", "$-$"],
          ],
          caption: "What changes between situations is the story. The model has the same shape.",
        },
        {
          type: "callout",
          tone: "why",
          text: r`The period of daylight is $365.25$ days because the seasons repeat every year. The $0.25$ is the extra quarter day in each year, which is why a leap day is added every fourth year.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 366],
              y: [6, 18],
              step: 2,
              curves: [{ kind: "fn", expr: "2.17*cos(2*pi*x/365.25)+12", domain: [0, 366], tone: "accent" }],
              hlines: [{ y: 12, tone: "muted", label: "midline 12 h" }],
              points: [
                { x: 0, y: 14.17, label: "June 21: 14.17", tone: "accent" },
                { x: 182.625, y: 9.83, label: "Dec 21: 9.83", tone: "accent" },
              ],
              xLabel: "days after June 21",
              yLabel: "daylight (h)",
              caption: "Daylight in Charlotte over a year: y = 2.17 cos(2πt/365.25) + 12. The sign is plus because June 21 is the longest day.",
            },
          },
        },
      ],
      subsections: [
        {
          id: "changes",
          title: "What changes when the situation changes",
          blocks: [
            {
              type: "text",
              text: "Each number in the model has a meaning, so you can predict what a change does.",
            },
            {
              type: "table",
              headers: ["Change in the story", "Amplitude $a$", "Midline $d$", "Period $T$", "Number multiplying $t$"],
              rows: [
                ["Twice as high a jump (rope still starts on the ground)", "doubles", "doubles", "same", "same"],
                ["Twice as fast", "same", "same", "halved", "doubles"],
                ["Bigger wheel, same axle height", "grows", "same", "same", "same"],
                ["Axle raised", "same", "rises", "same", "same"],
              ],
              caption: "Predict the change first, then rebuild the formula from the new amplitude, midline and period.",
            },
            {
              type: "callout",
              tone: "tip",
              text: r`For a jump that is twice as high, the **maximum** doubles. The midline is half the maximum when the minimum is $0$, so it doubles with it. Doubling only the amplitude would send the rope below the ground.`,
            },
          ],
        },
      ],
    },
    {
      id: "right-triangle",
      title: "Right-triangle trig: lengths you cannot measure",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade's Trig Applications day is about the wave models above. Your study guide and the EOC also use the older meaning of the words: **right-triangle trigonometry**. It finds a side or an angle of a right triangle when you cannot measure it directly, for example the height of a building from the ground.",
        },
        {
          type: "term",
          term: "Right triangle",
          meaning: "A triangle with one angle of exactly $90^\\circ$ (a square corner).",
        },
        {
          type: "term",
          term: "Hypotenuse",
          meaning: "The longest side of a right triangle. It is the side across from the right angle.",
        },
        {
          type: "term",
          term: "Opposite and adjacent",
          meaning: r`Pick one of the two sharp angles and call it $\theta$ (theta, the Greek letter used for an angle). The **opposite** side is directly across from $\theta$. The **adjacent** side touches $\theta$ and is not the hypotenuse. If you pick the other angle, opposite and adjacent swap.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "geometry",
              width: 320,
              height: 240,
              elements: [
                { kind: "polygon", points: [[40, 200], [260, 200], [260, 60]], tone: "accent", fill: false },
                { kind: "angle", vertex: [260, 200], from: [40, 200], to: [260, 60], right: true, tone: "success" },
                { kind: "label", at: [78, 190], text: "θ", tone: "warning", size: "md" },
                { kind: "label", at: [150, 224], text: "adjacent", size: "md" },
                { kind: "label", at: [292, 132], text: "opposite", size: "md" },
                { kind: "label", at: [130, 108], text: "hypotenuse", tone: "accent", size: "md" },
              ],
              caption: "The three sides, named from the angle θ. The right angle is at the lower right.",
            },
          },
        },
        {
          type: "term",
          term: "Angle of elevation",
          meaning: "The angle between the horizontal ground (or your eye level) and the line from you up to the object. Measure it upward from the horizontal.",
        },
      ],
      subsections: [
        {
          id: "sohcahtoa",
          title: "The three ratios",
          blocks: [
            {
              type: "text",
              text: "A ratio compares two lengths by dividing. In every right triangle with the same sharp angle, the ratios of the sides are the same, no matter how big the triangle is. That is why a calculator can store them.",
            },
            {
              type: "equation",
              name: "Sine",
              latex: r`\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}}`,
              inWords: "The sine of the angle theta equals the opposite side divided by the hypotenuse.",
              symbols: [
                { symbol: r`\theta`, meaning: "The sharp angle you are working from, in degrees for these problems." },
                { symbol: r`\sin\theta`, meaning: "The sine of $\\theta$: a number from the calculator. Set the calculator to degree mode here." },
                { symbol: r`\text{opposite}`, meaning: "The length of the side across from $\\theta$." },
                { symbol: r`\text{hypotenuse}`, meaning: "The length of the longest side." },
              ],
              use: "Use it when the problem involves the opposite side and the hypotenuse.",
              example: r`$\theta=30^\circ$: $\sin30^\circ=0.5$, so a $10$ ft ladder reaches $10(0.5)=5$ ft up the wall.`,
            },
            {
              type: "equation",
              name: "Cosine",
              latex: r`\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}`,
              inWords: "The cosine of theta equals the adjacent side divided by the hypotenuse.",
              symbols: [
                { symbol: r`\cos\theta`, meaning: "The cosine of $\\theta$, a number from the calculator (degree mode)." },
                { symbol: r`\text{adjacent}`, meaning: "The side that touches $\\theta$ and is not the hypotenuse." },
                { symbol: r`\text{hypotenuse}`, meaning: "The longest side." },
              ],
              use: "Use it when the problem involves the adjacent side and the hypotenuse.",
              example: r`$\theta=60^\circ$ and hypotenuse $20$: adjacent $=20\cos60^\circ=20(0.5)=10$.`,
            },
            {
              type: "equation",
              name: "Tangent",
              latex: r`\tan\theta=\frac{\text{opposite}}{\text{adjacent}}`,
              inWords: "The tangent of theta equals the opposite side divided by the adjacent side.",
              symbols: [
                { symbol: r`\tan\theta`, meaning: "The tangent of $\\theta$, a number from the calculator (degree mode)." },
                { symbol: r`\text{opposite},\ \text{adjacent}`, meaning: "The two legs, named from $\\theta$. The hypotenuse is not used." },
              ],
              use: "Use it when the problem involves the two legs and no hypotenuse.",
              example: r`$\tan45^\circ=1$, so the two legs of a $45^\circ$ right triangle are equal.`,
            },
            {
              type: "callout",
              tone: "remember",
              text: "Memory aid, SOH CAH TOA: **S**ine is **O**pposite over **H**ypotenuse. **C**osine is **A**djacent over **H**ypotenuse. **T**angent is **O**pposite over **A**djacent.",
            },
            {
              type: "equation",
              name: "Finding an angle (inverse trig)",
              latex: r`\theta=\sin^{-1}\!\left(\frac{\text{opp}}{\text{hyp}}\right),\quad \theta=\cos^{-1}\!\left(\frac{\text{adj}}{\text{hyp}}\right),\quad \theta=\tan^{-1}\!\left(\frac{\text{opp}}{\text{adj}}\right)`,
              inWords: "To find the angle, take the inverse sine, inverse cosine or inverse tangent of the matching ratio.",
              symbols: [
                { symbol: r`\sin^{-1},\ \cos^{-1},\ \tan^{-1}`, meaning: "The inverse functions: they take a ratio and give back the angle. The small $-1$ is **not** a power; it does not mean one over." },
                { symbol: r`\text{opp},\ \text{adj},\ \text{hyp}`, meaning: "Short for the opposite side, adjacent side and hypotenuse." },
              ],
              use: "Use it when you know two sides and want an angle. Calculator in degree mode.",
              example: r`Opposite $5$, adjacent $12$: $\theta=\tan^{-1}\!\left(\dfrac{5}{12}\right)\approx22.6^\circ$.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`Wave models need the calculator in **radian** mode. Right-triangle problems in degrees need **degree** mode. Switch the setting every time you change kind of problem.`,
            },
          ],
        },
        {
          id: "triangle-method",
          title: "Method: find a missing side or angle",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Draw the triangle and mark the right angle and the angle $\\theta$ you know or want.",
                "Label the sides **opposite**, **adjacent** and **hypotenuse** from $\\theta$.",
                "Pick the ratio that uses the side you know and the side you want (SOH CAH TOA).",
                "Write the equation, then solve for the unknown. A side in the denominator needs a division step.",
                "Calculate in degree mode and round at the end.",
              ],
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
          title: "1. Write a wheel model (Mr. Gloade's wheel)",
          problem: r`A Ferris wheel has diameter $80$ m, its axle is $50$ m above the ground and it turns once every $3$ minutes. A rider boards at the bottom. Write the height $y$ in meters at time $t$ minutes.`,
          steps: [
            { text: "The amplitude is the radius, which is half the diameter. We divide by 2 because the amplitude is measured from the middle, not across the whole wheel.", math: r`a=\frac{80}{2}=40` },
            { text: "The midline is the axle height, because the axle is at the middle of the circle.", math: r`d=50` },
            { text: "The period is the time for one turn. The angle multiplier is two pi divided by the period.", math: r`T=3,\qquad b=\frac{2\pi}{3}` },
            { text: "The rider starts at the bottom, which is the lowest value, so the sign of $a$ is negative.", math: r`y=-40\cos\!\left(\frac{2\pi}{3}t\right)+50` },
            { text: "Check $t=0$. The model should give the bottom, $50-40=10$ m. Since $\\cos0=1$, we get $-40(1)+50=10$.", math: r`y(0)=-40\cos(0)+50=10\ \checkmark` },
            { text: "Check a quarter of the period, $t=0.75$. The angle is $\\frac{2\\pi}{3}(0.75)=\\frac{\\pi}{2}$, and $\\cos\\frac{\\pi}{2}=0$, so the rider is at axle level.", math: r`y(0.75)=-40(0)+50=50\ \checkmark` },
          ],
          answer: r`$y=-40\cos\!\left(\dfrac{2\pi}{3}t\right)+50$.`,
        },
        {
          type: "example",
          title: "2. Evaluate, with a unit change",
          problem: r`A wheel has diameter $30$ ft, axle height $20$ ft and period $2$ minutes. A rider boards at the bottom. How high is the rider after $42$ seconds and after $66$ seconds? Round to $0.1$ ft.`,
          steps: [
            { text: "Radius $=30\\div2=15$ ft, so the amplitude is $15$. Midline $=20$. (So the lowest point is $20-15=5$ ft and the highest is $20+15=35$ ft.) The angle multiplier is $\\frac{2\\pi}{2}=\\pi$. The rider starts at the bottom, so the sign is negative.", math: r`y=-15\cos(\pi t)+20` },
            { text: "The period is in minutes, so change seconds to minutes by dividing by $60$.", math: r`t_1=\frac{42}{60}=0.7,\qquad t_2=\frac{66}{60}=1.1` },
            { text: "Put $t=0.7$ in. The angle is $0.7\\pi$ radians (that is $126^\\circ$). Calculator in radian mode: $\\cos(0.7\\pi)\\approx-0.5878$.", math: r`y=-15(-0.5878)+20=8.817+20` },
            { text: "A negative times a negative is positive, so we add. Round to $0.1$.", math: r`y\approx28.8\text{ ft}` },
            { text: "Put $t=1.1$ in. The angle is $1.1\\pi$. $\\cos(1.1\\pi)\\approx-0.9511$.", math: r`y=-15(-0.9511)+20=14.267+20` },
            { text: "Round. Sanity check: $1.1$ minutes is a little past the half turn ($1$ minute), where the rider is at the top, $35$ ft. The answer should be a little under $35$.", math: r`y\approx34.3\text{ ft}` },
          ],
          answer: r`About $28.8$ ft after $42$ s and $34.3$ ft after $66$ s.`,
        },
        {
          type: "example",
          title: "3. Daylight over a year",
          problem: r`In Charlotte the longest day, June 21, has $14.17$ hours of daylight. The average over the year is $12$ hours. The pattern repeats every $365.25$ days. Let $t$ be days after June 21. (a) Write a model. (b) Find the daylight on July 4. (c) Find the shortest day's daylight.`,
          steps: [
            { text: "The midline is the average, $12$. The maximum is $14.17$, so the amplitude is the distance from the midline up to the maximum.", math: r`d=12,\qquad a=14.17-12=2.17` },
            { text: "The clock starts on the longest day, the maximum, so the sign is positive. The period is $365.25$ days.", math: r`y=2.17\cos\!\left(\frac{2\pi}{365.25}t\right)+12` },
            { text: "July 4 comes $9$ days after June 21 to the end of June, plus $4$ more days in July. The start day is $t=0$, so count days **after** it.", math: r`t=9+4=13` },
            { text: "Compute the angle in radians, then the cosine.", math: r`\frac{2\pi(13)}{365.25}\approx0.2236,\qquad \cos(0.2236)\approx0.9751` },
            { text: "Multiply and add. Round to $0.01$. (The teacher's key shows $14.17$ here; that is the maximum at $t=0$, not the value on day $13$.)", math: r`y\approx2.17(0.9751)+12\approx14.12\text{ h}` },
            { text: "The shortest day is the minimum, midline minus amplitude.", math: r`y_{\min}=12-2.17=9.83\text{ h}` },
          ],
          answer: r`(a) $y=2.17\cos\!\left(\dfrac{2\pi}{365.25}t\right)+12$. (b) About $14.12$ hours. (c) $9.83$ hours.`,
        },
        {
          type: "example",
          title: "4. Jump rope, then double the height and speed",
          problem: r`A jump rope's midpoint is $7$ inches off the ground at its highest and on the ground at its lowest. It makes $10$ jumps in $2.65$ seconds, and starts on the ground. (a) Write a model with $t$ in seconds. (b) Write the model if the jump height and the speed are both doubled.`,
          steps: [
            { text: "The maximum is $7$ and the minimum is $0$. The amplitude and midline are half of the range and the average.", math: r`a=\frac{7-0}{2}=3.5,\qquad d=\frac{7+0}{2}=3.5` },
            { text: "The period comes from the count: total time divided by the number of jumps.", math: r`T=\frac{2.65}{10}=0.265\text{ s}` },
            { text: "The angle multiplier is two pi over the period. The rope starts at the minimum (on the ground), so the sign is negative.", math: r`b=\frac{2\pi}{0.265}\approx23.71,\qquad y=-3.5\cos\!\left(\frac{2\pi}{0.265}t\right)+3.5` },
            { text: "Check $t=0$. We get $-3.5+3.5=0$, which is on the ground.", math: r`y(0)=-3.5(1)+3.5=0\ \checkmark` },
            { text: "Part (b). Double the height means the maximum becomes $14$. The rope still touches the ground, so the amplitude and midline are both $7$.", math: r`a=7,\qquad d=7` },
            { text: "Double the speed means the period is **halved**: $0.265\\div2=0.1325$ s. The multiplier doubles.", math: r`b=\frac{2\pi}{0.1325}\approx47.42` },
            { text: "Rebuild the model from the new pieces.", math: r`y=-7\cos\!\left(\frac{2\pi}{0.1325}t\right)+7` },
          ],
          answer: r`(a) $y=-3.5\cos\!\left(\dfrac{2\pi}{0.265}t\right)+3.5$. (b) $y=-7\cos\!\left(\dfrac{2\pi}{0.1325}t\right)+7$.`,
        },
        {
          type: "example",
          title: "5. A tide model with a clock",
          problem: r`At a harbor the tide is highest, $6.8$ ft, at $2{:}00$ pm and lowest, $1.2$ ft, $6.2$ hours later. Let $t$ be hours after $2{:}00$ pm. (a) Write a model. (b) Find the tide height at $5{:}30$ pm. (c) When is the next low tide, and when is the next high tide after $2{:}00$ pm?`,
          steps: [
            { text: "Amplitude and midline from the highest and lowest values.", math: r`a=\frac{6.8-1.2}{2}=2.8,\qquad d=\frac{6.8+1.2}{2}=4` },
            { text: "High tide to low tide is only **half** a cycle (top to bottom). The full cycle is double that.", math: r`T=2(6.2)=12.4\text{ h}` },
            { text: "The clock starts at high tide, the maximum, so the sign is positive.", math: r`y=2.8\cos\!\left(\frac{2\pi}{12.4}t\right)+4` },
            { text: "$5{:}30$ pm is $3.5$ hours after $2{:}00$ pm. Find the angle.", math: r`\frac{2\pi(3.5)}{12.4}\approx1.7735\text{ rad}` },
            { text: "Radian-mode cosine of that angle is about $-0.2013$. Multiply by $2.8$ and add $4$.", math: r`y\approx2.8(-0.2013)+4=-0.5636+4\approx3.44\text{ ft}` },
            { text: "Low tide is half a period after the start, high tide is a full period after: $6.2$ h and $12.4$ h. Convert to clock times.", math: r`2{:}00\text{ pm}+6\text{ h }12\text{ min}=8{:}12\text{ pm},\quad 2{:}00\text{ pm}+12\text{ h }24\text{ min}=2{:}24\text{ am}` },
          ],
          answer: r`(a) $y=2.8\cos\!\left(\dfrac{2\pi}{12.4}t\right)+4$. (b) About $3.44$ ft. (c) Low tide at $8{:}12$ pm, next high tide at $2{:}24$ am.`,
        },
        {
          type: "example",
          title: "6. When is the rider at a given height?",
          problem: r`A wheel's height is $y=-20\cos\!\left(\dfrac{2\pi}{3}t\right)+28$ ft with $t$ in minutes. When, in the first turn, is the rider at $35$ ft? Round to $0.01$ minutes.`,
          steps: [
            { text: "Set the model equal to $35$.", math: r`-20\cos\!\left(\frac{2\pi}{3}t\right)+28=35` },
            { text: "Subtract $28$ from both sides to start getting the cosine alone.", math: r`-20\cos\!\left(\frac{2\pi}{3}t\right)=7` },
            { text: "Divide both sides by $-20$. This is why the sign matters: the answer is negative.", math: r`\cos\!\left(\frac{2\pi}{3}t\right)=-\frac{7}{20}=-0.35` },
            { text: "Undo the cosine with the inverse cosine, in radian mode. This is the first angle, $u$.", math: r`u=\cos^{-1}(-0.35)\approx1.9284` },
            { text: "Cosine has the same value at $u$ and at $2\\pi-u$ in one turn, so there is a second angle.", math: r`2\pi-u\approx6.2832-1.9284=4.3548` },
            { text: "Turn each angle back into a time by multiplying by $\\frac{3}{2\\pi}$ (the reverse of multiplying by $\\frac{2\\pi}{3}$).", math: r`t_1=\frac{3}{2\pi}(1.9284)\approx0.92,\qquad t_2=\frac{3}{2\pi}(4.3548)\approx2.08` },
            { text: "Check: both times are between $0$ and $3$ (one turn), and they add up to $3$, which is expected because the up-and-down pattern is mirror symmetric around the half turn.", math: r`0.92+2.08=3.00\ \checkmark` },
          ],
          answer: r`At about $0.92$ minutes (going up) and $2.08$ minutes (going down). The pattern repeats every $3$ minutes.`,
        },
        {
          type: "example",
          title: "7. Right-triangle word problem",
          problem: r`You stand $50$ ft from the base of a tall flagpole. The angle of elevation from the ground to the top of the pole is $35^\circ$. How tall is the pole? (Ignore your height.)`,
          steps: [
            { text: "Draw a right triangle. The ground distance $50$ is the side touching the $35^\\circ$ angle, so it is **adjacent**. The pole is across from the angle, so it is **opposite**. The hypotenuse is not involved.", math: r`\theta=35^\circ,\quad \text{adjacent}=50,\quad \text{opposite}=h` },
            { text: "Opposite and adjacent together means tangent.", math: r`\tan35^\circ=\frac{h}{50}` },
            { text: "Multiply both sides by $50$ to get $h$ alone.", math: r`h=50\tan35^\circ` },
            { text: "Calculator in **degree** mode: $\\tan35^\\circ\\approx0.7002$. Multiply and round.", math: r`h\approx50(0.7002)\approx35.0\text{ ft}` },
          ],
          answer: r`About $35.0$ ft.`,
        },
        {
          type: "try",
          prompt: r`A Ferris wheel has diameter $50$ m, axle height $30$ m and period $5$ minutes. A rider boards at the bottom. Write $y$ as a function of $t$ (minutes).`,
          answer: r`$y=-25\cos\!\left(\dfrac{2\pi}{5}t\right)+30$.`,
          hint: "Amplitude is the radius. The rider starts at the bottom, so the sign is negative.",
        },
        {
          type: "try",
          prompt: r`A wheel's model is $y=-20\cos\!\left(\dfrac{\pi}{3}t\right)+30$ with $t$ in minutes. How high is the rider at $t=2$ minutes?`,
          answer: r`The angle is $\dfrac{\pi}{3}(2)=\dfrac{2\pi}{3}$ and $\cos\dfrac{2\pi}{3}=-\dfrac12$, so $y=-20\left(-\dfrac12\right)+30=10+30=40$.`,
          hint: r`$\cos\dfrac{2\pi}{3}$ is a special value.`,
        },
        {
          type: "try",
          prompt: r`A jump rope turns $12$ times in $3$ seconds. What is the period, and what number multiplies $t$ inside the cosine?`,
          answer: r`$T=\dfrac{3}{12}=0.25$ s. The multiplier is $\dfrac{2\pi}{0.25}=8\pi\approx25.13$.`,
          hint: "Total time divided by number of jumps.",
        },
        {
          type: "try",
          prompt: r`A wheel has period $4$ minutes. What $t$ in minutes do you use for $90$ seconds?`,
          answer: r`$t=\dfrac{90}{60}=1.5$ minutes.`,
          hint: "A minute has 60 seconds.",
        },
        {
          type: "try",
          prompt: r`For a top-start wheel $y=12\cos\!\left(\dfrac{\pi}{4}t\right)+15$ (period $8$ minutes), find the first two times the rider is at $21$ m.`,
          answer: r`$\cos\!\left(\frac{\pi}{4}t\right)=\dfrac{21-15}{12}=\dfrac12$. The angles are $\dfrac{\pi}{3}$ and $\dfrac{5\pi}{3}$. Multiply by $\dfrac{4}{\pi}$: $t=\dfrac43$ and $t=\dfrac{20}{3}$ minutes.`,
          hint: r`Isolate the cosine first. $\cos\dfrac{\pi}{3}=\dfrac12$.`,
        },
        {
          type: "try",
          prompt: r`A $12$ ft ladder leans against a wall and makes a $65^\circ$ angle with the ground. How high up the wall does it reach? Round to $0.1$ ft.`,
          answer: r`Opposite and hypotenuse, so sine: $h=12\sin65^\circ\approx12(0.9063)\approx10.9$ ft.`,
          hint: "The wall height is opposite the angle. The ladder is the hypotenuse.",
        },
      ],
    },
    {
      id: "mistakes-tests",
      title: "Common mistakes and how this shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Using the diameter as the amplitude", "The amplitude is measured from the middle to the top, which is the radius", r`Halve the diameter, or use $\dfrac{\max-\min}{2}$`],
            [r`Writing $\cos(3t)$ for a $3$-minute wheel`, "The input must grow by $2\\pi$ per cycle, so it is $\\frac{2\\pi}{T}t$", r`Write $b=\dfrac{2\pi}{T}$ first`],
            ["Plus cosine when the rider boards at the bottom", r`$\cos0=1$, so $+a\cos$ starts at the top`, "Check $t=0$ against the story"],
            ["Putting seconds into a model in minutes", "$t$ must be in the unit of the period", r`Divide seconds by $60$ first`],
            ["Calculator in degree mode for a wave model", "The angle $\\frac{2\\pi t}{T}$ is in radians", r`Look for RAD. Test: $\cos\pi=-1$`],
            ["Treating the lowest point as height $0$", r`The minimum is $d-a$`, r`Compute $d-a$`],
            ["Counting June 21 to July 4 as $14$ days", "The start day is $t=0$", r`Count days **after**: $9+4=13$`],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`On a half-cycle question (high tide to low tide, top to bottom) the time you are given is **half** the period. Double it before using $b=\dfrac{2\pi}{T}$.`,
        },
        {
          type: "text",
          text: r`On Mr. Gloade's tests and the EOC, expect these question types:

- Write a model from a description of a wheel, tide, season or jump rope.
- Evaluate the model at a time given in a different unit, answered to $0.01$.
- Choose between $+a\cos$ and $-a\cos$ from where the quantity starts.
- Change the model when a height or speed is doubled, and explain each number.
- Find when the quantity reaches a height.
- Find a side or angle of a right triangle.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      [r`Amplitude $a$`, r`$\dfrac{\max-\min}{2}$; for a wheel, the radius`, r`Max $90$, min $10$: $a=40$`],
      [r`Midline $d$`, r`$\dfrac{\max+\min}{2}$; for a wheel, the axle height`, r`Max $90$, min $10$: $d=50$`],
      [r`Top and bottom`, r`$d+a$ and $d-a$`, r`$d=30,\ a=25$: $55$ and $5$`],
      [r`Period $T$`, r`Time for one cycle; $b=\dfrac{2\pi}{T}$ is what multiplies $t$`, r`$T=3$: $b=\dfrac{2\pi}{3}$`],
      [r`Period from a count`, r`$T=\dfrac{\text{total time}}{\text{number of cycles}}$`, r`$10$ jumps in $2.65$ s: $T=0.265$`],
      [r`Sign`, "Plus if it starts at the top, minus if at the bottom", r`Rider boards at the bottom: $-a\cos$`],
      [r`The model`, r`$y=\pm a\cos\!\left(\dfrac{2\pi}{T}t\right)+d$`, r`$y=-40\cos\!\left(\dfrac{2\pi}{3}t\right)+50$`],
      [r`Using it`, "Convert time to the period's unit, radian mode, round last", r`$66$ s $=1.1$ min`],
      [r`Time for a height`, r`Isolate $\cos$, use $\cos^{-1}$, get $u$ and $2\pi-u$, then multiply by $\dfrac{T}{2\pi}$`, r`$\cos=-0.35$: $t\approx0.92$ and $2.08$`],
      [r`Right triangle`, "SOH CAH TOA, degree mode", r`$h=50\tan35^\circ\approx35.0$`],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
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
};
