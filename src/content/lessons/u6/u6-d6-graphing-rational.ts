import type { LessonContent } from "@/lib/content/types";

const T = String.raw;

export const content: LessonContent = {
  lessonId: "u6-d6-graphing-rational",
  objectives: [
    "I can find zeros (x-intercepts) from the numerator factors that do not cancel, and say whether the graph crosses or bounces.",
    "I can find vertical asymptotes from the denominator factors that remain after cancelling, and say whether the graph approaches from the same or opposite directions.",
    "I can find the y-intercept by substituting $x=0$.",
    "I can find holes from common factors and compute their y-coordinate from the simplified function.",
    "I can use the degrees of the numerator and denominator to find a horizontal asymptote or to decide that a slant asymptote exists.",
    "I can combine all of these features to sketch a rational function or match it to its graph.",
  ],
  intuition: T`A rational function is a ratio, so its graph is controlled by two things: where the top is $0$ (the graph meets the x-axis) and where the bottom is $0$ (the graph breaks). When a factor appears on both the top and the bottom it cancels, but the break does not disappear completely: it becomes a single missing point, a hole. Far from the origin, only the highest powers matter, which tells you where the graph levels off.`,
  vocabulary: [
    { term: "Zero (x-intercept)", definition: T`An x-value where the simplified numerator is $0$ and the function is defined, so the graph meets the x-axis at $(a,0)$.` },
    { term: "Vertical asymptote (VA)", definition: T`A vertical line $x=a$ that the graph approaches but never touches. It comes from a denominator factor that does NOT cancel.` },
    { term: "Hole (removable discontinuity)", definition: T`A single missing point, drawn as an open circle, coming from a factor that cancels completely.` },
    { term: "Horizontal asymptote (HA)", definition: T`A horizontal line $y=b$ the graph approaches as $x\to\pm\infty$. It is a statement about end behavior, and the graph may cross it in the middle.` },
    { term: "Slant (oblique) asymptote", definition: T`A non-horizontal line the graph approaches at the ends. It exists when the numerator's degree is exactly one more than the denominator's.` },
    { term: "Multiplicity", definition: T`The number of times a factor appears. An odd multiplicity crosses or flips sides; an even multiplicity bounces or stays on the same side.` },
    { term: "End behavior", definition: T`What $f(x)$ does as $x\to\infty$ and $x\to-\infty$: approach a number, go to $+\infty$, or go to $-\infty$.` },
  ],
  formulaIds: ["u6.hole-coordinates", "u6.vertical-asymptote", "u6.rational-y-intercept", "u6.horizontal-asymptote-rules", "u6.slant-asymptote", "u6.multiplicity-behavior"],
  sections: [
    {
      id: "feature-map",
      title: "The features template",
      body: T`Keep the function **factored**. Then read off, in order: zero(es), what happens at each zero (pass or bounce), y-intercept, vertical asymptotes, how the graph approaches each (same or opposite directions), holes, and the horizontal asymptote.

Write intercepts and holes as ordered pairs, vertical asymptotes as $x=a$, and the horizontal asymptote as $y=b$.`,
      visual: {
        kind: "rational-explorer",
        props: { numeratorRoots: [-2, 3], denominatorRoots: [-1, 2], leading: 1 },
        caption: T`Drag or edit the roots. Zeros of the numerator move the x-intercepts; zeros of the denominator move the vertical asymptotes. Put the same root on both to see a hole.`,
      },
    },
    {
      id: "zeros-intercept",
      title: "Zeros and the y-intercept",
      body: T`**Zeros.** Set each numerator factor to $0$, but only keep it if that factor does not also appear in the denominator. A cancelled factor gives a hole, not an x-intercept.

**Passing or bouncing.** A factor with odd multiplicity (like $(x-2)$ or $(x-2)^3$) crosses the axis. A factor with even multiplicity (like $(x-2)^2$) touches the axis and turns around.

**y-intercept.** Substitute $x=0$ into the function. Be careful with signs: $(0-4)$ is $-4$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Multiplicity of the factor", "Numerator factor (zero)", "Denominator factor (VA)"],
          rows: [
            ["Odd, e.g. $(x-a)$", "Graph **crosses** at $x=a$", "Graph goes to **opposite** infinities on the two sides"],
            ["Even, e.g. $(x-a)^2$", "Graph **bounces** at $x=a$", "Graph goes to the **same** infinity on both sides"],
          ],
        },
      },
      callout: { tone: "teacher", text: T`Mr. Gloade words it as "not squared = pass, squared = bounce". That is correct for a single and a squared factor. The fully accurate rule is odd versus even multiplicity (see the corrections below).` },
    },
    {
      id: "va-holes",
      title: "Vertical asymptotes versus holes",
      body: T`Cancel common factors first. A denominator factor that is gone after cancelling is a **hole**. A denominator factor that is still there is a **vertical asymptote**.

To find the hole's y-coordinate, plug its x-value into the SIMPLIFIED function. For $f(x)=\frac{(x-1)(x+2)}{(x-1)(x-3)}$ the factor $(x-1)$ cancels, giving $\frac{x+2}{x-3}$. The hole is at $x=1$, and $\frac{1+2}{1-3}=-\frac{3}{2}$, so the hole is $\left(1,-\tfrac{3}{2}\right)$. The asymptote is $x=3$.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-6, 8],
          y: [-6, 6],
          curves: [{ kind: "fn", expr: "(x+2)/(x-3)" }],
          points: [{ x: 1, y: -1.5, open: true, label: "hole (1, -3/2)" }],
          vlines: [{ x: 3, label: "x = 3" }],
          hlines: [{ y: 1, label: "y = 1" }],
          caption: T`$f(x)=\frac{(x-1)(x+2)}{(x-1)(x-3)}$ has a hole where the cancelled factor is zero and an asymptote where the surviving factor is zero.`,
        },
      },
      callout: { tone: "tip", text: T`A graphing calculator table shows an ERROR at both a vertical asymptote and a hole. Only the algebra tells you which one it is.` },
    },
    {
      id: "horizontal",
      title: "Horizontal asymptotes from degrees",
      body: T`Compare the degree of the numerator ($n$) with the degree of the denominator ($d$). For large $|x|$ only the leading terms matter.

If $n<d$, the denominator wins and $y=0$. If $n=d$, the leading terms $\frac{a x^n}{b x^n}$ give $y=\frac{a}{b}$. If $n>d$, there is no horizontal asymptote.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Degrees", "Horizontal asymptote", "Example"],
          rows: [
            ["$n<d$", "$y=0$", "$\\frac{3x+1}{x^2-4}$"],
            ["$n=d$", "$y=\\frac{a}{b}$ (leading coefficients)", "$\\frac{6x^2+1}{2x^2-5}$ gives $y=3$"],
            ["$n=d+1$", "none; **slant** asymptote", "$\\frac{x^2+1}{x-2}$"],
            ["$n\\ge d+2$", "none; no slant either", "$\\frac{x^3}{x}$"],
          ],
        },
      },
      callout: { tone: "warning", text: T`A graph CAN cross a horizontal asymptote in the middle. An HA only describes where the graph ends up as $x\to\pm\infty$. A hole does not change the HA, because cancelling lowers both degrees by the same amount.` },
    },
    {
      id: "slant",
      title: "Slant asymptotes",
      body: T`If the numerator's degree is exactly one more than the denominator's, the graph approaches a slanted line. The teacher identifies this case ("not an HA, instead slant or oblique"). The equation of the line is the quotient (without the remainder) when you divide.

If the gap is $2$ or more, there is no horizontal and no slant asymptote. The graph behaves like a curve, such as a parabola, at the ends.`,
    },
    {
      id: "assemble",
      title: "Put it together and sketch",
      body: T`1. Factor and simplify. Note any cancelled factor as a hole.
2. Plot the zeros and the y-intercept.
3. Draw the vertical asymptotes and the horizontal or slant asymptote as dashed lines.
4. Use multiplicity to choose cross or bounce at each zero and same or opposite sides at each VA.
5. Check one more point in each region if you need to.

Your sketch should show every feature from the template, and a point should never lie on a vertical asymptote.`,
    },
  ],
  examples: [
    {
      id: "e1",
      title: "Linear over a squared linear",
      difficulty: 1,
      problem: T`Find all key features of $f(x)=\dfrac{x+1}{(x-3)^2}$.`,
      diagram: {
        type: "graph",
        x: [-6, 10],
        y: [-3, 6],
        curves: [{ kind: "fn", expr: "(x+1)/(x-3)^2" }],
        points: [{ x: -1, y: 0, label: "(-1, 0)" }, { x: 0, y: 1 / 9, label: "(0, 1/9)" }],
        vlines: [{ x: 3, label: "x = 3" }],
        hlines: [{ y: 0, label: "y = 0" }],
      },
      steps: [
        { text: "Nothing cancels, so there are no holes. The zero comes from the numerator.", math: T`x+1=0\ \Rightarrow\ x=-1,\quad \text{zero at }(-1,0)` },
        { text: "The factor $(x+1)$ has multiplicity $1$ (odd), so the graph passes through the axis." },
        { text: "The y-intercept: substitute $x=0$.", math: T`f(0)=\frac{1}{(-3)^2}=\frac{1}{9}\ \Rightarrow\ \left(0,\tfrac{1}{9}\right)` },
        { text: "The denominator factor $(x-3)$ is squared (even), so $x=3$ is a vertical asymptote and the graph goes the same way on both sides. Near $x=3$ the top is $4>0$ and the bottom is positive, so both sides go to $+\\infty$.", math: T`x=3` },
        { text: "Degrees: numerator $1$, denominator $2$, so the horizontal asymptote is $y=0$.", math: T`y=0` },
      ],
      answer: T`Zero $(-1,0)$ (pass); y-intercept $\left(0,\frac{1}{9}\right)$; VA $x=3$ (same direction, up); HA $y=0$; no holes.`,
    },
    {
      id: "e2",
      title: "A bounce, two asymptotes and an HA of 1",
      difficulty: 2,
      problem: T`Find all key features of $f(x)=\dfrac{(x-2)^2}{(x+1)(x-3)}$.`,
      diagram: {
        type: "graph",
        x: [-6, 8],
        y: [-6, 8],
        curves: [{ kind: "fn", expr: "(x-2)^2/((x+1)*(x-3))" }],
        points: [{ x: 2, y: 0, label: "(2, 0)" }, { x: 0, y: -4 / 3, label: "(0, -4/3)" }],
        vlines: [{ x: -1, label: "x = -1" }, { x: 3, label: "x = 3" }],
        hlines: [{ y: 1, label: "y = 1" }],
      },
      steps: [
        { text: "No factor appears on both the top and the bottom, so there are no holes." },
        { text: "The zero is $x=2$, and $(x-2)$ is squared (even), so the graph touches the x-axis and bounces.", math: T`(2,0)` },
        { text: "The y-intercept. Careful with the signs in the denominator: $(0+1)(0-3)=-3$.", math: T`f(0)=\frac{(-2)^2}{(1)(-3)}=-\frac{4}{3}\ \Rightarrow\ \left(0,-\tfrac{4}{3}\right)` },
        { text: "The vertical asymptotes come from $(x+1)$ and $(x-3)$. Each has multiplicity $1$, so at each the graph goes to opposite infinities on the two sides.", math: T`x=-1,\quad x=3` },
        { text: "Degrees are equal ($2$ and $2$), so the HA is the ratio of the leading coefficients, $\\frac{1}{1}$.", math: T`y=1` },
      ],
      answer: T`Zero $(2,0)$ (bounce); y-intercept $\left(0,-\frac{4}{3}\right)$; VAs $x=-1$ and $x=3$ (opposite directions); HA $y=1$; no holes.`,
    },
    {
      id: "e3",
      title: "A hole, a vertical asymptote and a zero",
      difficulty: 3,
      problem: T`Find all key features of $f(x)=\dfrac{x^2-x-6}{x^2-2x-3}$.`,
      diagram: {
        type: "graph",
        x: [-6, 8],
        y: [-6, 6],
        curves: [{ kind: "fn", expr: "(x+2)/(x+1)" }],
        points: [{ x: 3, y: 1.25, open: true, label: "hole (3, 5/4)" }, { x: -2, y: 0, label: "(-2, 0)" }, { x: 0, y: 2, label: "(0, 2)" }],
        vlines: [{ x: -1, label: "x = -1" }],
        hlines: [{ y: 1, label: "y = 1" }],
      },
      steps: [
        { text: "Factor first. The common factor $(x-3)$ will cancel.", math: T`f(x)=\frac{(x-3)(x+2)}{(x-3)(x+1)}` },
        { text: "Cancel to get the simplified function, remembering that $x=3$ was removed.", math: T`g(x)=\frac{x+2}{x+1},\quad x\neq 3` },
        { text: "The hole is at $x=3$. Plug $3$ into the SIMPLIFIED function for its y-coordinate.", math: T`g(3)=\frac{5}{4}\ \Rightarrow\ \text{hole at }\left(3,\tfrac{5}{4}\right)` },
        { text: "The zero is from $(x+2)$, and the VA from the remaining $(x+1)$.", math: T`(-2,0),\qquad x=-1` },
        { text: "The y-intercept from $g(0)=\\frac{2}{1}$. The original function gives the same value: $\\frac{-6}{-3}=2$.", math: T`(0,2)` },
        { text: "Degrees are equal and the leading coefficients are both $1$. A hole does not change the HA.", math: T`y=1` },
      ],
      answer: T`Hole $\left(3,\frac{5}{4}\right)$; zero $(-2,0)$ (pass); y-intercept $(0,2)$; VA $x=-1$ (opposite directions); HA $y=1$.`,
    },
    {
      id: "e4",
      title: "A hole and a squared vertical asymptote",
      difficulty: 4,
      problem: T`Find all key features of $f(x)=\dfrac{3(x+1)(x-4)}{(x+1)(x-2)^2}$.`,
      diagram: {
        type: "graph",
        x: [-6, 10],
        y: [-8, 4],
        curves: [{ kind: "fn", expr: "3*(x-4)/(x-2)^2" }],
        points: [{ x: -1, y: -5 / 3, open: true, label: "hole (-1, -5/3)" }, { x: 4, y: 0, label: "(4, 0)" }, { x: 0, y: -3, label: "(0, -3)" }],
        vlines: [{ x: 2, label: "x = 2" }],
        hlines: [{ y: 0, label: "y = 0" }],
      },
      steps: [
        { text: "The factor $(x+1)$ appears on both the top and the bottom, so it cancels and creates a hole.", math: T`g(x)=\frac{3(x-4)}{(x-2)^2},\quad x\neq -1` },
        { text: "The hole's y-coordinate comes from the simplified function.", math: T`g(-1)=\frac{3(-5)}{(-3)^2}=-\frac{15}{9}=-\frac{5}{3}\ \Rightarrow\ \left(-1,-\tfrac{5}{3}\right)` },
        { text: "The zero is $x=4$ (multiplicity $1$, so it passes through).", math: T`(4,0)` },
        { text: "The denominator factor $(x-2)^2$ remains, so $x=2$ is a VA. It is squared, so the graph goes to the same infinity on both sides. Near $x=2$ the top is $3(-2)=-6<0$, so both sides go to $-\\infty$.", math: T`x=2` },
        { text: "The y-intercept.", math: T`g(0)=\frac{3(-4)}{4}=-3\ \Rightarrow\ (0,-3)` },
        { text: "Degrees are $2$ over $3$, so $n<d$ and the HA is the x-axis.", math: T`y=0` },
      ],
      answer: T`Hole $\left(-1,-\frac{5}{3}\right)$; zero $(4,0)$ (pass); y-intercept $(0,-3)$; VA $x=2$ (same direction, down); HA $y=0$.`,
    },
    {
      id: "e5",
      title: "A slant asymptote",
      difficulty: 5,
      problem: T`Find all key features of $f(x)=\dfrac{2x^2-3x-2}{x-1}$, including the slant asymptote.`,
      diagram: {
        type: "graph",
        x: [-8, 10],
        y: [-12, 14],
        curves: [{ kind: "fn", expr: "(2*x^2-3*x-2)/(x-1)" }, { kind: "fn", expr: "2*x-1", dashed: true, tone: "muted" }],
        points: [{ x: -0.5, y: 0, label: "(-1/2, 0)" }, { x: 2, y: 0, label: "(2, 0)" }, { x: 0, y: 2, label: "(0, 2)" }],
        vlines: [{ x: 1, label: "x = 1" }],
      },
      steps: [
        { text: "Factor the numerator to look for common factors and zeros. Nothing cancels with $(x-1)$, so there are no holes.", math: T`f(x)=\frac{(2x+1)(x-2)}{x-1}` },
        { text: "Zeros from the numerator, each of multiplicity $1$ (the graph passes through both). The y-intercept is $f(0)=\\frac{-2}{-1}=2$.", math: T`\left(-\tfrac{1}{2},0\right),\ (2,0),\ (0,2)` },
        { text: "Vertical asymptote from the denominator.", math: T`x=1` },
        { text: "The numerator has degree $2$ and the denominator degree $1$: the gap is exactly $1$, so there is NO horizontal asymptote but there is a slant asymptote. Divide with synthetic division by $x-1$ (coefficients $2,-3,-2$).", math: T`\begin{array}{r|rrr}1&2&-3&-2\\&&2&-1\\\hline&2&-1&-3\end{array}` },
        { text: "The quotient is $2x-1$ and the remainder is $-3$, so $f(x)=2x-1-\\frac{3}{x-1}$. As $|x|$ grows the remainder term shrinks to $0$.", math: T`y=2x-1` },
        { text: "Does the graph cross the slant line? It would need $-\\frac{3}{x-1}=0$, which is never true, so it does not." },
      ],
      answer: T`Zeros $\left(-\frac{1}{2},0\right)$ and $(2,0)$ (both pass); y-intercept $(0,2)$; VA $x=1$; no HA; slant asymptote $y=2x-1$; no holes.`,
    },
  ],
  checkpoints: [
    { id: "cp-zeros", afterSection: "zeros-intercept", question: { templateId: "u6.rational-intercepts.x-intercepts", difficulty: 2 } },
    { id: "cp-yint", afterSection: "zeros-intercept", question: { templateId: "u6.rational-intercepts.y-intercept", difficulty: 2 } },
    {
      id: "cp-va",
      afterSection: "va-holes",
      question: {
        prompt: T`List the x-values of all vertical asymptotes of $f(x)=\dfrac{(x+3)(x-1)}{(x-1)(x-4)}$.`,
        answer: { kind: "set", values: [4], exact: ["4"] },
        answerDisplay: T`x=4`,
        hints: [T`Cancel the common factor before deciding.`, T`$(x-1)$ cancels, so it is a hole, not an asymptote.`],
        solution: [
          { text: "Cancel $(x-1)$. That factor gives a hole at $x=1$.", math: T`\frac{(x+3)\cancel{(x-1)}}{\cancel{(x-1)}(x-4)}=\frac{x+3}{x-4}` },
          { text: "The remaining denominator factor gives the only vertical asymptote.", math: T`x=4` },
        ],
        distractors: [{ value: "1, 4", misconception: "asymptote-hole", feedback: T`$x=1$ cancels, so it is a hole. Only $x=4$ is an asymptote.` }],
        inputHint: "Example: 2, -5",
      },
    },
    { id: "cp-hole", afterSection: "va-holes", question: { templateId: "u6.holes-va.hole-coordinates", difficulty: 2 } },
    { id: "cp-ha", afterSection: "horizontal", question: { templateId: "u6.horizontal-asymptotes.value", difficulty: 3 } },
    { id: "cp-slant", afterSection: "slant", question: { templateId: "u6.slant-asymptote.equation", difficulty: 3 } },
    { id: "cp-features", afterSection: "assemble", question: { templateId: "u6.rational-graph.features", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: T`Calling every zero of the denominator a vertical asymptote, even when the factor cancels.`,
      why: T`A factor that cancels completely leaves only a single missing point, a hole. A VA needs a denominator factor that survives.`,
      fix: T`Factor and cancel first. Cancelled factors give holes, surviving denominator factors give VAs.`,
      id: "asymptote-hole",
    },
    {
      mistake: T`Counting a cancelled numerator factor as an x-intercept.`,
      why: T`At a cancelled factor's zero the function is not defined (a hole), so the graph does not touch the axis there.`,
      fix: T`Only zeros of the simplified numerator are x-intercepts.`,
      id: "asymptote-hole",
    },
    {
      mistake: T`Using the original function to find the hole's y-value, or leaving the hole's y-coordinate out.`,
      why: T`The original function is $\frac{0}{0}$ at the hole. The graph's height there comes from the simplified function.`,
      fix: T`Substitute the hole's x-value into the cancelled version and write the hole as an ordered pair.`,
      id: "asymptote-hole",
    },
    {
      mistake: T`Believing a graph can never cross its horizontal asymptote.`,
      why: T`A horizontal asymptote only describes end behavior. In the middle, the graph can cross it, as in $\frac{x}{x^2+1}$ with $y=0$.`,
      fix: T`Think of the HA as where the graph ends up as $x\to\pm\infty$, not a wall.`,
      id: "end-behavior",
    },
    {
      mistake: T`Writing a slant asymptote whenever the numerator's degree is bigger than the denominator's.`,
      why: T`A slant asymptote exists only when the gap is exactly $1$. With a gap of $2$ or more the ends curve like a polynomial and there is no line to approach.`,
      fix: T`Compare degrees. $n=d+1$: slant. $n\ge d+2$: neither HA nor slant.`,
      id: "end-behavior",
    },
    {
      mistake: T`Reading approach direction wrongly for higher odd multiplicities, such as treating a cubed denominator factor like a squared one.`,
      why: T`The rule depends on odd versus even, not on "squared or not". $(x-1)^3$ is odd, so the graph goes to opposite infinities, just as for $(x-1)^1$.`,
      fix: T`Ask "is the exponent odd or even?"`,
      id: "multiplicity-behavior",
    },
    {
      mistake: T`Losing a negative when substituting $0$ for the y-intercept, such as $(0-4)$ becoming $4$.`,
      why: T`$0-4=-4$, and two or three such factors can change the sign of the answer.`,
      fix: T`Write each factor's value on its own, then multiply.`,
      id: "sign-error",
    },
  ],
  practice: {
    templateIds: [
      "u6.rational-domain.excluded",
      "u6.holes-va.vertical-asymptotes",
      "u6.holes-va.hole-coordinates",
      "u6.holes-va.classify",
      "u6.holes-va.from-graph",
      "u6.horizontal-asymptotes.compare-degrees",
      "u6.horizontal-asymptotes.value",
      "u6.horizontal-asymptotes.match",
      "u6.slant-asymptote.equation",
      "u6.slant-asymptote.which-have",
      "u6.rational-intercepts.x-intercepts",
      "u6.rational-intercepts.y-intercept",
      "u6.rational-intercepts.plot",
      "u6.rational-graph.match-equation",
      "u6.rational-graph.features",
      "u6.rational-graph.plot-key-points",
      "u6.rational-graph.plot-curve",
    ],
  },
  mastery: {
    templateIds: [
      "u6.holes-va.vertical-asymptotes",
      "u6.holes-va.hole-coordinates",
      "u6.horizontal-asymptotes.value",
      "u6.rational-intercepts.x-intercepts",
      "u6.rational-intercepts.y-intercept",
      "u6.rational-graph.features",
      "u6.rational-graph.match-equation",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: T`This is a two-part investigation (Day 6 on the calculator, Day 7 on horizontal asymptotes and sketching). Mr. Gloade stresses keeping the function **factored**. His features template is: zero(es), what happens (pass or bounce), y-intercept, vertical asymptotes, approaches (same or opposite), hole(s), horizontal asymptote. Intercepts and holes are written as ordered pairs, vertical asymptotes as $x=a$ and horizontal asymptotes as $y=b$. The hole's y-value is found by plugging the x into the function after cancelling. He finds the HA by writing the ratio of leading terms, and he uses the calculator table: ERROR appears at both a vertical asymptote and a hole. For degree $n>d$ he only identifies "slant/oblique"; he does not ask for the equation. Homework 3 has six features tables and four description-to-graph matching problems.`,
  supplemental: [
    {
      title: "Finding the equation of a slant asymptote",
      body: T`Divide the numerator by the denominator. The quotient is the line.

For $f(x)=\frac{x^2+x-1}{x+2}$ use synthetic division with $k=-2$ on $1,1,-1$. The bottom row is $1,-1,1$, so $f(x)=x-1+\frac{1}{x+2}$ and the slant asymptote is $y=x-1$. The graph crosses the line where the remainder term equals $0$. Here $\frac{1}{x+2}\neq 0$, so it never does.`,
      reason: "The teacher's materials only say a slant (oblique) asymptote exists; the equation is a requested topic missing from class (a coverage gap), and long or synthetic division from Unit 2 makes it easy.",
    },
    {
      title: "Degree gap of two or more",
      body: T`When the numerator's degree is at least $2$ more than the denominator's, the function has neither a horizontal nor a slant asymptote. Divide to see the end behavior: $\frac{x^3+1}{x}=x^2+\frac{1}{x}$, so for large $|x|$ the graph looks like the parabola $y=x^2$ and goes up at both ends.

So $\frac{2x^3+3}{x-1}$ has no slant asymptote. It behaves like $2x^2$.`,
      reason: "The teacher's note and one review key answer call every case with a bigger numerator degree 'slant/oblique', which is only right when the gap is exactly 1 (see corrections).",
    },
    {
      title: "Partial cancellation: hole or asymptote?",
      body: T`Compare the multiplicities of the common factor. After cancelling, look at what is left.

- $\frac{(x-1)^2}{(x-1)^3}=\frac{1}{x-1}$. The factor is left in the denominator, so $x=1$ is a **vertical asymptote**, and there is no hole.
- $\frac{(x-1)^3}{(x-1)^2}=x-1$. The factor is left in the numerator, so there is a **hole** at $(1,0)$ on the line.
- $\frac{(x-1)^2}{(x-1)^2}$ cancels completely to $1$, so there is only a hole at $(1,1)$.`,
      reason: "A coverage gap: the teacher's hole examples cancel a factor completely. Exams can use repeated factors where only some copies cancel.",
    },
    {
      title: "Sign analysis between asymptotes",
      body: T`To know whether the graph is above or below the axis between the key x-values, test one number in each interval. For $f(x)=\frac{x+2}{(x-1)(x-4)}$ the key values are $-2,\,1,\,4$.

$f(-3)=\frac{-1}{(-4)(-7)}<0$, $f(0)=\frac{2}{4}>0$, $f(2)=\frac{4}{(1)(-2)}<0$, $f(5)=\frac{7}{(4)(1)}>0$. The signs alternate $-,+,-,+$ because every key factor has odd multiplicity. An even-multiplicity factor does not change the sign.`,
      reason: "A coverage gap: sign analysis helps sketch curves between asymptotes and is not taught in class.",
    },
    {
      title: "Writing an equation from features",
      body: T`Build the factors from the features: a zero at $a$ gives $(x-a)$ on the top, a VA at $b$ gives $(x-b)$ on the bottom, a hole at $c$ gives the same factor $(x-c)$ on both, and a constant $A$ at the front is set by one extra point.

Example: zero at $2$, VAs at $-1$ and $3$, passing through $(0,1)$. Start with $f(x)=\frac{A(x-2)}{(x+1)(x-3)}$. Then $f(0)=\frac{-2A}{-3}=\frac{2A}{3}=1$, so $A=\frac{3}{2}$ and $f(x)=\frac{3(x-2)}{2(x+1)(x-3)}$.`,
      reason: "A coverage gap: students asked to write a rational function from its graph or features, which the class materials only do in the reverse direction.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Vocabulary glossary, “Asymptote”",
      issue: "The glossary defines an asymptote as a line the graph \"approaches but never reaches\". That is false for horizontal and slant asymptotes.",
      correction: "An asymptote describes what the graph does as $x$ or $y$ grows without bound. A graph never touches a vertical asymptote, but it can cross a horizontal one: $f(x)=\\dfrac{x}{x^2+1}$ crosses $y=0$ at $x=0$.",
    },
    {
      source: "Your study guide — Unit 6, Day 6 table, Horizontal asymptote row",
      issue: "The table says \"Top bigger: none (slant)\", which suggests a slant asymptote whenever the numerator has the higher degree.",
      correction: "$\\deg(\\text{top})<\\deg(\\text{bottom})$: $y=0$. Equal: ratio of leading coefficients. Exactly one more: slant asymptote. Two or more more: neither; the ends behave like a polynomial. If the top divides evenly, as in $\\dfrac{x^2-1}{x-1}=x+1$, the graph is a line with a hole.",
    },
    {
      source: "Your study guide — Unit 6, Day 6 table, x-intercept row",
      issue: "The table says \"x-intercept: numerator = 0\" without mentioning cancelling.",
      correction: "Simplify first. In $\\dfrac{x^2-1}{x-1}$, $x=1$ makes the numerator $0$ but is a hole at $(1,2)$; only $x=-1$ is an x-intercept.",
    },
    {
      source: "Your study guide — Vocabulary glossary “Hole”; Rule flashcard “Hole in a rational graph”",
      issue: "The glossary and flashcard say a hole comes from \"a factor that canceled\", without saying it must cancel completely.",
      correction: "Compare multiplicities: $(x-a)$ gives a hole only if it appears in the numerator at least as many times as in the denominator. $\\dfrac{x-1}{(x-1)^2}=\\dfrac{1}{x-1}$ has a vertical asymptote at $x=1$.",
    },
    {
      source: "Your study guide — Unit 6, Day 6 table, y-intercept row",
      issue: "The table says \"y-intercept: plug in $x=0$\".",
      correction: "Plug in $x=0$ only if $0$ is in the domain. A vertical asymptote at $x=0$ (like $\\dfrac1x$) means no y-intercept; a hole at $x=0$ uses the simplified function for its coordinates.",
    },
    {
      source: "Day 7 Graphing Rational Functions Investigation Part 2 Notes key.pdf, page 1 (horizontal asymptote box and problem 2)",
      issue: T`The box says degree $n>d$ gives "not HA, instead slant/oblique asymptote", and problem 2 (degree $4$ over degree $2$) is answered "None! Oblique!". A slant asymptote exists only when $n=d+1$.`,
      correction: T`$n=d+1$ gives a slant asymptote (divide to find it). $n\ge d+2$ has no horizontal and no slant asymptote; the end behavior follows a polynomial (for example a parabola), not a line.`,
    },
    {
      source: "Day 7 Graphing Rational Functions Investigation Part 2 Notes key.pdf, page 1 (margin example beside the $n>d$ row)",
      issue: T`The margin example for "slant/oblique" is $\frac{x^3}{x}$, a degree gap of $2$, which has no slant asymptote.`,
      correction: T`A matching example for a slant asymptote is $\frac{x^2}{x}$ (a gap of exactly $1$).`,
    },
    {
      source: "Day 6 Graphing Rational Functions Investigation Part 1 Notes key.pdf page 1 and Day 7 Investigation Part 2 Notes key.pdf page 1 (review box)",
      issue: T`The rules say a squared binomial gives a bounce or same-direction approach and an unsquared one passes or goes opposite ways, and that "zeros are in the numerator". The accurate rule depends on multiplicity, not on "squared". A cubed factor, for example, still passes. Also a numerator factor that cancels with the denominator is a hole, not a zero.`,
      correction: T`Use "even multiplicity" (bounce, same direction) and "odd multiplicity" (pass, opposite directions). Cancelled factors give holes, not intercepts or asymptotes.`,
    },
  ],
};
