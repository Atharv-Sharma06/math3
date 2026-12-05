import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u7-d3-graphing-sine-cosine",
  unitId: "u7",
  title: "Graphing Sine and Cosine (Sinusoidal Graphs)",
  subtitle: "How to draw, read and write any sine or cosine wave from four numbers.",
  bigIdea: r`A **sinusoidal graph** is the wave you get by graphing sine or cosine. Every such wave is the same basic wave that has been made taller or shorter, squeezed or stretched, slid sideways and slid up or down. Four numbers in the equation, called $a$, $b$, $c$ and $d$, control those four changes, so once you can read them you can draw any wave and write an equation for any graph.`,
  before: ["f-coordinate-plane", "f-functions", "u1-d4-transformations", "u7-d1-arc-measure-length-sector-area", "u7-d2-unit-circle"],
  videos: [
    {
      youtubeId: "Vw-RwPBWS8g",
      title: "Graphing Sine and Cosine Trig Functions With Transformations, Phase Shifts, Period - Domain & Range",
      seconds: 1115,
      why: r`Shows how to graph sine and cosine with transformations, period and phase shifts, and covers domain and range. It follows this page closely, especially **The four numbers a, b, c and d** and **Method: graph one cycle with five key points**.`,
    },
    {
      youtubeId: "bm8oYKKlCXI",
      title: "How To Graph Trigonometric Functions | Trigonometry",
      seconds: 1357,
      why: r`A second walk through graphing trigonometric functions. Watch it if you want another explanation of **Method: graph one cycle with five key points**.`,
    },
    {
      youtubeId: "fo_q9mEAFp4",
      title: "Graphing Trigonometric Functions, Phase Shift, Period, Transformations, Tangent, Cosecant, Cosine",
      seconds: 4077,
      why: r`A long video that covers sine and cosine and then other trigonometric functions. Watch only the sine and cosine part, which goes with **Phase shift** and **Writing an equation from a graph**. The tangent and cosecant parts are not part of this lesson.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a sinusoidal graph is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Many things in life repeat in a smooth up-and-down pattern: the height of a Ferris wheel seat, the tide at a beach, the temperature across a year, the sound from a guitar string. A graph of such a pattern looks like a wave. In this lesson you learn to draw that wave, to describe it with four numbers, and to write its equation.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: r`A rule that takes one number in (the input, usually $x$) and gives exactly one number out (the output, usually $y$). A graph shows every input and its output as a point.`,
          example: r`The rule $y=2x$ turns the input $3$ into the output $6$.`,
        },
        {
          type: "term",
          term: "Radian",
          meaning: r`A way to measure an angle, using the number $\pi$ (pi, about $3.14$). A full turn around a circle is $360^\circ$, which is $2\pi$ radians, about $6.28$. Half a turn is $\pi$ radians and a quarter turn is $\dfrac{\pi}{2}$ radians. On these graphs the x-values are angles in radians.`,
          example: r`A quarter turn is $360^\circ\div4=90^\circ$, and $2\pi\div4=\dfrac{\pi}{2}$, so $90^\circ=\dfrac{\pi}{2}$ radians.`,
        },
        {
          type: "term",
          term: "Sine and cosine",
          meaning: r`Two functions of an angle. Picture a point moving around a circle of radius $1$ (the unit circle), starting at the far right. For an angle $\theta$ (the Greek letter theta), **sine** $\sin\theta$ is the point's height and **cosine** $\cos\theta$ is how far it is to the right of the center (negative if it is to the left). Both numbers always stay between $-1$ and $1$.`,
          example: r`After a quarter turn the point is at the top, so $\sin\dfrac{\pi}{2}=1$ and $\cos\dfrac{\pi}{2}=0$.`,
        },
        {
          type: "term",
          term: "Sinusoid (sinusoidal graph)",
          meaning: r`Any graph that is a sine or cosine wave, possibly stretched, squeezed or slid. The word means "sine-like".`,
        },
        {
          type: "term",
          term: "Periodic",
          meaning: r`Repeating the same pattern again and again, with the same length each time. One full pattern is called a **cycle**.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`The graph of sine is a wave because the point on the unit circle keeps going around. Its height rises to the top, falls to the bottom and rises again, over and over. Graphing the height against the angle turns that circular motion into a wave. That is why the same two functions describe Ferris wheels, tides and sound.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need to describe a wave",
      blocks: [
        {
          type: "text",
          text: r`Five words describe almost everything about a wave. Learn them now, because every example below uses them.`,
        },
        {
          type: "term",
          term: "Maximum and minimum",
          meaning: r`The **maximum** is the highest y-value of the wave (the top of each hill). The **minimum** is the lowest y-value (the bottom of each valley).`,
          example: r`The plain sine wave has maximum $1$ and minimum $-1$.`,
        },
        {
          type: "term",
          term: "Midline",
          meaning: r`The horizontal line exactly halfway between the maximum and the minimum. The wave moves up and down around it. Its equation is $y=$ a number.`,
          example: r`A wave with maximum $9$ and minimum $-1$ has midline $y=4$, because $4$ is halfway between $-1$ and $9$.`,
        },
        {
          type: "term",
          term: "Amplitude",
          meaning: r`The distance from the midline up to the maximum (or down to the minimum). It is a distance, so it is never negative.`,
          example: r`Midline $4$ and maximum $9$ give amplitude $9-4=5$.`,
        },
        {
          type: "term",
          term: "Period",
          meaning: r`The horizontal length of one full cycle: how far you move along the x-axis before the wave starts repeating.`,
          example: r`The plain sine wave repeats every $2\pi$, so its period is $2\pi$.`,
        },
        {
          type: "term",
          term: "Phase shift (horizontal shift)",
          meaning: r`How far the wave has been slid to the right (positive) or to the left (negative) compared with the plain wave.`,
        },
        {
          type: "term",
          term: "Vertical shift",
          meaning: r`How far the wave has been slid up (positive) or down (negative). It moves the midline.`,
        },
        {
          type: "term",
          term: "Key points",
          meaning: r`The five points of one cycle where the wave is at the midline, a maximum or a minimum: the start, a quarter of the way, halfway, three quarters of the way and the end. Drawing a smooth curve through them draws the wave.`,
        },
        {
          type: "table",
          headers: ["Word", "What it measures", "Direction", "Can it be negative?"],
          rows: [
            ["Amplitude", "Midline to maximum", "Vertical", "No, it is a distance"],
            ["Period", "Length of one cycle", "Horizontal", "No, it is a length"],
            ["Phase shift", "Slide left or right", "Horizontal", "Yes: positive is right, negative is left"],
            ["Vertical shift", "Slide up or down (midline height)", "Vertical", "Yes: positive is up, negative is down"],
          ],
          caption: "Two of the words are lengths and cannot be negative. The two shifts are slides and have a direction.",
        },
      ],
    },
    {
      id: "picture",
      title: "The picture first: the two plain waves",
      blocks: [
        {
          type: "text",
          text: r`Before any formula, look at the two plain waves, called the **parent graphs**. They have no stretching or sliding. The dashed curve is cosine and the solid curve is sine.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 6.5],
              y: [-1.5, 1.5],
              curves: [
                { kind: "fn", expr: "sin(x)", domain: [0, 6.4], tone: "accent" },
                { kind: "fn", expr: "cos(x)", domain: [0, 6.4], tone: "muted", dashed: true },
              ],
              xTicks: "pi",
              caption: "Solid: y = sin x. Dashed: y = cos x. Each repeats every 2π.",
            },
            caption: "The two parent waves over one cycle. Cosine looks like sine slid to the left.",
          },
        },
        {
          type: "text",
          text: r`Each parent wave is built from five key points. They are a quarter of a cycle apart, and a full cycle is $2\pi$, so the x-values are $0$, $\dfrac{\pi}{2}$, $\pi$, $\dfrac{3\pi}{2}$ and $2\pi$.`,
        },
        {
          type: "table",
          headers: ["x", "$0$", "$\\dfrac{\\pi}{2}$", "$\\pi$", "$\\dfrac{3\\pi}{2}$", "$2\\pi$"],
          rows: [
            ["$y=\\sin x$", "$0$", "$1$", "$0$", "$-1$", "$0$"],
            ["Where sine is", "midline, going up", "maximum", "midline, going down", "minimum", "midline, going up"],
            ["$y=\\cos x$", "$1$", "$0$", "$-1$", "$0$", "$1$"],
            ["Where cosine is", "maximum", "midline, going down", "minimum", "midline, going up", "maximum"],
          ],
          caption: "Sine pattern: midline, max, midline, min, midline. Cosine pattern: max, midline, min, midline, max.",
        },
        {
          type: "list",
          items: [
            r`**Sine** starts at the midline and goes up, because $\sin0=0$.`,
            r`**Cosine** starts at its maximum, because $\cos0=1$.`,
            r`The plain waves have **amplitude** $1$, **period** $2\pi$, **midline** $y=0$ and no shifts.`,
            r`Both waves go on forever to the left and right. You draw one or two cycles.`,
          ],
        },
        {
          type: "equation",
          name: "Cosine is a slid sine",
          latex: r`\cos\theta=\sin\!\left(\theta+\frac{\pi}{2}\right)`,
          inWords: r`The cosine of an angle equals the sine of that angle plus a quarter turn.`,
          symbols: [
            { symbol: r`\cos\theta`, meaning: r`The cosine of the angle $\theta$.` },
            { symbol: r`\sin(\cdot)`, meaning: r`The sine of whatever is inside the parentheses.` },
            { symbol: r`\theta`, meaning: "The angle in radians, the input of the function." },
            { symbol: r`\dfrac{\pi}{2}`, meaning: r`A quarter turn in radians, about $1.57$.` },
          ],
          use: r`To see that one wave can be written with sine or with cosine. Adding $\dfrac{\pi}{2}$ inside moves the graph to the LEFT by $\dfrac{\pi}{2}$.`,
          example: r`At $\theta=0$: $\sin\!\left(0+\dfrac{\pi}{2}\right)=\sin\dfrac{\pi}{2}=1$, and $\cos0=1$. They agree.`,
        },
        {
          type: "visual",
          visual: { kind: "sinusoid-builder", props: { fn: "sin" }, caption: "Move the sliders for a, b, c and d and watch which feature of the wave changes." },
        },
      ],
    },
    {
      id: "four-numbers",
      title: "The four numbers a, b, c and d",
      blocks: [
        {
          type: "text",
          text: r`Every sinusoid can be written in one pattern. Each letter is a number that changes one feature of the plain wave. This is the general form that Mr. Gloade uses.`,
        },
        {
          type: "equation",
          name: "General sinusoid",
          latex: r`y=a\sin(bx-c)+d\qquad\text{or}\qquad y=a\cos(bx-c)+d`,
          inWords: r`y equals a times the sine of (b times x minus c), plus d. The cosine version is the same with cosine in place of sine.`,
          symbols: [
            { symbol: "y", meaning: "The output: the height of the wave at the input x." },
            { symbol: "x", meaning: r`The input, an angle in radians. Some pages write $\theta$ instead of $x$. They mean the same thing.` },
            { symbol: r`\sin`, meaning: "The sine function (a wave that starts at the midline going up)." },
            { symbol: r`\cos`, meaning: "The cosine function (a wave that starts at its maximum)." },
            { symbol: "a", meaning: r`The number multiplied in front. It sets the **amplitude**, which is $|a|$. A negative $a$ flips the wave upside down.` },
            { symbol: "b", meaning: r`The number multiplied by $x$ inside the parentheses. It sets the **period**. It is NOT the period itself.` },
            { symbol: "c", meaning: r`The number subtracted inside the parentheses. With $b$ it sets the **phase shift**, $\dfrac{c}{b}$.` },
            { symbol: "d", meaning: r`The number added at the end. It sets the **midline** $y=d$ (the vertical shift).` },
          ],
          use: r`Use it for every wave in this lesson. The angle is in radians. The same wave can be written with sine or cosine if you pick different shifts.`,
          example: r`In $y=3\sin(2x-\pi)+1$: $a=3$, $b=2$, $c=\pi$, $d=1$.`,
          formulaId: "u7.sinusoid-general",
        },
        {
          type: "table",
          headers: ["Letter", "What it changes", "Reading it", "If it is bigger"],
          rows: [
            ["$a$", "Height of the wave", "Amplitude is $|a|$", "Taller waves"],
            ["$b$", "How fast it repeats", "Period is $\\dfrac{2\\pi}{|b|}$", "Shorter period: waves squeezed together"],
            ["$c$ (with $b$)", "Left or right slide", "Shift is $\\dfrac{c}{b}$", "Slides farther right"],
            ["$d$", "Up or down slide", "Midline is $y=d$", "Whole wave higher"],
          ],
          caption: "$a$ and $d$ work vertically. $b$ and $c$ work horizontally.",
        },
      ],
      subsections: [
        {
          id: "amplitude",
          title: "a sets the amplitude",
          blocks: [
            {
              type: "text",
              text: r`The plain wave rises $1$ above its midline. Multiplying by $a$ multiplies every height by $a$, so the wave rises $|a|$ above its midline. The bars $|a|$ mean **absolute value**: the number with its sign removed, so $|-3|=3$ and $|3|=3$. We use it because amplitude is a distance and distances are not negative.`,
            },
            {
              type: "equation",
              name: "Amplitude",
              latex: r`\text{amplitude}=|a|=\frac{y_{\max}-y_{\min}}{2}`,
              inWords: r`The amplitude is the absolute value of a. It is also the maximum minus the minimum, divided by two.`,
              symbols: [
                { symbol: r`|a|`, meaning: r`The absolute value of $a$: $a$ with the sign dropped.` },
                { symbol: r`y_{\max}`, meaning: "The highest y-value of the wave. The small word max is a subscript, a label." },
                { symbol: r`y_{\min}`, meaning: "The lowest y-value of the wave." },
                { symbol: r`\dfrac{\ \cdot\ }{2}`, meaning: "Divide by $2$. Half of the full height from bottom to top is the distance from the middle to the top." },
              ],
              use: r`Read it from the equation (use $|a|$) or from a graph, table or description (use the max and min). It is never negative and never includes $d$.`,
              example: r`Maximum $9$ and minimum $-1$: $\dfrac{9-(-1)}{2}=\dfrac{10}{2}=5$. Subtracting a negative adds, so $9-(-1)=9+1=10$.`,
              formulaId: "u7.amplitude",
            },
          ],
        },
        {
          id: "midline",
          title: "d sets the midline",
          blocks: [
            {
              type: "text",
              text: r`Adding $d$ to every height lifts the whole wave by $d$. The old midline $y=0$ becomes $y=d$. The wave still rises $|a|$ above it and falls $|a|$ below it.`,
            },
            {
              type: "equation",
              name: "Midline",
              latex: r`y=d,\qquad d=\frac{y_{\max}+y_{\min}}{2}`,
              inWords: r`The midline is the horizontal line at height d. The number d is the average of the maximum and the minimum.`,
              symbols: [
                { symbol: "d", meaning: "The constant added at the end of the equation, and the height of the midline." },
                { symbol: r`y_{\max},\ y_{\min}`, meaning: "The highest and lowest y-values of the wave." },
                { symbol: r`+`, meaning: "Add the max and the min, then divide by $2$ to find the number halfway between them (the average)." },
              ],
              use: r`To find the midline from an equation (it is just $d$) or from a graph (average of the max and min). The midline is a horizontal line, so it is $y=d$, never $x=d$.`,
              example: r`Max $9$, min $-1$: $d=\dfrac{9+(-1)}{2}=\dfrac{8}{2}=4$, so the midline is $y=4$.`,
              formulaId: "u7.midline",
            },
            {
              type: "equation",
              name: "Highest and lowest points",
              latex: r`y_{\max}=d+|a|,\qquad y_{\min}=d-|a|`,
              inWords: r`The maximum is the midline height plus the amplitude. The minimum is the midline height minus the amplitude.`,
              symbols: [
                { symbol: r`y_{\max}`, meaning: "The highest y-value." },
                { symbol: r`y_{\min}`, meaning: "The lowest y-value." },
                { symbol: "d", meaning: "The midline height." },
                { symbol: r`|a|`, meaning: "The amplitude." },
              ],
              use: r`The first thing to do when graphing: it tells you how high and how low the wave goes. These two lines also give back the amplitude and midline formulas above.`,
              example: r`For $y=3\sin x-2$: $d=-2$ and $|a|=3$, so the max is $-2+3=1$ and the min is $-2-3=-5$.`,
            },
          ],
        },
        {
          id: "period",
          title: "b sets the period",
          blocks: [
            {
              type: "text",
              text: r`The plain wave finishes a cycle when its input has gone from $0$ to $2\pi$. In $\sin(bx)$ the input is $bx$, which grows $b$ times as fast as $x$. So $bx$ reaches $2\pi$ when $x$ reaches $\dfrac{2\pi}{b}$. A bigger $b$ finishes the cycle sooner, so the wave is squeezed.`,
            },
            {
              type: "equation",
              name: "Period",
              latex: r`T=\frac{2\pi}{|b|}`,
              inWords: r`The period T equals two pi divided by the absolute value of b.`,
              symbols: [
                { symbol: "T", meaning: "The period: the length of one full cycle along the x-axis." },
                { symbol: r`2\pi`, meaning: r`The length of one cycle of the plain wave, about $6.28$.` },
                { symbol: r`|b|`, meaning: "The absolute value of $b$, the number multiplied by $x$ inside the parentheses." },
              ],
              use: r`Whenever you read the period from an equation. The absolute value is there because a length cannot be negative. Works for sine and cosine. The number $b$ is NOT the period.`,
              example: r`For $y=5\sin(3x)-2$: $b=3$, so $T=\dfrac{2\pi}{3}$. The wave repeats $3$ times in a stretch of length $2\pi$, because $3\times\dfrac{2\pi}{3}=2\pi$.`,
              formulaId: "u7.period",
            },
            {
              type: "equation",
              name: "Finding b from the period",
              latex: r`b=\frac{2\pi}{T}`,
              inWords: r`b equals two pi divided by the period.`,
              symbols: [
                { symbol: "b", meaning: "The number multiplied by $x$ inside the parentheses (take it positive)." },
                { symbol: "T", meaning: "The period, read from a graph." },
                { symbol: r`2\pi`, meaning: "One cycle of the plain wave." },
              ],
              use: r`When you write an equation from a graph. Measure the period on the graph, then compute $b$. It is the period formula solved for $b$: multiply both sides of $T=\dfrac{2\pi}{b}$ by $b$, then divide both sides by $T$.`,
              example: r`A graph repeats every $\dfrac{2\pi}{3}$. Then $b=2\pi\div\dfrac{2\pi}{3}=2\pi\cdot\dfrac{3}{2\pi}=3$. Dividing by a fraction means multiplying by its flip.`,
            },
            {
              type: "callout",
              tone: "warning",
              text: r`$b$ is how many cycles fit into $2\pi$, not the length of a cycle. In $y=2\sin(4x)$ the period is $\dfrac{2\pi}{4}=\dfrac{\pi}{2}$, not $4$. If $b$ is a fraction, such as $\dfrac14$, the period is $2\pi\div\dfrac14=8\pi$: a long, stretched wave. Check: $\sin(3x)$ should repeat three times between $0$ and $2\pi$.`,
            },
          ],
        },
        {
          id: "phase-shift",
          title: "c sets the phase shift",
          blocks: [
            {
              type: "text",
              text: r`The plain sine wave starts a cycle when its input is $0$. In $\sin(bx-c)$ the input is $bx-c$, so the cycle starts when $bx-c=0$. Add $c$ to both sides to get $bx=c$, then divide both sides by $b$ to get $x=\dfrac{c}{b}$. The start has moved from $0$ to $\dfrac{c}{b}$, so the wave is slid $\dfrac{c}{b}$ to the right.`,
            },
            {
              type: "equation",
              name: "Phase shift",
              latex: r`\text{phase shift}=\frac{c}{b}\qquad\text{for } y=a\sin(bx-c)+d`,
              inWords: r`The phase shift is c divided by b. A positive answer means the graph slides right and a negative answer means it slides left.`,
              symbols: [
                { symbol: "c", meaning: r`The number subtracted from $bx$ inside the parentheses.` },
                { symbol: "b", meaning: r`The number multiplied by $x$ inside the parentheses.` },
                { symbol: r`\dfrac{c}{b}`, meaning: "How far the start of the cycle moved from $x=0$." },
              ],
              use: r`When the parentheses read $bx-c$. You must divide by $b$: shifting by $c$ itself is the usual mistake. If the parentheses read $bx+c$, the shift is $-\dfrac{c}{b}$, to the left.`,
              example: r`For $y=3\sin\!\left(2x-\dfrac{\pi}{2}\right)-2$: $c=\dfrac{\pi}{2}$ and $b=2$, so the shift is $\dfrac{\pi/2}{2}=\dfrac{\pi}{2}\cdot\dfrac12=\dfrac{\pi}{4}$ to the right.`,
              formulaId: "u7.phase-shift",
            },
            {
              type: "equation",
              name: "Factored form (shift shown directly)",
              latex: r`y=a\sin\!\big(b(x-h)\big)+d,\qquad h=\frac{c}{b}`,
              inWords: r`Pull b out of the parentheses. The number h that is subtracted from x is the phase shift.`,
              symbols: [
                { symbol: "h", meaning: "The phase shift: the distance the wave moves to the right (negative means left)." },
                { symbol: "b", meaning: "The same $b$ as before, now multiplying the whole bracket $(x-h)$." },
                { symbol: r`a,\ d`, meaning: "The same amplitude number and midline number as before." },
              ],
              use: r`To avoid mistakes with shifts. Factor $b$ out of $bx-c$: $bx-c=b\left(x-\dfrac{c}{b}\right)$, so $h=\dfrac{c}{b}$.`,
              example: r`$\sin\!\left(2x-\dfrac{\pi}{2}\right)=\sin\!\left(2\left(x-\dfrac{\pi}{4}\right)\right)$, because $2\cdot\dfrac{\pi}{4}=\dfrac{\pi}{2}$. The shift is $\dfrac{\pi}{4}$ right.`,
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "graph",
                  x: [0, 4.4],
                  y: [-6, 3],
                  curves: [
                    { kind: "fn", expr: "3*sin(2*x)-2", domain: [0, 4.4], tone: "muted", dashed: true },
                    { kind: "fn", expr: "3*sin(2*x-pi/2)-2", domain: [0, 4.4], tone: "accent" },
                  ],
                  hlines: [{ y: -2, tone: "muted", label: "midline y = -2" }],
                  points: [
                    { x: Math.PI / 4, y: -2, label: "(π/4, -2)", tone: "accent" },
                    { x: Math.PI / 2, y: 1, label: "(π/2, 1)", tone: "accent" },
                    { x: Math.PI, y: -5, label: "(π, -5)", tone: "accent" },
                  ],
                  xTicks: "pi",
                  caption: "y = 3 sin(2x − π/2) − 2 (solid) is y = 3 sin(2x) − 2 (dashed) slid right by π/4.",
                },
                caption: "The solid wave is the dashed wave slid right by π/4. Its cycle starts at x = π/4.",
              },
            },
            {
              type: "callout",
              tone: "tip",
              text: r`Read the shift as "how far until the cycle starts". For a sine form the cycle starts at the midline going up, so the first key point is at $x=\dfrac{c}{b}$. A plus inside, as in $\sin(x+\pi)$, means a shift to the LEFT by $\pi$.`,
            },
          ],
        },
        {
          id: "quarter-period",
          title: "Quarter-period spacing",
          blocks: [
            {
              type: "text",
              text: r`A cycle has five key points with four equal gaps between them. Each gap is a quarter of the period. Mr. Gloade calls this gap the "scaler".`,
            },
            {
              type: "equation",
              name: "Quarter-period spacing",
              latex: r`\Delta x=\frac{T}{4},\qquad x_k=x_0+k\,\Delta x\quad(k=0,1,2,3,4)`,
              inWords: r`The gap between key points is the period divided by four. Each key point's x-value is the starting x-value plus k gaps, for k from 0 to 4.`,
              symbols: [
                { symbol: r`\Delta x`, meaning: r`The gap between neighbouring key points. The Greek capital delta $\Delta$ means "change in", so $\Delta x$ is a change in $x$.` },
                { symbol: "T", meaning: "The period of the wave (not $b$)." },
                { symbol: r`x_0`, meaning: r`Where the cycle starts: $0$ if there is no phase shift, otherwise $\dfrac{c}{b}$. The small $0$ is a subscript, a label.` },
                { symbol: r`x_k`, meaning: "The x-value of the key point numbered $k$." },
                { symbol: "k", meaning: "A counting number from $0$ to $4$: which key point you are placing." },
              ],
              use: r`To place the five key points of one cycle on the x-axis. Use the actual period, not $b$.`,
              example: r`For $y=3\cos\!\left(\dfrac{x}{2}\right)$: $b=\dfrac12$, $T=2\pi\div\dfrac12=4\pi$, $\Delta x=\dfrac{4\pi}{4}=\pi$. The x-values are $0$, $\pi$, $2\pi$, $3\pi$, $4\pi$.`,
              formulaId: "u7.quarter-period",
            },
          ],
        },
      ],
    },
    {
      id: "flips",
      title: "Negative a and negative b",
      blocks: [
        {
          type: "text",
          text: r`So far every number was positive. Negative numbers flip the wave.`,
        },
        {
          type: "list",
          items: [
            r`**Negative a** flips the wave upside down over its **midline**. The amplitude is still $|a|$, which is positive. A sine then starts at the midline and goes DOWN first. A cosine starts at its minimum.`,
            r`**Negative b** also flips the graph, but you should rewrite it first so that $b$ is positive, using the two rules below. The period always uses $|b|$.`,
          ],
        },
        {
          type: "equation",
          name: "Sine is odd, cosine is even",
          latex: r`\sin(-u)=-\sin(u),\qquad\cos(-u)=\cos(u)`,
          inWords: r`The sine of a negative angle is the negative of the sine. The cosine of a negative angle is the same as the cosine.`,
          symbols: [
            { symbol: "u", meaning: "Any angle in radians. It stands for whatever is inside the parentheses." },
            { symbol: r`-u`, meaning: "The opposite of that angle (the same size, turned the other way)." },
            { symbol: r`-\sin(u)`, meaning: "The sine value with its sign flipped: $-\sin(u)$ is positive when $\sin(u)$ is negative." },
          ],
          use: r`To remove a negative $b$ before graphing. On the unit circle, turning by $-u$ ends at the mirror image of turning by $u$. The height flips sign and the sideways distance does not.`,
          example: r`$\sin(-3x)=-\sin(3x)$, so $2\sin(-3x)+1=-2\sin(3x)+1$. And $5\cos(-3x)=5\cos(3x)$ with no flip.`,
        },
        {
          type: "table",
          headers: ["Equation", "Rewrite with positive b", "Starts at the midline or at an end?", "First direction"],
          rows: [
            ["$y=2\\sin(3x)$", "already positive", "Midline", "Up"],
            ["$y=-2\\sin(3x)$", "already positive", "Midline", "Down"],
            ["$y=2\\sin(-3x)$", "$y=-2\\sin(3x)$", "Midline", "Down"],
            ["$y=2\\cos(3x)$", "already positive", "Maximum", "Down"],
            ["$y=-2\\cos(3x)$", "already positive", "Minimum", "Up"],
            ["$y=2\\cos(-3x)$", "$y=2\\cos(3x)$", "Maximum", "Down"],
          ],
          caption: "Cosine always starts at an end of the wave (maximum when $a>0$, minimum when $a<0$). Sine always starts on the midline.",
        },
        {
          type: "callout",
          tone: "warning",
          text: r`A negative $a$ flips the wave over the midline $y=d$, not necessarily over the x-axis. For $y=-3\sin x+4$, the midline is $y=4$, the max is $7$, the min is $1$. The amplitude is $3$, not $-3$ and not $7$.`,
        },
      ],
    },
    {
      id: "method",
      title: "Method: graph one cycle with five key points",
      blocks: [
        {
          type: "text",
          text: r`This is the routine for every graphing problem. It works for sine and cosine with any $a$, $b$, $c$, $d$.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Rewrite** so that $b$ is positive (use the odd and even rules).`,
            r`**Read** $a$, $b$, $c$ and $d$.`,
            r`**Midline and extremes.** Draw the midline $y=d$. Compute the max $d+|a|$ and min $d-|a|$.`,
            r`**Period and spacing.** $T=\dfrac{2\pi}{b}$ and $\Delta x=\dfrac{T}{4}$.`,
            r`**Start.** $x_0=\dfrac{c}{b}$ (it is $0$ when there is no $c$). Mark $x_0$, $x_0+\Delta x$, $x_0+2\Delta x$, $x_0+3\Delta x$, $x_0+4\Delta x$.`,
            r`**Heights.** If sine with $a>0$: midline, max, midline, min, midline. If cosine with $a>0$: max, midline, min, midline, max. If $a<0$ swap the max and min.`,
            r`**Draw** a smooth curve through the five points. Do not draw straight segments or points with sharp corners. Continue it for a second cycle if the problem asks.`,
            r`**Check** one point by plugging its x into the equation.`,
          ],
        },
        {
          type: "text",
          text: r`Mr. Gloade's margin rules are: label the x-axis, label the y-axis, and use four equal tick spaces per cycle.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 6.4],
              y: [-2, 4],
              curves: [{ kind: "fn", expr: "2*sin(2*x)+1", domain: [0, 6.4], tone: "accent" }],
              hlines: [{ y: 1, tone: "muted", label: "midline y = 1" }],
              points: [
                { x: 0, y: 1, label: "(0, 1)", tone: "accent" },
                { x: Math.PI / 4, y: 3, label: "(π/4, 3)", tone: "accent" },
                { x: Math.PI / 2, y: 1, label: "(π/2, 1)", tone: "accent" },
                { x: (3 * Math.PI) / 4, y: -1, label: "(3π/4, -1)", tone: "accent" },
                { x: Math.PI, y: 1, label: "(π, 1)", tone: "accent" },
              ],
              xTicks: "pi",
              caption: "y = 2 sin(2x) + 1. One cycle takes π, so the key points are π/4 apart.",
            },
            caption: "Five key points of y = 2 sin(2x) + 1: amplitude 2, period π, midline 1.",
          },
        },
        {
          type: "text",
          text: r`Check the figure with the method: $a=2$, $b=2$, $c=0$, $d=1$. Max $=1+2=3$, min $=1-2=-1$. $T=\dfrac{2\pi}{2}=\pi$ and $\Delta x=\dfrac{\pi}{4}$. A sine with $a>0$ gives the heights $1,3,1,-1,1$ at $x=0,\dfrac{\pi}{4},\dfrac{\pi}{2},\dfrac{3\pi}{4},\pi$.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Example 1: A stretched cosine",
          problem: r`For $y=3\cos\!\left(\dfrac{x}{2}\right)$, state the amplitude, period, phase shift and midline, and list the key points of one cycle.`,
          steps: [
            { text: r`Compare with $y=a\cos(bx-c)+d$. The number in front is $a$. Writing $\dfrac{x}{2}$ as $\dfrac12x$ shows $b=\dfrac12$. There is no $c$ and no $d$, so they are $0$.`, math: r`a=3,\ b=\tfrac12,\ c=0,\ d=0` },
            { text: r`The amplitude is $|a|$, the absolute value of $3$.`, math: r`|a|=3` },
            { text: r`Use $T=\dfrac{2\pi}{|b|}$. Dividing by $\dfrac12$ means multiplying by its flip, $2$. This is a long period because $b$ is small.`, math: r`T=\frac{2\pi}{1/2}=2\pi\cdot2=4\pi` },
            { text: r`With $c=0$ there is no phase shift. With $d=0$ the midline is the x-axis, $y=0$.`, math: r`\text{shift }=\frac{0}{1/2}=0,\qquad y=0` },
            { text: r`The gap between key points is a quarter of the period, so $\Delta x=\dfrac{4\pi}{4}=\pi$. A cosine with $a>0$ goes max, midline, min, midline, max, and the max is $0+3=3$.`, math: r`(0,3),\ (\pi,0),\ (2\pi,-3),\ (3\pi,0),\ (4\pi,3)` },
          ],
          answer: r`Amplitude $3$, period $4\pi$, no phase shift, midline $y=0$. Key points $(0,3),(\pi,0),(2\pi,-3),(3\pi,0),(4\pi,3)$.`,
        },
        {
          type: "example",
          title: "Example 2: A flipped, squeezed, raised sine",
          problem: r`Graph one cycle of $y=-2\sin(4\theta)+1$ and give its key points.`,
          steps: [
            { text: r`Read the numbers: $a=-2$, $b=4$, $c=0$, $d=1$. The amplitude is $|a|=2$, positive.`, math: r`a=-2,\ b=4,\ d=1` },
            { text: r`The midline is $y=1$. The max is the midline plus the amplitude and the min is the midline minus the amplitude.`, math: r`1+2=3,\qquad 1-2=-1` },
            { text: r`Find the period with $T=\dfrac{2\pi}{b}$, then a quarter of it.`, math: r`T=\frac{2\pi}{4}=\frac{\pi}{2},\qquad \Delta x=\frac{\pi/2}{4}=\frac{\pi}{8}` },
            { text: r`A normal sine goes midline, max, midline, min, midline. Because $a<0$ the max and min swap: midline, MIN, midline, MAX, midline.`, math: r`1,\ -1,\ 1,\ 3,\ 1` },
            { text: r`Attach the x-values $0$, $\dfrac{\pi}{8}$, $\dfrac{2\pi}{8}=\dfrac{\pi}{4}$, $\dfrac{3\pi}{8}$, $\dfrac{4\pi}{8}=\dfrac{\pi}{2}$.`, math: r`(0,1),\ \left(\tfrac{\pi}{8},-1\right),\ \left(\tfrac{\pi}{4},1\right),\ \left(\tfrac{3\pi}{8},3\right),\ \left(\tfrac{\pi}{2},1\right)` },
            { text: r`Check one point. At $\theta=\dfrac{\pi}{8}$, $4\theta=\dfrac{\pi}{2}$ and $\sin\dfrac{\pi}{2}=1$.`, math: r`-2\cdot1+1=-1\ \checkmark` },
          ],
          answer: r`Amplitude $2$, period $\dfrac{\pi}{2}$, midline $y=1$, starting downward. Key points $(0,1),(\frac{\pi}{8},-1),(\frac{\pi}{4},1),(\frac{3\pi}{8},3),(\frac{\pi}{2},1)$.`,
        },
        {
          type: "example",
          title: "Example 3: A cosine whose b has a pi in it",
          problem: r`Find the amplitude, period and key points of $y=4\cos\!\left(\dfrac{\pi}{2}x\right)$.`,
          steps: [
            { text: r`Here $a=4$ and $b=\dfrac{\pi}{2}$. The $\pi$ is part of the number $b$.`, math: r`a=4,\ b=\frac{\pi}{2}` },
            { text: r`The period is $2\pi$ divided by $\dfrac{\pi}{2}$. Multiply by the flip $\dfrac{2}{\pi}$. The $\pi$ cancels.`, math: r`T=2\pi\cdot\frac{2}{\pi}=4` },
            { text: r`The gap between key points is $\dfrac{4}{4}=1$, so the x-values are $0,1,2,3,4$.`, math: r`\Delta x=1` },
            { text: r`Cosine with $a>0$: max, midline, min, midline, max. The midline is $y=0$.`, math: r`(0,4),\ (1,0),\ (2,-4),\ (3,0),\ (4,4)` },
            { text: r`Check at $x=1$: $\dfrac{\pi}{2}\cdot1=\dfrac{\pi}{2}$ and $\cos\dfrac{\pi}{2}=0$.`, math: r`4\cdot0=0\ \checkmark` },
          ],
          answer: r`Amplitude $4$, period $4$, midline $y=0$. Key points $(0,4),(1,0),(2,-4),(3,0),(4,4)$. Here the period is a whole number because the $\pi$ cancelled.`,
        },
        {
          type: "example",
          title: "Example 4: A phase shift",
          problem: r`State the amplitude, period, phase shift and midline of $y=3\sin\!\left(2x-\dfrac{\pi}{2}\right)-2$, and list one cycle of key points.`,
          steps: [
            { text: r`Read $a=3$, $b=2$, $c=\dfrac{\pi}{2}$, $d=-2$.`, math: r`a=3,\ b=2,\ c=\tfrac{\pi}{2},\ d=-2` },
            { text: r`The amplitude is $|3|$. The period is $\dfrac{2\pi}{2}$.`, math: r`|a|=3,\qquad T=\frac{2\pi}{2}=\pi` },
            { text: r`The phase shift divides $c$ by $b$ (not $c$ alone). It is positive, so the wave moves right.`, math: r`\frac{c}{b}=\frac{\pi/2}{2}=\frac{\pi}{4}` },
            { text: r`The midline is $y=-2$, so the max is $-2+3=1$ and the min is $-2-3=-5$.`, math: r`y_{\max}=1,\qquad y_{\min}=-5` },
            { text: r`The cycle starts at $x_0=\dfrac{\pi}{4}$. The gap is $\Delta x=\dfrac{\pi}{4}$, so the x-values are $\dfrac{\pi}{4},\dfrac{2\pi}{4},\dfrac{3\pi}{4},\dfrac{4\pi}{4},\dfrac{5\pi}{4}$. Use the sine order.`, math: r`\left(\tfrac{\pi}{4},-2\right),\ \left(\tfrac{\pi}{2},1\right),\ \left(\tfrac{3\pi}{4},-2\right),\ (\pi,-5),\ \left(\tfrac{5\pi}{4},-2\right)` },
            { text: r`Check at $x=\pi$: $2\pi-\dfrac{\pi}{2}=\dfrac{3\pi}{2}$ and $\sin\dfrac{3\pi}{2}=-1$.`, math: r`3\cdot(-1)-2=-5\ \checkmark` },
          ],
          answer: r`Amplitude $3$, period $\pi$, phase shift $\dfrac{\pi}{4}$ to the right, midline $y=-2$.`,
        },
        {
          type: "example",
          title: "Example 5: A negative b",
          problem: r`Describe $y=2\sin(-3x)+1$ and rewrite it with a positive number multiplying $x$.`,
          steps: [
            { text: r`Sine is odd, so $\sin(-3x)=-\sin(3x)$. This removes the negative $b$.`, math: r`y=-2\sin(3x)+1` },
            { text: r`Now $a=-2$, $b=3$, $d=1$. Amplitude is $|a|$ and the period uses $|b|$.`, math: r`|a|=2,\qquad T=\frac{2\pi}{3}` },
            { text: r`The midline is $y=1$, with max $3$ and min $-1$. The gap is $\Delta x=\dfrac{2\pi/3}{4}=\dfrac{2\pi}{12}=\dfrac{\pi}{6}$.`, math: r`\Delta x=\frac{\pi}{6}` },
            { text: r`Because $a<0$, the sine goes midline, min, midline, max, midline. The x-values are $0,\dfrac{\pi}{6},\dfrac{\pi}{3},\dfrac{\pi}{2},\dfrac{2\pi}{3}$.`, math: r`(0,1),\ \left(\tfrac{\pi}{6},-1\right),\ \left(\tfrac{\pi}{3},1\right),\ \left(\tfrac{\pi}{2},3\right),\ \left(\tfrac{2\pi}{3},1\right)` },
          ],
          answer: r`$y=-2\sin(3x)+1$: amplitude $2$, period $\dfrac{2\pi}{3}$, midline $y=1$, starts at the midline going down.`,
        },
        {
          type: "try",
          prompt: r`What are the amplitude and period of $y=-5\sin(3x)+2$? Give the period exactly.`,
          hint: r`Amplitude is $|a|$. Period is $\dfrac{2\pi}{|b|}$. The $2$ does not affect either.`,
          answer: r`Amplitude $|-5|=5$. Period $\dfrac{2\pi}{3}$.`,
        },
        {
          type: "try",
          prompt: r`Find the phase shift of $y=2\sin(4x-\pi)$ and say which way the wave moves.`,
          hint: r`Phase shift is $\dfrac{c}{b}$. Here $c=\pi$ and $b=4$.`,
          answer: r`$\dfrac{\pi}{4}$ to the right, since the answer is positive.`,
        },
        {
          type: "try",
          prompt: r`List the key points of one cycle of $y=2\cos(x-\pi)$.`,
          hint: r`Here $b=1$, $c=\pi$, so the period is $2\pi$ and the cycle starts at $x=\pi$. Cosine starts at its maximum.`,
          answer: r`$T=2\pi$, $\Delta x=\dfrac{\pi}{2}$, shift $\pi$ right, midline $0$. Points: $(\pi,2),\ \left(\dfrac{3\pi}{2},0\right),\ (2\pi,-2),\ \left(\dfrac{5\pi}{2},0\right),\ (3\pi,2)$.`,
        },
      ],
    },
    {
      id: "write-equation",
      title: "Writing an equation from a graph",
      blocks: [
        {
          type: "text",
          text: r`Now reverse the work: you are given the graph (or its max and min) and you write the equation. Read four things from the graph.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Midline.** $d=\dfrac{y_{\max}+y_{\min}}{2}$.`,
            r`**Amplitude.** $|a|=\dfrac{y_{\max}-y_{\min}}{2}$.`,
            r`**Period.** Measure the distance between two maxima (or two minima), or double the distance from a maximum to the next minimum. Then $b=\dfrac{2\pi}{T}$.`,
            r`**Starting point.** Choose the function by what the wave does at $x=0$: at a maximum, use $+a\cos$; at a minimum, use $-a\cos$; crossing the midline going up, use $+a\sin$; crossing going down, use $-a\sin$. Otherwise add a phase shift.`,
          ],
        },
        {
          type: "table",
          headers: ["At $x=0$ the wave is...", "Use", "Example with $a=4$"],
          rows: [
            ["At its maximum", "$+a\\cos(bx)+d$", "$y=4\\cos(bx)+d$"],
            ["At its minimum", "$-a\\cos(bx)+d$", "$y=-4\\cos(bx)+d$"],
            ["On the midline, going up", "$+a\\sin(bx)+d$", "$y=4\\sin(bx)+d$"],
            ["On the midline, going down", "$-a\\sin(bx)+d$", "$y=-4\\sin(bx)+d$"],
          ],
          caption: "In this table $a$ stands for the positive amplitude.",
        },
        {
          type: "example",
          title: "Example 6: Write a cosine and a sine equation",
          problem: r`A sinusoid has a minimum value of $-2$ at $x=0$ and its next maximum value of $6$ at $x=\dfrac{\pi}{3}$. Write one equation with cosine and one with sine.`,
          steps: [
            { text: r`The midline is halfway between the max and the min, and the amplitude is half the difference.`, math: r`d=\frac{6+(-2)}{2}=2,\qquad |a|=\frac{6-(-2)}{2}=4` },
            { text: r`From a minimum to the next maximum is HALF a cycle. So the full period is twice $\dfrac{\pi}{3}$.`, math: r`T=2\cdot\frac{\pi}{3}=\frac{2\pi}{3}` },
            { text: r`Solve for $b$ with $b=\dfrac{2\pi}{T}$. Dividing by $\dfrac{2\pi}{3}$ means multiplying by $\dfrac{3}{2\pi}$.`, math: r`b=2\pi\cdot\frac{3}{2\pi}=3` },
            { text: r`The wave starts at a minimum, which is an upside-down cosine, so use $-4\cos$.`, math: r`y=-4\cos(3x)+2` },
            { text: r`For sine, the wave first crosses the midline going up a quarter of a period after the minimum: $\dfrac{T}{4}=\dfrac{\pi}{6}$. So the sine version is shifted $\dfrac{\pi}{6}$ right. Check: $3\cdot\dfrac{\pi}{6}=\dfrac{\pi}{2}=c$.`, math: r`y=4\sin\!\left(3\left(x-\tfrac{\pi}{6}\right)\right)+2=4\sin\!\left(3x-\tfrac{\pi}{2}\right)+2` },
            { text: r`Check both at $x=0$. They should give the minimum $-2$.`, math: r`-4\cos0+2=-2,\qquad 4\sin\!\left(-\tfrac{\pi}{2}\right)+2=-4+2=-2\ \checkmark` },
          ],
          answer: r`$y=-4\cos(3x)+2$, or equivalently $y=4\sin\!\left(3x-\dfrac{\pi}{2}\right)+2$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "graph",
              x: [0, 4.4],
              y: [-4, 8],
              curves: [{ kind: "fn", expr: "-4*cos(3*x)+2", domain: [0, 4.4], tone: "accent" }],
              hlines: [{ y: 2, tone: "muted", label: "midline y = 2" }],
              points: [
                { x: 0, y: -2, label: "(0, -2)", tone: "accent" },
                { x: Math.PI / 3, y: 6, label: "(π/3, 6)", tone: "accent" },
                { x: (2 * Math.PI) / 3, y: -2, label: "(2π/3, -2)", tone: "accent" },
              ],
              xTicks: "pi",
              caption: "Minimum -2 and maximum 6: midline 2, amplitude 4. It starts at a minimum, so y = -4cos(3x) + 2.",
            },
            caption: "The graph of Example 6.",
          },
        },
        {
          type: "callout",
          tone: "remember",
          text: r`One wave has many correct equations. A sine with the right shift and a cosine with the right shift can describe the same graph, and Mr. Gloade accepts any correct one. Choose the form with the simplest shift, and always check one point.`,
        },
        {
          type: "try",
          prompt: r`A wave has maximum $5$ and minimum $-3$, and it is at its maximum at $x=0$ with period $\pi$. Write a cosine equation.`,
          hint: r`$d=\dfrac{5+(-3)}{2}$, $|a|=\dfrac{5-(-3)}{2}$, and $b=\dfrac{2\pi}{\pi}$.`,
          answer: r`$d=1$, $a=4$, $b=2$. At a maximum use $+a\cos$: $y=4\cos(2x)+1$. Check: $4\cos0+1=5$.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and how to avoid them",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Do this instead"],
          rows: [
            ["Calling $b$ the period", "$b$ counts cycles per $2\\pi$", "Write $T=\\dfrac{2\\pi}{|b|}$ as its own line"],
            ["Amplitude negative, or including $d$", "Amplitude is a distance from the midline", "Use $|a|$, or $\\dfrac{y_{\\max}-y_{\\min}}{2}$"],
            ["Shifting by $c$ instead of $\\dfrac{c}{b}$", "The cycle starts when $bx-c=0$, which is $x=\\dfrac{c}{b}$", "Divide $c$ by $b$, or factor $b$ out"],
            ["Spacing ticks by the whole period", "Five key points have four equal gaps", "Use $\\Delta x=\\dfrac{T}{4}$"],
            ["Starting sine at its maximum or cosine on the midline", "$\\sin0=0$ and $\\cos0=1$", "Write the pattern before you plot"],
            ["Flipping over the x-axis when $a<0$", "The flip is over the midline", "Compute $d\\pm|a|$ first, then pick the order"],
            ["Forgetting the absolute value with negative $b$", "A period cannot be negative", "Use $|b|$ and rewrite with a positive $b$"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Check the direction of the shift every time. $\sin(x-\pi)$ is shifted RIGHT by $\pi$ and $\sin(x+\pi)$ is shifted LEFT by $\pi$. A minus inside means right, which is the opposite of what many people expect.`,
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
            r`**Mr. Gloade's homework** asks you to state all four features (amplitude, period, phase shift, vertical shift) and graph the function, and to write an equation from a graph.`,
            r`He asks for graphs such as $y=\sin\theta$, $2\sin\theta$, $2\sin4\theta$, $-2\sin\theta$, $\cos\theta$, $4\cos\frac{\pi}{2}\theta$ and $-\cos3\theta$. He wants the x-axis labelled, the y-axis labelled, four equal tick spaces per cycle, a solid first period and a dotted continuation.`,
            r`The **More Practice** sheet adds a negative $b$ (such as $y=2\sin(-4x)$), graphs over $0\le x\le4\pi$, writing both a sine and a cosine equation for one graph, and shifts such as $y=2\cos(x-\pi)$.`,
            r`**EOC-style questions** give an equation and ask for the period or amplitude, give a graph and ask you to choose the equation, or describe a real situation (a Ferris wheel, a tide) and ask for the model. The features you computed here are the answers.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`When choosing an equation from a graph, eliminate choices with the amplitude first, then the midline, then the period. Only then worry about the shift. Plugging in $x=0$ is a fast final check.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Example"],
    rows: [
      ["General form", r`$y=a\sin(bx-c)+d$ or $a\cos(bx-c)+d$`, r`$y=3\sin(2x-\pi)+1$: $a=3$, $b=2$, $c=\pi$, $d=1$`],
      ["Amplitude", r`$|a|=\dfrac{y_{\max}-y_{\min}}{2}$`, r`Max $9$, min $-1$: amplitude $5$`],
      ["Midline", r`$y=d$, with $d=\dfrac{y_{\max}+y_{\min}}{2}$`, r`Max $9$, min $-1$: $y=4$`],
      ["Period and $b$", r`$T=\dfrac{2\pi}{|b|}$, and $b=\dfrac{2\pi}{T}$`, r`$\sin(3x)$: $T=\dfrac{2\pi}{3}$`],
      ["Phase shift", r`$\dfrac{c}{b}$ (right if positive); factored form $b(x-h)$`, r`$\sin(2x-\frac{\pi}{2})$: $\dfrac{\pi}{4}$ right`],
      ["Key points", r`$\Delta x=\dfrac{T}{4}$, start at $x_0=\dfrac{c}{b}$`, r`$T=\pi$: gaps of $\dfrac{\pi}{4}$`],
      ["Heights of the five points", r`Sine: mid, max, mid, min, mid. Cosine: max, mid, min, mid, max. Swap max and min if $a<0$`, r`$-2\sin(4\theta)+1$: $1,-1,1,3,1$`],
      ["Negative $a$ or $b$", r`$a<0$ flips over the midline. $\sin(-u)=-\sin u$, $\cos(-u)=\cos u$`, r`$2\sin(-3x)=-2\sin(3x)$`],
      ["Equation from a graph", r`Find $d$, $|a|$, $T$ then $b=\dfrac{2\pi}{T}$, then choose sine or cosine from the start`, r`Min $-2$ at $0$, max $6$ at $\dfrac{\pi}{3}$: $y=-4\cos(3x)+2$`],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u7.sinusoid-features.read-equation",
    "u7.sinusoid-features.from-extrema",
    "u7.sinusoid-graph.read-features",
    "u7.sinusoid-graph.choose-equation",
    "u7.sinusoid-graph.plot-key-points",
    "u7.sinusoid-equation.from-graph",
    "u7.sinusoid-equation.from-description",
    "u7.sinusoid-equation.from-table",
  ],
};
