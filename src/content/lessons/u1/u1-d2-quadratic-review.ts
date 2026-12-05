import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d2-quadratic-review",
  objectives: [
    "I can convert a quadratic among standard, intercept (factored) and vertex form.",
    "I can list the vertex, axis of symmetry, intercepts, opening direction, max/min, domain and range of a parabola.",
    "I can write a quadratic from its intercepts or vertex plus one more point by solving for a.",
    "I can solve quadratic equations by factoring, taking square roots, completing the square and the quadratic formula.",
    "I can use a quadratic model to find the landing point and maximum height of a projectile.",
  ],
  intuition: r`A parabola is symmetric: every point on one side has a mirror twin on the other. The vertex sits on the axis of symmetry, exactly halfway between the two $x$-intercepts when they exist. Each form of the equation shows a different feature for free: vertex form shows the vertex, intercept form shows the $x$-intercepts, and standard form shows the $y$-intercept.`,
  vocabulary: [
    { term: "Vertex", definition: r`The turning point of the parabola. It is the minimum if the parabola opens up and the maximum if it opens down.` },
    { term: "Axis of symmetry", definition: r`The vertical line $x = h$ through the vertex that splits the parabola into mirror halves.` },
    { term: "Vertex form", definition: r`$y = a(x - h)^2 + k$ with vertex $(h, k)$.` },
    { term: "Intercept (factored) form", definition: r`$y = a(x - p)(x - q)$ with $x$-intercepts $(p, 0)$ and $(q, 0)$.` },
    { term: "Standard form", definition: r`$y = ax^2 + bx + c$; the $y$-intercept is $(0, c)$ and the vertex has $x = -\frac{b}{2a}$.` },
    { term: "Zero / root / solution", definition: r`An $x$-value where the function equals zero; the $x$-coordinate of an $x$-intercept.` },
  ],
  formulaIds: ["u1.vertex-form", "u1.intercept-form", "u1.standard-quadratic", "u1.completing-square", "u1.quadratic-formula", "u1.discriminant"],
  sections: [
    {
      id: "three-forms",
      title: "Three forms, three pieces of information",
      body: r`Vertex form $y = a(x - h)^2 + k$ shows the vertex $(h, k)$. Intercept form $y = a(x - p)(x - q)$ shows the zeros $p$ and $q$. Standard form $y = ax^2 + bx + c$ shows the $y$-intercept $c$.

In all three, $a$ is the same number. If $a > 0$ the parabola opens up (minimum); if $a < 0$ it opens down (maximum).`,
      visual: { kind: "graphing-calculator", props: { initial: ["-(x-2)^2+5"] }, caption: r`Vertex form $y = -(x-2)^2 + 5$: vertex $(2, 5)$, opens down.` },
      callout: { tone: "warning", text: r`Watch the sign: $y = a(x + 3)^2 + 1$ has vertex $x = -3$, not $3$. Rewrite $x + 3$ as $x - (-3)$.` },
    },
    {
      id: "features",
      title: "Reading the features",
      body: r`The axis of symmetry is $x = h$. The $x$-coordinate of the vertex is also the **midpoint** of the two $x$-intercepts, $\frac{p + q}{2}$, and in standard form it is $-\frac{b}{2a}$.

For domain and range: every parabola has domain $(-\infty, \infty)$. If it opens up, the range is $[k, \infty)$; if it opens down, the range is $(-\infty, k]$.

To graph, plot the vertex, then plot a point and its **mirror point** across the axis.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-3, 7],
          y: [-12, 10],
          curves: [{ kind: "fn", expr: "-2*(x-3)^2+8", tone: "accent" }],
          vlines: [{ x: 3, tone: "muted", label: "x = 3" }],
          points: [
            { x: 3, y: 8, label: "vertex (3, 8)", tone: "success" },
            { x: 1, y: 0, label: "(1, 0)" },
            { x: 5, y: 0, label: "(5, 0)" },
            { x: 0, y: -10, label: "(0, -10)" },
          ],
          caption: "The points (1, 0) and (5, 0) are mirror images across x = 3.",
        },
      },
    },
    {
      id: "convert",
      title: "Converting between forms",
      body: r`**Intercept to standard:** distribute (FOIL), then multiply by $a$. **Standard to intercept:** factor, taking out a GCF first. **Vertex to standard:** expand the square.

**Standard to vertex:** complete the square. Write $y - c = a(x^2 + bx)$, add $a\left(\frac{b}{2}\right)^2$ to **both** sides (remember the $a$!), then factor the perfect square.`,
    },
    {
      id: "write-equations",
      title: "Writing a quadratic from information",
      body: r`With two $x$-intercepts and one other point, use intercept form $y = a(x - p)(x - q)$. With a vertex and one other point, use vertex form $y = a(x - h)^2 + k$.

In both cases substitute the extra point to solve for $a$, then give the answer in the form that was asked for.`,
    },
    {
      id: "solving",
      title: "Four ways to solve ax² + bx + c = 0",
      body: r`- **Factoring:** take out the GCF first, factor, set each factor to 0.
- **Square roots:** isolate the squared part, then take $\pm\sqrt{\;}$ of both sides.
- **Completing the square:** make a perfect square on one side.
- **Quadratic formula:** $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, always with the equation in the form $ax^2 + bx + c = 0$.

Simplify radicals fully and reduce the fraction at the end.`,
      callout: { tone: "tip", text: r`Look for a GCF before anything else. $7v^2 + 35v - 42 = 0$ becomes $v^2 + 5v - 6 = 0$ after dividing by 7, and that factors quickly.` },
    },
    {
      id: "projectile",
      title: "Projectile models",
      body: r`When a model gives height as a quadratic of time or distance, the **zeros** tell when it lands, and the **vertex** gives the maximum height and when it happens. Landing is where $h = 0$ (the positive zero); the maximum is at the midpoint of the zeros.`,
    },
  ],
  examples: [
    {
      id: "ex-features",
      title: "All features from vertex form",
      difficulty: 1,
      problem: r`List the features of $f(x) = -2(x - 3)^2 + 8$.`,
      diagram: { type: "graph", x: [-3, 7], y: [-12, 10], curves: [{ kind: "fn", expr: "-2*(x-3)^2+8", tone: "accent" }] },
      steps: [
        { text: "Read the vertex and axis straight from the form.", math: r`\text{vertex } (3, 8),\quad x = 3` },
        { text: r`$a = -2 < 0$, so it opens down and 8 is a maximum.` },
        { text: r`$y$-intercept: plug in $x = 0$.`, math: r`f(0) = -2(9) + 8 = -10 \;\Rightarrow\; (0, -10)` },
        { text: r`$x$-intercepts: set $f(x) = 0$ and take square roots.`, math: r`(x - 3)^2 = 4 \;\Rightarrow\; x = 3 \pm 2 \;\Rightarrow\; x = 1, 5` },
        { text: "Domain and range in interval notation.", math: r`\text{domain } (-\infty, \infty),\quad \text{range } (-\infty, 8]` },
      ],
      answer: r`Vertex $(3, 8)$, axis $x = 3$, opens down (max 8), $y$-intercept $(0, -10)$, $x$-intercepts $(1, 0)$ and $(5, 0)$, range $(-\infty, 8]$.`,
    },
    {
      id: "ex-gcf-factor",
      title: "Factor out the GCF, then solve",
      difficulty: 2,
      problem: r`Solve $3x^2 - 12x - 36 = 0$.`,
      steps: [
        { text: "Divide every term by the GCF, 3, to make the numbers smaller.", math: r`x^2 - 4x - 12 = 0` },
        { text: r`Find two numbers that multiply to $-12$ and add to $-4$: they are $-6$ and $2$.`, math: r`(x - 6)(x + 2) = 0` },
        { text: "Set each factor equal to zero.", math: r`x - 6 = 0 \;\text{ or }\; x + 2 = 0` },
        { text: "Check one value in the original equation.", math: r`3(36) - 72 - 36 = 0 \checkmark` },
      ],
      answer: r`$x = 6$ or $x = -2$`,
    },
    {
      id: "ex-complete-square",
      title: "Standard form to vertex form",
      difficulty: 3,
      problem: r`Write $y = 2x^2 - 12x + 7$ in vertex form and name the vertex.`,
      steps: [
        { text: "Move the constant and factor the leading coefficient out of the x-terms.", math: r`y - 7 = 2(x^2 - 6x)` },
        { text: r`Half of $-6$ is $-3$, and $(-3)^2 = 9$. Because of the 2 outside, we really add $2 \cdot 9 = 18$ to **both** sides.`, math: r`y - 7 + 18 = 2(x^2 - 6x + 9)` },
        { text: "Factor the perfect square and move the constant back.", math: r`y + 11 = 2(x - 3)^2 \;\Rightarrow\; y = 2(x - 3)^2 - 11` },
        { text: r`Check with $-\frac{b}{2a} = \frac{12}{4} = 3$ and $f(3) = 18 - 36 + 7 = -11$.`, math: r`\text{vertex } (3, -11) \checkmark` },
      ],
      answer: r`$y = 2(x - 3)^2 - 11$, vertex $(3, -11)$.`,
    },
    {
      id: "ex-write-from-points",
      title: "Write an equation from a graph",
      difficulty: 3,
      problem: r`A parabola has $x$-intercepts $(-3, 0)$ and $(1, 0)$ and $y$-intercept $(0, -2)$. Write its equation in standard form.`,
      diagram: { type: "graph", x: [-5, 3], y: [-4, 3], curves: [{ kind: "fn", expr: "(2/3)*(x+3)*(x-1)", tone: "accent" }], points: [{ x: -3, y: 0 }, { x: 1, y: 0 }, { x: 0, y: -2 }] },
      steps: [
        { text: "Use intercept form with the two zeros.", math: r`y = a(x + 3)(x - 1)` },
        { text: r`Substitute $(0, -2)$ to find $a$.`, math: r`-2 = a(3)(-1) \;\Rightarrow\; a = \frac{2}{3}` },
        { text: "Distribute inside, then multiply by a.", math: r`y = \frac{2}{3}(x^2 + 2x - 3)` },
        { text: "Write the answer in standard form.", math: r`y = \frac{2}{3}x^2 + \frac{4}{3}x - 2` },
      ],
      answer: r`$y = \tfrac{2}{3}x^2 + \tfrac{4}{3}x - 2$ (the parabola opens up, so $a$ is positive).`,
    },
    {
      id: "ex-projectile",
      title: "Projectile landing and maximum",
      difficulty: 4,
      problem: r`A rocket's height in meters at horizontal distance $d$ meters is $h(d) = -4d^2 + 120d$. Find where it lands and its maximum height.`,
      steps: [
        { text: "It lands where the height returns to 0. Factor out the GCF.", math: r`-4d(d - 30) = 0 \;\Rightarrow\; d = 0 \text{ or } d = 30` },
        { text: "d = 0 is the launch point, so it lands 30 m away." },
        { text: "The vertex is halfway between the zeros.", math: r`d = \frac{0 + 30}{2} = 15` },
        { text: "Evaluate the height there.", math: r`h(15) = -4(225) + 120(15) = -900 + 1800 = 900` },
      ],
      answer: r`It lands 30 m away and reaches a maximum height of 900 m at $d = 15$ m.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-vertex",
      afterSection: "three-forms",
      question: {
        prompt: r`What is the vertex of $y = 3(x + 4)^2 - 7$?`,
        answer: { kind: "point", x: -4, y: -7, display: "(-4, -7)" },
        answerDisplay: "(-4, -7)",
        hints: [r`Rewrite $x + 4$ as $x - (-4)$.`, r`The number added at the end moves the vertex up or down, with the same sign.`],
        solution: [
          { text: "Match to the form a(x - h)^2 + k.", math: r`y = 3(x - (-4))^2 + (-7)` },
          { text: "Read h and k.", math: r`(h, k) = (-4, -7)` },
        ],
        distractors: [
          { value: "(4, -7)", misconception: "transformation-direction", feedback: "The sign inside the parentheses is opposite: x + 4 means h = -4." },
          { value: "(-4, 7)", misconception: "sign-error", feedback: "The constant outside keeps its sign: k = -7." },
        ],
        inputHint: "Enter a point like (2, 5)",
      },
    },
    { id: "cp-vertex-gen", afterSection: "features", question: { templateId: "u1.quadratic-features.vertex", difficulty: 2 } },
    { id: "cp-factoring", afterSection: "solving", question: { templateId: "u1.quadratic-solve.factoring", difficulty: 3 } },
    { id: "cp-qf", afterSection: "solving", question: { templateId: "u1.quadratic-solve.quadratic-formula", difficulty: 3 } },
  ],
  misconceptions: [
    { mistake: r`Reading the vertex of $y = a(x + 3)^2 + 1$ as $(3, 1)$.`, why: r`The form is $(x - h)$. With $x + 3$, $h = -3$.`, fix: r`Rewrite $x + 3$ as $x - (-3)$ before reading $h$.`, id: "transformation-direction" },
    { mistake: r`Completing the square on $2x^2 - 12x$ by adding 9 to the right side only.`, why: r`The 9 sits inside parentheses multiplied by 2, so you really added 18.`, fix: r`Add (and later subtract) $a\left(\frac{b}{2}\right)^2$, not just $\left(\frac{b}{2}\right)^2$.`, id: "completing-square" },
    { mistake: r`Dropping the $\pm$: solving $x^2 = 25$ as $x = 5$.`, why: "Both 5 and -5 square to 25.", fix: r`Write $x = \pm\sqrt{25}$ and give both solutions.`, id: "missed-solution" },
    { mistake: r`Calling the $y$-intercept $(0, c)$ the vertex.`, why: "The vertex is on the axis of symmetry; the y-intercept is usually just another point on the curve.", fix: r`Find $h = -\frac{b}{2a}$, then $k = f(h)$.` },
    { mistake: r`Applying the quadratic formula (or factoring) to an equation that still has a common factor or is not set to zero.`, why: r`$a$, $b$ and $c$ must come from $ax^2 + bx + c = 0$, and a GCF makes the numbers needlessly big.`, fix: "Move everything to one side, then take out the GCF first.", id: "factoring-error" },
    { mistake: r`Writing the range of a downward parabola as $[k, \infty)$.`, why: "An upward range goes from the minimum up. A downward one goes from the maximum down.", fix: r`Down: $(-\infty, k]$. Up: $[k, \infty)$.` },
  ],
  practice: {
    templateIds: [
      "u1.quadratic-solve.inequality",
      "u1.quadratic-solve.factoring",
      "u1.quadratic-solve.square-roots",
      "u1.quadratic-solve.quadratic-formula",
      "u1.quadratic-solve.projectile",
      "u1.quadratic-features.vertex",
      "u1.quadratic-features.features",
      "u1.quadratic-features.write-vertex-form",
      "f.distribute-combine.distribute",
    ],
  },
  mastery: { templateIds: ["u1.quadratic-solve.factoring", "u1.quadratic-solve.quadratic-formula", "u1.quadratic-features.vertex", "u1.quadratic-features.features", "u1.quadratic-features.write-vertex-form"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade uses three named forms: standard $ax^2 + bx + c$, intercept $a(x - p)(x - q)$ and vertex $a(x - h)^2 + k$. Converting standard to vertex form is done by completing the square on $y - c = a(x^2 + bx)$ and adding the balancing term $a(b/2)^2$ to the left side too. Intercept to standard is FOIL then multiply by $a$; standard to intercept is factoring (he lists factor pairs). The vertex $x$ is the midpoint of the intercepts, and he graphs with "mirror points". Domain and range go in interval notation. The quadratic formula is boxed in the notes and answers must be simplified, like $\frac{-4 \pm \sqrt{6}}{2}$. When a problem asks for a specific form, leave the answer in only that form. Honors does all of Part 2 (#10-13), including fractional vertices such as $\left(\tfrac{7}{4}, -\tfrac{289}{8}\right)$.`,
  supplemental: [
    {
      title: "Quadratic inequalities with a sign chart",
      body: "To solve $x^2-x-6>0$, first solve the equation $x^2-x-6=0$: $(x-3)(x+2)=0$, so $x=-2$ and $x=3$. These zeros split the number line into three intervals. Test one point in each: $x=-3$ gives $6>0$ (true), $x=0$ gives $-6>0$ (false), $x=4$ gives $6>0$ (true).\n\nThe solution is $x<-2$ or $x>3$, which is $(-\\infty,-2)\\cup(3,\\infty)$. Use brackets for $\\ge$ or $\\le$.\n\nMove every term to one side first so the other side is $0$. A parabola that opens up is positive outside its zeros and negative between them. A perfect square such as $(x-2)^2$ touches zero but never goes negative: $(x-2)^2\\ge0$ is all reals, $(x-2)^2>0$ is all reals except $2$, and $(x-2)^2<0$ has no solution.",
      reason: "In your study guide; not in Mr. Gloade's notes",
    },
    {
      title: "The discriminant",
      body: r`In $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$, the part under the root, $D = b^2 - 4ac$, tells you how many real solutions there are **before** you solve.

- $D > 0$: two different real solutions (two $x$-intercepts).
- $D = 0$: one repeated real solution (the vertex touches the $x$-axis).
- $D < 0$: no real solutions (the parabola never reaches the $x$-axis).

Example: $2x^2 + 8x + 5 = 0$ has $D = 64 - 40 = 24 > 0$, so two real solutions: $x = \frac{-4 \pm \sqrt{6}}{2}$.`,
      reason: "The discriminant is part of the NC Math 3 quadratic standards and is a quick check on the quadratic formula, but it is not a named topic in Mr. Gloade's Unit 1 notes.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Skills toolkit, discriminant bullet",
      issue: "The guide says discriminant zero means \"1 real solution\" and negative means \"2 complex solutions\".",
      correction: "Zero: one repeated real solution. Negative: two non-real complex conjugate solutions.",
    },
    {
      source: "u1testkey.pdf, p.1 (#2c)",
      issue: r`For the graph with $x$-intercepts $(-3, 0)$, $(1, 0)$ and $y$-intercept $(0, -2)$, the key gives $y = -\frac{2}{3}x^2 + \frac{8}{3}x - 2$. That parabola opens down, but the graph opens up, and the formula gives $-16$ at $x = -3$ instead of 0.`,
      correction: r`The correct equation is $y = \frac{2}{3}(x + 3)(x - 1) = \frac{2}{3}x^2 + \frac{4}{3}x - 2$ (worked in Example 4).`,
    },
  ],
};
