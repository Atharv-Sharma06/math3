import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u7-d3-graphing-sine-cosine",
  objectives: [
    "I can identify amplitude, period, phase shift and midline from $y=a\\sin(b\\theta-c)+d$ or its cosine form.",
    "I can compute the period as $\\frac{2\\pi}{|b|}$ and the phase shift as $\\frac{c}{b}$.",
    "I can graph one or two periods of a sine or cosine function using five quarter-period key points.",
    "I can describe how a negative $a$ flips the graph over its midline.",
    "I can write a sine or cosine equation from a graph by finding its amplitude, period, midline and shift.",
  ],
  intuition: r`Every sine or cosine graph is the same wave stretched, squeezed and slid. Four numbers do all the work: how tall the wave is ($a$), how fast it repeats ($b$), where it starts horizontally ($c$) and where its center line sits ($d$). Learn the five key points of the plain wave and you can draw any of them: find the period, cut it into four equal pieces, and mark where the wave is at the midline, a maximum or a minimum.`,
  vocabulary: [
    { term: "Sinusoid", definition: "Any function whose graph is a stretched, compressed or shifted sine or cosine wave." },
    { term: "Amplitude", definition: r`The positive distance from the midline to the maximum (or minimum): $|a|$. Never negative, and it does not include $d$.` },
    { term: "Period", definition: r`The horizontal length of one full cycle: $\dfrac{2\pi}{|b|}$.` },
    { term: "Midline (vertical shift)", definition: r`The horizontal line $y=d$ halfway between the maximum and minimum.` },
    { term: "Phase shift (horizontal shift)", definition: r`How far the wave is slid left or right: $\dfrac{c}{b}$ in $y=a\sin(bx-c)+d$. Positive means right.` },
    { term: "Key points", definition: "The five points in one cycle (start, quarter, half, three-quarter, end) where the wave is at the midline, maximum or minimum." },
    { term: "Quarter-period spacing", definition: r`The x-distance between consecutive key points: $\dfrac{\text{period}}{4}$. Mr. Gloade calls it the "scaler".` },
  ],
  formulaIds: [
    "u7.sinusoid-general",
    "u7.amplitude",
    "u7.midline",
    "u7.period",
    "u7.phase-shift",
    "u7.quarter-period",
  ],
  sections: [
    {
      id: "parent-graphs",
      title: "The parent waves",
      body: r`The graph of $y=\sin\theta$ comes straight from the unit circle: it records the height of the point as the angle grows. One cycle takes $2\pi$ and has five key points.

- **Sine** starts at the midline going up: $0,\ 1,\ 0,\ -1,\ 0$.
- **Cosine** starts at its maximum: $1,\ 0,\ -1,\ 0,\ 1$.

Cosine is just sine slid left by $\dfrac{\pi}{2}$. Try the builder and watch the unit circle turn into the wave.`,
      visual: { kind: "sinusoid-builder", props: { fn: "sin" }, caption: "Change a, b, c and d and watch which features of the wave move." },
    },
    {
      id: "abcd",
      title: "The four numbers a, b, c and d",
      body: r`Write the general form as

$$y=a\sin(b\theta-c)+d\qquad\text{or}\qquad y=a\cos(b\theta-c)+d$$

- **Amplitude** $=|a|$. A negative $a$ flips the wave upside down, but amplitude stays positive.
- **Period** $=\dfrac{2\pi}{|b|}$. A larger $b$ squeezes the wave, so it repeats faster.
- **Phase shift** $=\dfrac{c}{b}$ to the right (negative means left).
- **Midline** $y=d$.

The letter $b$ is **not** the period. It is how many cycles fit into $2\pi$.`,
      callout: { tone: "warning", text: r`In $y=2\sin(4\theta)$ the period is $\dfrac{2\pi}{4}=\dfrac{\pi}{2}$, not $4$. If $b$ is a fraction, take care: $b=\dfrac14$ gives period $2\pi\div\dfrac14=8\pi$, a long, stretched wave.` },
    },
    {
      id: "quarter-period",
      title: "Graphing with five key points",
      body: r`To graph one cycle:

1. Find the period $T=\dfrac{2\pi}{|b|}$ and the quarter-period spacing $\dfrac{T}{4}$.
2. Mark the midline $y=d$ and the maximum $d+|a|$ and minimum $d-|a|$.
3. Starting at the beginning of the cycle, mark five x-values: start, $+\tfrac T4$, $+\tfrac T2$, $+\tfrac{3T}{4}$, $+T$.
4. Place the sine pattern (midline, max, midline, min, midline) or the cosine pattern (max, midline, min, midline, max). If $a<0$ swap max and min.
5. Draw a smooth curve through the points and continue it with a dotted continuation for another period.

Example: $y=2\sin(2x)+1$ has amplitude $2$, period $\pi$, spacing $\dfrac{\pi}{4}$, midline $1$.`,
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
      },
      callout: { tone: "teacher", text: r`Mr. Gloade writes the period as $\dfrac{2\pi}{b}$ with the fraction shown, then divides by $4$ to get the "scaler", and labels $0$, scaler, $2\cdot$scaler, $3\cdot$scaler, $4\cdot$scaler on the x-axis. His rule list: label the x-axis, label the y-axis, four equal tick spaces per cycle.` },
    },
    {
      id: "phase-shift",
      title: "Shifting the wave sideways",
      body: r`When the argument is $b\theta-c$, the cycle begins where $b\theta-c=0$, that is at $\theta=\dfrac{c}{b}$. So the graph is shifted $\dfrac{c}{b}$ to the right. You MUST divide by $b$: shifting by $c$ itself is the usual mistake.

An equivalent way: factor $b$ out. $\sin\!\left(2x-\dfrac{\pi}{2}\right)=\sin\!\left(2\left(x-\dfrac{\pi}{4}\right)\right)$, which clearly shifts right by $\dfrac{\pi}{4}$. A $+$ inside, as in $\sin(x+\pi)$, means a shift LEFT.

Then slide all five key x-values by the shift.`,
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
          caption: "y = 3 sin(2x − π/2) − 2 (solid) is y = 3 sin(2x) − 2 (dashed) shifted right π/4.",
        },
      },
      callout: { tone: "tip", text: r`The shift is "how far until the cycle starts". For the sine form, the cycle starts at the midline going up, so the first key point is at $x=\dfrac{c}{b}$.` },
    },
    {
      id: "flip-and-negative-b",
      title: "Negative a and negative b",
      body: r`A negative $a$ flips the wave over its **midline** (not over the x-axis unless the midline is the x-axis). So $y=-2\sin(4\theta)$ starts at the midline but goes DOWN first.

A negative $b$ also reflects: since sine is odd, $\sin(-u)=-\sin u$, so $2\sin(-4x)=-2\sin(4x)$. The period still uses $|b|$: it is $\dfrac{2\pi}{4}$. For cosine, $\cos(-u)=\cos u$, so $5\cos(-3x)=5\cos(3x)$ with no flip.

If you see a negative $b$, rewrite the function with a positive $b$ before you graph.`,
      callout: { tone: "warning", text: r`Period is $\dfrac{2\pi}{|b|}$ with the absolute value. A period can never be negative.` },
    },
    {
      id: "write-equation",
      title: "Writing an equation from a graph",
      body: r`Reverse the process. Read the graph for four things.

1. **Midline** $d=\dfrac{\max+\min}{2}$.
2. **Amplitude** $|a|=\dfrac{\max-\min}{2}$.
3. **Period** $T$ from the distance between two maxima (or two minima), then $b=\dfrac{2\pi}{T}$.
4. **Starting point**: pick the function that fits. If the graph is at a maximum at $x=0$, use $+a\cos(bx)$. If it is at a minimum at $x=0$, use $-a\cos(bx)$. If it crosses the midline going up at $x=0$, use $+a\sin(bx)$.

Both sine and cosine can describe the same graph. For other starting points add a phase shift, or choose whichever form has the simplest shift.`,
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
      },
    },
  ],
  examples: [
    {
      id: "u7-d3-ex1",
      title: "Features and key points",
      difficulty: 1,
      problem: r`For $y=3\cos\!\left(\dfrac{x}{2}\right)$, state the amplitude, period, phase shift and midline, and list the key points of one cycle.`,
      steps: [
        { text: "Compare with $y=a\\cos(bx-c)+d$: here $a=3$, $b=\\frac12$, $c=0$, $d=0$.", math: r`a=3,\ b=\tfrac12,\ c=0,\ d=0` },
        { text: "Amplitude is $|a|$. Period is $\\frac{2\\pi}{|b|}$, so divide by a half, which means multiply by $2$.", math: r`|a|=3,\qquad T=\frac{2\pi}{1/2}=4\pi` },
        { text: "No $c$ and no $d$: no shift and the midline is the x-axis.", math: r`\text{shift }0,\quad y=0` },
        { text: "The spacing is $T/4=\\pi$. A cosine starts at its maximum: max, midline, min, midline, max.", math: r`(0,3),\ (\pi,0),\ (2\pi,-3),\ (3\pi,0),\ (4\pi,3)` },
      ],
      answer: r`Amplitude $3$, period $4\pi$, no phase shift, midline $y=0$. Key points $(0,3),(\pi,0),(2\pi,-3),(3\pi,0),(4\pi,3)$.`,
    },
    {
      id: "u7-d3-ex2",
      title: "A flipped, squeezed, raised wave",
      difficulty: 2,
      problem: r`Graph one cycle of $y=-2\sin(4\theta)+1$ and give its key points.`,
      steps: [
        { text: "Amplitude $2$, midline $1$, so the max is $3$ and the min is $-1$.", math: r`1+2=3,\qquad 1-2=-1` },
        { text: "Period $\\frac{2\\pi}{4}=\\frac{\\pi}{2}$, so the spacing is $\\frac{\\pi}{8}$.", math: r`T=\frac{\pi}{2},\qquad\frac{T}{4}=\frac{\pi}{8}` },
        { text: "A normal sine goes midline, max, midline, min, midline. Because $a<0$ it is flipped: midline, MIN, midline, MAX, midline.", math: r`1,\ -1,\ 1,\ 3,\ 1` },
        { text: "Attach the x-values $0,\\frac{\\pi}{8},\\frac{\\pi}{4},\\frac{3\\pi}{8},\\frac{\\pi}{2}$.", math: r`(0,1),\ \left(\tfrac{\pi}{8},-1\right),\ \left(\tfrac{\pi}{4},1\right),\ \left(\tfrac{3\pi}{8},3\right),\ \left(\tfrac{\pi}{2},1\right)` },
        { text: "Check one point: at $\\theta=\\frac{\\pi}{8}$, $4\\theta=\\frac{\\pi}{2}$, $\\sin=1$, so $y=-2+1=-1$.", math: r`-2\sin\frac{\pi}{2}+1=-1\ \checkmark` },
      ],
      answer: r`Amplitude $2$, period $\dfrac{\pi}{2}$, midline $y=1$, starting downward. Key points $(0,1),(\frac{\pi}{8},-1),(\frac{\pi}{4},1),(\frac{3\pi}{8},3),(\frac{\pi}{2},1)$.`,
    },
    {
      id: "u7-d3-ex3",
      title: "Include a phase shift",
      difficulty: 3,
      problem: r`State the amplitude, period, phase shift and midline of $y=3\sin\!\left(2x-\dfrac{\pi}{2}\right)-2$, and list one cycle of key points.`,
      steps: [
        { text: "Read $a=3$, $b=2$, $c=\\frac{\\pi}{2}$, $d=-2$.", math: r`a=3,\ b=2,\ c=\tfrac{\pi}{2},\ d=-2` },
        { text: "Amplitude and period.", math: r`|a|=3,\qquad T=\frac{2\pi}{2}=\pi` },
        { text: "The phase shift divides $c$ by $b$.", math: r`\frac{c}{b}=\frac{\pi/2}{2}=\frac{\pi}{4}\text{ to the right}` },
        { text: "Midline is $y=-2$, so the max is $1$ and the min is $-5$. The cycle starts at $x=\\frac{\\pi}{4}$ with spacing $\\frac{\\pi}{4}$, in sine order.", math: r`\left(\tfrac{\pi}{4},-2\right),\ \left(\tfrac{\pi}{2},1\right),\ \left(\tfrac{3\pi}{4},-2\right),\ (\pi,-5),\ \left(\tfrac{5\pi}{4},-2\right)` },
        { text: "Check: at $x=\\pi$, $2x-\\frac{\\pi}{2}=\\frac{3\\pi}{2}$ and $\\sin=-1$, giving $-3-2=-5$.", math: r`3\sin\frac{3\pi}{2}-2=-5\ \checkmark` },
      ],
      answer: r`Amplitude $3$, period $\pi$, phase shift $\dfrac{\pi}{4}$ right, midline $y=-2$.`,
    },
    {
      id: "u7-d3-ex4",
      title: "A negative b",
      difficulty: 4,
      problem: r`Describe $y=2\sin(-3x)+1$ and rewrite it with a positive coefficient of $x$.`,
      steps: [
        { text: "Sine is an odd function, so $\\sin(-u)=-\\sin u$.", math: r`\sin(-3x)=-\sin(3x)` },
        { text: "Rewrite the equation.", math: r`y=-2\sin(3x)+1` },
        { text: "Period uses the absolute value of $b$: $|-3|=3$. Amplitude is $2$ and midline is $y=1$.", math: r`T=\frac{2\pi}{|-3|}=\frac{2\pi}{3}` },
        { text: "It starts at the midline, but the negative sign sends it DOWN first.", math: r`(0,1),\ \left(\tfrac{\pi}{6},-1\right),\ \left(\tfrac{\pi}{3},1\right),\ \left(\tfrac{\pi}{2},3\right),\ \left(\tfrac{2\pi}{3},1\right)` },
      ],
      answer: r`$y=-2\sin(3x)+1$: amplitude $2$, period $\dfrac{2\pi}{3}$, midline $y=1$, starts at the midline going down.`,
    },
    {
      id: "u7-d3-ex5",
      title: "Write a sine and a cosine equation",
      difficulty: 5,
      problem: r`A sinusoid has a minimum value of $-2$ at $x=0$ and its next maximum value of $6$ at $x=\dfrac{\pi}{3}$. Write one equation using cosine and one using sine.`,
      steps: [
        { text: "Midline is halfway between the max and min; amplitude is half the difference.", math: r`d=\frac{6+(-2)}{2}=2,\qquad |a|=\frac{6-(-2)}{2}=4` },
        { text: "Min to the next max is HALF a period, so the period is twice $\\frac{\\pi}{3}$.", math: r`T=\frac{2\pi}{3}\ \Rightarrow\ b=\frac{2\pi}{T}=3` },
        { text: "The graph starts at a minimum, which is an upside-down cosine, so $a=-4$.", math: r`y=-4\cos(3x)+2` },
        { text: "For sine, the wave first crosses the midline going up a quarter period later, at $x=\\frac{T}{4}=\\frac{\\pi}{6}$. That is a phase shift of $\\frac{\\pi}{6}$.", math: r`y=4\sin\!\left(3\left(x-\tfrac{\pi}{6}\right)\right)+2=4\sin\!\left(3x-\tfrac{\pi}{2}\right)+2` },
        { text: "Verify both at $x=0$: they should give the minimum $-2$.", math: r`-4\cos0+2=-2,\qquad 4\sin\!\left(-\tfrac{\pi}{2}\right)+2=-2\ \checkmark` },
      ],
      answer: r`$y=-4\cos(3x)+2$, or equivalently $y=4\sin\!\left(3x-\dfrac{\pi}{2}\right)+2$.`,
    },
  ],
  checkpoints: [
    {
      id: "u7-d3-cp1",
      afterSection: "abcd",
      question: {
        prompt: r`What is the period of $y=5\sin(3x)-2$? Give an exact value.`,
        answer: { kind: "numeric", value: (2 * Math.PI) / 3, exact: "2pi/3", display: r`\frac{2\pi}{3}`, requireExact: true, lowestTerms: true },
        answerDisplay: r`\frac{2\pi}{3}`,
        inputHint: "Exact, e.g. 2pi/3",
        hints: [r`Use $T=\dfrac{2\pi}{|b|}$.`, r`Here $b=3$. The numbers $5$ and $-2$ do not matter for the period.`],
        solution: [
          { text: "Identify $b$, the coefficient of $x$ inside the sine.", math: r`b=3` },
          { text: "Apply the period formula.", math: r`T=\frac{2\pi}{3}` },
        ],
        distractors: [
          { value: "3", misconception: "period-frequency", feedback: r`$b$ is not the period. Divide $2\pi$ by $b$.` },
          { value: "pi/3", misconception: "period-frequency", feedback: r`Remember the numerator is $2\pi$, not $\pi$.` },
          { value: "6pi", misconception: "period-frequency", feedback: r`You multiplied by $b$. The period is $2\pi$ divided by $b$.` },
        ],
      },
    },
    { id: "u7-d3-cp2", afterSection: "abcd", question: { templateId: "u7.sinusoid-features.read-equation", difficulty: 2 } },
    { id: "u7-d3-cp3", afterSection: "quarter-period", question: { templateId: "u7.sinusoid-graph.read-features", difficulty: 2 } },
    { id: "u7-d3-cp4", afterSection: "quarter-period", question: { templateId: "u7.sinusoid-graph.plot-key-points", difficulty: 2 } },
    {
      id: "u7-d3-cp5",
      afterSection: "phase-shift",
      question: {
        prompt: r`Find the phase shift of $y=2\sin(4x-\pi)$. Give an exact value (positive means to the right).`,
        answer: { kind: "numeric", value: Math.PI / 4, exact: "pi/4", display: r`\frac{\pi}{4}`, requireExact: true, lowestTerms: true },
        answerDisplay: r`\frac{\pi}{4}\text{ to the right}`,
        inputHint: "Exact, e.g. pi/4",
        hints: [r`The shift is $\dfrac{c}{b}$.`, r`Here $c=\pi$ and $b=4$.`],
        solution: [
          { text: "Read $b$ and $c$ from $bx-c$.", math: r`b=4,\quad c=\pi` },
          { text: "Divide.", math: r`\frac{c}{b}=\frac{\pi}{4}` },
        ],
        distractors: [
          { value: "pi", misconception: "transformation-direction", feedback: "That is c. You still have to divide by b." },
          { value: "4pi", misconception: "transformation-direction", feedback: "Divide c by b, do not multiply." },
          { value: "-pi/4", misconception: "transformation-direction", feedback: "A minus inside the parentheses shifts RIGHT." },
        ],
      },
    },
    {
      id: "u7-d3-cp6",
      afterSection: "flip-and-negative-b",
      question: {
        prompt: r`Which function is identical to $y=3\sin(-2x)$?`,
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: r`$y=-3\sin(2x)$` },
            { id: "b", label: r`$y=3\sin(2x)$`, misconception: "sign-error", feedback: r`Sine is odd: $\sin(-u)=-\sin u$, so the minus sign does not disappear.` },
            { id: "c", label: r`$y=-3\cos(2x)$`, misconception: "concept-misread", feedback: "Changing sine to cosine changes where the wave starts. The negative b only reflects the sine." },
            { id: "d", label: r`$y=3\sin(2x)$ with period $-\pi$`, misconception: "period-frequency", feedback: "A period can never be negative, and the sign of b reflects the graph rather than the period." },
          ],
        },
        answerDisplay: r`y=-3\sin(2x)`,
        hints: [r`Use $\sin(-u)=-\sin(u)$.`, r`Pull the minus sign out front.`],
        solution: [
          { text: "Sine is an odd function.", math: r`\sin(-2x)=-\sin(2x)` },
          { text: "Multiply by $3$.", math: r`3\sin(-2x)=-3\sin(2x)` },
        ],
      },
    },
    { id: "u7-d3-cp7", afterSection: "write-equation", question: { templateId: "u7.sinusoid-equation.from-graph", difficulty: 2 } },
    { id: "u7-d3-cp8", afterSection: "write-equation", question: { templateId: "u7.sinusoid-graph.choose-equation", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Reading $b$ as the period, so $y=\sin(3x)$ is said to have period $3$.`,
      why: r`$b$ counts cycles per $2\pi$. The length of one cycle is $\dfrac{2\pi}{|b|}$ (a negative $b$ only reflects the graph).`,
      fix: r`Always write $T=\dfrac{2\pi}{|b|}$ as its own line. Check: $\sin(3x)$ should repeat three times in $[0,2\pi]$.`,
      id: "period-frequency",
    },
    {
      mistake: "Calling the amplitude negative, or including the vertical shift: for $y=-3\\sin x+4$ answering amplitude $-3$ or $7$.",
      why: "Amplitude is a distance from the midline, so it is positive. It does not include d, because d only moves the midline.",
      fix: r`Amplitude $=|a|$. Check with the graph: $(\max-\min)/2$.`,
      id: "amplitude-midline",
    },
    {
      mistake: r`Shifting by $c$ instead of $\dfrac{c}{b}$, or in the wrong direction.`,
      why: r`The cycle begins when $bx-c=0$, which is $x=\dfrac{c}{b}$. A minus inside means right.`,
      fix: r`Factor $b$ out: $\sin(4x-\pi)=\sin\!\big(4(x-\tfrac{\pi}{4})\big)$ shows the shift directly.`,
      id: "transformation-direction",
    },
    {
      mistake: "Spacing the x-axis tick marks by the whole period instead of a quarter period.",
      why: "There are five key points in a cycle and four equal gaps between them.",
      fix: r`Spacing $=\dfrac{T}{4}$. Label $0$, $\tfrac T4$, $\tfrac T2$, $\tfrac{3T}{4}$, $T$.`,
    },
    {
      mistake: "Starting a sine at its maximum or a cosine at the midline.",
      why: r`$\sin0=0$, so sine starts at the midline going up. $\cos0=1$, so cosine starts at the maximum.`,
      fix: "Before you plot, write the pattern: sine = mid, max, mid, min, mid; cosine = max, mid, min, mid, max.",
    },
    {
      mistake: "Flipping the graph over the x-axis when $a<0$ even though the midline is not the x-axis.",
      why: r`The negative sign reflects across the MIDLINE $y=d$. The max and min swap places around $d$.`,
      fix: r`Compute $d+|a|$ and $d-|a|$ first, then decide which comes first using the sign of $a$.`,
      id: "amplitude-midline",
    },
    {
      mistake: "Confusing a stretch with a squeeze: thinking a larger a makes the wave skinnier or a larger b makes it taller.",
      why: r`$a$ changes the height (vertical stretch). $b$ changes the width (horizontal compression).`,
      fix: r`$a$ = how tall. $b$ = how fast. A big $b$ means a short period.`,
      id: "period-frequency",
    },
  ],
  practice: {
    templateIds: [
      "u7.sinusoid-features.read-equation",
      "u7.sinusoid-features.from-extrema",
      "u7.sinusoid-graph.read-features",
      "u7.sinusoid-graph.choose-equation",
      "u7.sinusoid-graph.plot-key-points",
      "u7.sinusoid-equation.from-graph",
      "u7.sinusoid-equation.from-description",
      "u7.sinusoid-equation.from-table",
    ],
  },
  mastery: {
    templateIds: [
      "u7.sinusoid-features.read-equation",
      "u7.sinusoid-graph.read-features",
      "u7.sinusoid-graph.plot-key-points",
      "u7.sinusoid-equation.from-graph",
      "u7.sinusoid-graph.choose-equation",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`Mr. Gloade writes the general form with a "$-c$" inside the parentheses, $y=a\sin(b\theta-c)+d$, and names a as amplitude, the period as $\dfrac{2\pi}{b}$, c as the phase shift (the horizontal shift is $\dfrac{c}{b}$) and d as the vertical shift. The slide deck asks "What are the ABCs of a sine curve?" and uses $A,B,C,D$ with period $\dfrac{2\pi}{B}$ and shift $\dfrac{C}{B}$.

He graphs $y=\sin\theta$, $2\sin\theta$, $2\sin4\theta$, $-2\sin\theta$, $\cos\theta$, $4\cos\frac{\pi}{2}\theta$ and $-\cos3\theta$ by computing the amplitude and period, dividing the period by $4$ to get the "scaler", marking four ticks, and drawing a smooth curve through five key points per cycle (solid for the first period, dotted afterwards). A negative $a$ "flips" the graph. The independent variable is written $\theta$ in notes and $x$ elsewhere; both are in radians.

Homework 1 to 8 asks for all four features plus a graph, and 9 to 10 write an equation from a graph. The More Practice sheet adds negative $b$, graphs over $0\le x\le4\pi$, writing both a sine and a cosine equation for the same graph, and shifts like $y=2\cos(x-\pi)$.`,
  supplemental: [
    {
      title: "Negative b and the factored form",
      reason: "The More Practice sheet includes negative b, but the notes never explain it. The factored form also avoids the most common phase-shift error.",
      body: r`Writing $y=a\sin(b(x-h))+d$ makes the shift obvious: the graph shifts right by $h$ and the period is $\dfrac{2\pi}{|b|}$. Convert from $bx-c$ by factoring: $3\sin(2x-\pi)=3\sin\!\big(2(x-\tfrac{\pi}{2})\big)$, so $h=\dfrac{\pi}{2}$.

For a negative $b$, use the odd/even rules first: $\sin(-u)=-\sin u$ and $\cos(-u)=\cos u$. So $4\cos(-2x)+1=4\cos(2x)+1$ and $4\sin(-2x)+1=-4\sin(2x)+1$.`,
    },
  ],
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
      source: "Day 3-4 Graphing Sine and Cosine Notes key.pdf, p.1, general form legend",
      issue: r`The legend says "b = period" and "c = phase shift". In $y=a\sin(b\theta-c)+d$, $b$ is not the period, and the phase shift is $\dfrac{c}{b}$, not $c$. The later "scaler = b/4" lines also reuse $b$ for the period value, clashing with $b$ the coefficient.`,
      correction: r`$b$ controls the period: $T=\dfrac{2\pi}{|b|}$. Phase shift $=\dfrac{c}{b}$. Quarter-period spacing $=\dfrac{T}{4}$.`,
    },
    {
      source: "Sinusoidal Graphs.pptx, slides 5, 15, 18 and 20",
      issue: r`Slides 5, 15 and 20 use $y=A\sin/\cos(Bx-C)+D$ with phase shift $\dfrac{C}{B}$, but slide 18 writes $y=A\sin(Bx+C)+D$, which has phase shift $-\dfrac{C}{B}$. The period is also written $\dfrac{2\pi}{B}$ with no absolute value.`,
      correction: r`Use one form, $(Bx-C)$, consistently: phase shift $\dfrac{C}{B}$ and period $\dfrac{2\pi}{|B|}$. For a negative $B$ use $\sin(-u)=-\sin u$ to rewrite with a positive $B$.`,
    },
    {
      source: "Day 4 Graphing Sin and Cos - More Practice.doc, problem 5, and Day 3-4 Notes key",
      issue: r`Problem 5 ($y=2\sin(-4x)$) has a negative $b$, but the notes and slides never address negative $b$ or the absolute value in the period formula. The notes key also never works a non-zero phase-shift example, although the homework asks for the phase shift in every problem and More Practice 18 has a real shift ($x-\pi$).`,
      correction: r`Period $=\dfrac{2\pi}{|b|}$. A negative $b$ reflects the graph, because $\sin(-bx)=-\sin(bx)$. Phase-shift examples need $\dfrac{c}{b}$ worked out, as in Example 3 above.`,
    },
  ],
};
