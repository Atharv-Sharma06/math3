import type { LessonContent } from "@/lib/content/types";

const r = String.raw;

export const content: LessonContent = {
  lessonId: "u1-d9-piecewise-functions",
  objectives: [
    "I can explain that a piecewise function is made of different rules on non-overlapping domains.",
    "I can evaluate a piecewise function by choosing the piece whose domain contains the input.",
    "I can graph each piece on its own domain with correct open and closed endpoints.",
    "I can state the domain and range in interval notation, including gaps.",
    "I can model a real situation (pay, shipping, hiking) with a piecewise function.",
  ],
  intuition: r`Some situations follow one rule for a while and then switch to a different rule: you earn a base wage up to 40 hours and a higher rate after that. A piecewise function is exactly that: several formulas, each one allowed only on its own stretch of inputs. To evaluate it, first ask **which stretch does my input belong to?**, then use only that formula.`,
  vocabulary: [
    { term: "Piecewise function", definition: "A function defined by different rules on different, non-overlapping parts of its domain." },
    { term: "Boundary (break) point", definition: r`An $x$-value where the rule changes. Its inequality symbol ($<$ or $\le$) says which piece owns the point.` },
    { term: "Open / closed endpoint", definition: r`An open circle means the point is not included ($<$, $>$); a closed circle means it is included ($\le$, $\ge$).` },
    { term: "Continuous", definition: "Can be drawn without lifting your pencil. A jump or a gap makes it discontinuous." },
    { term: "Undefined input", definition: "An $x$-value that belongs to no piece, so the function has no output there." },
  ],
  formulaIds: ["u1.piecewise-def"],
  sections: [
    {
      id: "meaning",
      title: "Cut and paste",
      body: r`Picture each rule as a full graph, then **cut out** only the part that falls in its domain and paste the pieces together. Nothing outside a piece's domain is drawn.

Domains of different pieces never overlap, so every input has at most one output.`,
      visual: { kind: "piecewise-explorer", caption: "Edit the pieces and boundaries to see how the graph is assembled." },
    },
    {
      id: "evaluate",
      title: "Evaluating: pick the right piece",
      body: r`For $f(x) = \begin{cases} 2x + 1, & x < 1 \\ -x + 6, & x \ge 1 \end{cases}$, to find $f(1)$ ask which line owns $x = 1$. The second line has "$\ge$", so $f(1) = -1 + 6 = 5$. The first line only gets numbers strictly below 1.

If the input is in no piece (a gap), write "not defined".`,
      callout: { tone: "warning", text: r`At a boundary, check the inequality symbol. Only a piece with $\le$ or $\ge$ at that number actually includes it.` },
    },
    {
      id: "graph",
      title: "Graphing with open and closed circles",
      body: r`Graph each piece only over its domain. At each end of a piece, put a **closed** circle if the inequality includes the endpoint and an **open** circle if it does not.

For curved pieces, make a short table of values around the vertex and at the endpoints.`,
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 7],
          y: [-8, 8],
          curves: [
            {
              kind: "piecewise",
              pieces: [
                { expr: "2*x+1", domain: [-4, 1], leftClosed: true, rightClosed: false },
                { expr: "-x+6", domain: [1, 6], leftClosed: true, rightClosed: true },
              ],
              tone: "accent",
            },
          ],
          points: [
            { x: 1, y: 3, open: true, label: "(1, 3)" },
            { x: 1, y: 5, label: "(1, 5)" },
          ],
          caption: "At x = 1 the first piece ends with an open circle at 3 and the second begins with a closed circle at 5: a jump.",
        },
      },
    },
    {
      id: "domain-range",
      title: "Domain and range, including gaps",
      body: r`**Domain:** combine the intervals of all pieces; a missing stretch (a gap) is left out of the union. **Range:** find the outputs of each piece, then combine them. If two pieces produce the same $y$-values, those values still count only once.

Do not take the range from just one piece.`,
    },
    {
      id: "modeling",
      title: "Modeling with piecewise rules",
      body: r`Many real situations change rules at a threshold: overtime pay, shipping tiers, per-item discounts. Write one piece per situation and set the boundary with $\le$ or $<$ according to the wording ("up to and including 40 hours").

Check that the pieces agree at the boundary when the situation is continuous (like pay).`,
    },
  ],
  examples: [
    {
      id: "ex-evaluate-pw",
      title: "Evaluate at several inputs",
      difficulty: 1,
      problem: r`Let $f(x) = \begin{cases} 2x + 1, & x < 1 \\ -x + 6, & x \ge 1 \end{cases}$. Find $f(0)$, $f(1)$ and $f(4)$.`,
      steps: [
        { text: r`$x = 0$ is less than 1, so use $2x + 1$.`, math: r`f(0) = 2(0) + 1 = 1` },
        { text: r`$x = 1$ satisfies $x \ge 1$, so use $-x + 6$ (the first piece excludes 1).`, math: r`f(1) = -1 + 6 = 5` },
        { text: r`$x = 4$ is also in the second piece.`, math: r`f(4) = -4 + 6 = 2` },
      ],
      answer: r`$f(0) = 1$, $f(1) = 5$, $f(4) = 2$.`,
    },
    {
      id: "ex-graph-dr-pw",
      title: "Graph with domain and range",
      difficulty: 2,
      problem: r`Give the domain and range of $f(x) = \begin{cases} 2x + 1, & -4 \le x < 1 \\ -x + 6, & 1 \le x \le 6 \end{cases}$.`,
      diagram: {
        type: "graph",
        x: [-5, 7],
        y: [-8, 8],
        curves: [
          {
            kind: "piecewise",
            pieces: [
              { expr: "2*x+1", domain: [-4, 1], leftClosed: true, rightClosed: false },
              { expr: "-x+6", domain: [1, 6], leftClosed: true, rightClosed: true },
            ],
            tone: "accent",
          },
        ],
        points: [{ x: 1, y: 3, open: true }, { x: 1, y: 5 }],
      },
      steps: [
        { text: r`Domain: the pieces run from $-4$ to $1$ and then from $1$ to $6$, with no gap.`, math: r`[-4, 6]` },
        { text: r`Piece 1 outputs: at $x = -4$, $y = -7$ (included); as $x \to 1$, $y \to 3$ (not reached).`, math: r`[-7, 3)` },
        { text: r`Piece 2 outputs: from $(1, 5)$ down to $(6, 0)$, both included.`, math: r`[0, 5]` },
        { text: "Combine. The two output intervals overlap on [0, 3), so the union is one interval from -7 to 5.", math: r`[-7, 5]` },
      ],
      answer: r`Domain $[-4, 6]$, range $[-7, 5]$.`,
    },
    {
      id: "ex-pay-model",
      title: "Overtime pay",
      difficulty: 3,
      problem: r`A worker earns \$12 per hour for up to 40 hours and \$18 per hour for every hour beyond 40. Write $P(h)$ and find $P(46)$ and the hours when pay is \$750.`,
      steps: [
        { text: r`Up to 40 hours the pay is $12h$.`, math: r`P(h) = 12h,\quad 0 \le h \le 40` },
        { text: r`Beyond 40 hours: \$480 for the first 40, plus \$18 for each extra hour.`, math: r`P(h) = 480 + 18(h - 40) = 18h - 240,\quad h > 40` },
        { text: "Check that the pieces agree at 40: 12(40) = 480 and 18(40) - 240 = 480.", math: r`480 = 480 \checkmark` },
        { text: r`$P(46)$ uses the second piece.`, math: r`P(46) = 18(46) - 240 = 588` },
        { text: r`Solve $P(h) = 750$. Since $12 \cdot 40 = 480 < 750$, it must be the second piece.`, math: r`18h - 240 = 750 \;\Rightarrow\; h = 55` },
      ],
      answer: r`$P(46) = \$588$, and the pay is \$750 for 55 hours.`,
    },
    {
      id: "ex-gap-pw",
      title: "Pieces with a gap",
      difficulty: 4,
      problem: r`Let $g(x) = \begin{cases} 3, & x < -2 \\ x + 1, & -2 < x < 3 \\ (x - 3)^2 - 1, & x \ge 3 \end{cases}$. Find $g(-2)$, $g(0)$, $g(5)$, and the domain and range.`,
      steps: [
        { text: r`$x = -2$ is in no piece (the first has $<$, the second has $<$). So $g(-2)$ is **not defined**.` },
        { text: r`$g(0)$ uses the middle piece: $0 + 1 = 1$. $g(5)$ uses the third: $(5 - 3)^2 - 1 = 3$.`, math: r`g(0) = 1,\quad g(5) = 3` },
        { text: "Domain: everything except -2.", math: r`(-\infty, -2) \cup (-2, \infty)` },
        { text: r`Range: piece 1 is the single value 3. Piece 2 gives $x + 1$ for $-2 < x < 3$, so $(-1, 4)$. Piece 3 starts at $g(3) = -1$ and rises forever, so $[-1, \infty)$.` },
        { text: "Combine. [-1, infinity) already contains the other pieces' outputs, and the overlap counts only once.", math: r`[-1, \infty)` },
      ],
      answer: r`$g(-2)$ is not defined, $g(0) = 1$, $g(5) = 3$. Domain $(-\infty, -2) \cup (-2, \infty)$; range $[-1, \infty)$.`,
    },
    {
      id: "ex-isolated-point",
      title: "An isolated point",
      difficulty: 5,
      problem: r`Let $p(x) = \begin{cases} x - 1, & x < -1 \\ 2, & x = 1 \\ x + 2, & x > 3 \end{cases}$. State the domain and range.`,
      steps: [
        { text: "The pieces cover x < -1, the single value x = 1, and x > 3. Every other x is a gap.", math: r`D = (-\infty, -1) \cup \{1\} \cup (3, \infty)` },
        { text: r`Piece 1: $x - 1$ with $x < -1$ stays below $-2$ (and never reaches it).`, math: r`(-\infty, -2)` },
        { text: "Piece 2 is only the output 2.", math: r`\{2\}` },
        { text: r`Piece 3: $x + 2$ with $x > 3$ stays above 5.`, math: r`(5, \infty)` },
        { text: "The three output sets do not overlap, so the range is their union.", math: r`R = (-\infty, -2) \cup \{2\} \cup (5, \infty)` },
      ],
      answer: r`Domain $(-\infty, -1) \cup \{1\} \cup (3, \infty)$; range $(-\infty, -2) \cup \{2\} \cup (5, \infty)$.`,
    },
  ],
  checkpoints: [
    {
      id: "cp-eval-boundary",
      afterSection: "evaluate",
      question: {
        prompt: r`Let $f(x) = \begin{cases} x^2, & x < 2 \\ 3x - 1, & x \ge 2 \end{cases}$. Find $f(2)$.`,
        answer: { kind: "numeric", value: 5, exact: "5", display: "5" },
        answerDisplay: "5",
        hints: ["Which piece has the inequality that includes x = 2?", r`Only $x \ge 2$ includes 2.`],
        solution: [
          { text: r`The first piece needs $x < 2$, so it excludes 2. Use the second piece.`, math: r`f(2) = 3(2) - 1` },
          { text: "Simplify.", math: r`= 5` },
        ],
        distractors: [
          { value: "4", misconception: "concept-misread", feedback: "That used the first piece, but 2 is not less than 2." },
        ],
      },
    },
    { id: "cp-eval-gen", afterSection: "evaluate", question: { templateId: "u1.piecewise-eval.evaluate", difficulty: 2 } },
    { id: "cp-graph-dr", afterSection: "domain-range", question: { templateId: "u1.piecewise-graph.domain-range", difficulty: 3 } },
    { id: "cp-read-rule", afterSection: "graph", question: { templateId: "u1.piecewise-graph.read-rule", difficulty: 3 } },
    { id: "cp-word", afterSection: "modeling", question: { templateId: "u1.piecewise-eval.word-problem", difficulty: 3 } },
  ],
  misconceptions: [
    { mistake: "Using the wrong piece at a boundary.", why: r`Only the piece whose inequality includes the boundary ($\le$ or $\ge$) owns that point.`, fix: "Read the symbol on each piece at the boundary before substituting.", id: "concept-misread" },
    { mistake: "Assuming the domain is all real numbers even though there are gaps.", why: "A gap means no piece covers those inputs, so the function is not defined there.", fix: "Write out the intervals of every piece and leave out anything uncovered.", id: "domain-restriction" },
    { mistake: "Taking the range from only one piece.", why: "The range is every output of every piece combined.", fix: "Find each piece's outputs, then take the union.", id: "concept-misread" },
    { mistake: "Counting overlapping range values twice or thinking overlap breaks the function.", why: "Different inputs may share an output; overlapping outputs are simply counted once in the range.", fix: "Merge overlapping intervals when you write the range." },
    { mistake: "Drawing every piece fully instead of only over its domain.", why: "Each rule is allowed only on its own stretch of x-values.", fix: "Cut and paste: delete the parts outside each domain." },
    { mistake: "Putting a closed circle on both pieces at a jump.", why: "A point can have only one output, so at most one of the two circles at the same x can be closed.", fix: "The piece with the inequality that includes x gets the closed circle; the other is open." },
  ],
  practice: {
    templateIds: [
      "u1.piecewise-eval.evaluate",
      "u1.piecewise-eval.word-problem",
      "u1.piecewise-eval.from-graph",
      "u1.piecewise-graph.domain-range",
      "u1.piecewise-graph.read-rule",
      "u1.interval-notation.convert",
      "u1.domain-range.graph",
    ],
  },
  mastery: { templateIds: ["u1.piecewise-eval.evaluate", "u1.piecewise-eval.word-problem", "u1.piecewise-graph.domain-range", "u1.piecewise-graph.read-rule"], count: 5, difficulties: [2, 3] },
  teacherNotes: r`Mr. Gloade's notes define a piecewise function as pieces of different functions cut and pasted together without overlapping domains. His routine is to graph each piece, then delete the parts outside its domain. A closed circle goes with $\le$ or $\ge$ and an open circle with $<$ or $>$. When no piece applies he writes "not defined" or the empty-set symbol. Curved pieces get a table of values around the vertex and the endpoints. Domain and range are unions in interval notation. The practice sheet (Karen McPherson, UNC Math Leaders in Action) also uses cut-and-glue, tables and continuity terms: continuous means you can draw it without lifting your pencil. Homework 9 asks #1-6 (evaluate three functions and graph four with domain and range); the Part 2 applications (triathlon, shipping, overtime, hiking, grooming prices, T-shirt tiers) are extra.`,
  corrections: [
    {
      source: "Day 9 Piecewise Practice Key.pdf, p.2 (#6)",
      issue: r`The range is given as $(-\infty, -2) \cup [2] \cup (4, \infty)$. The third piece is $x + 2$ for $x > 3$, which gives values greater than 5. The same function in the Unit 1 test key (13a) correctly shows $(5, \infty)$.`,
      correction: r`Range $= (-\infty, -2) \cup \{2\} \cup (5, \infty)$. (A single value is written as a set, not as $[2]$.)`,
    },
    {
      source: "Day 9 Piecewise Practice.pdf, p.1-2 (evaluation lines) and Day 3 / Day 9 keys",
      issue: r`Prompts like "a(x) = -3" and "b(x) = -7" are really meant as evaluate $a(-3)$, $b(-7)$ (the key treats them that way). As written they would mean "find $x$ so that $a(x) = -3$". Also, isolated values are written $[-2]$, $[1]$ in these keys.`,
      correction: r`Write the input explicitly: $a(-3)$, $a(0)$, $a(6)$, or "$x = -3$". Write a single value as $\{-2\}$ or $[-2, -2]$.`,
    },
  ],
};
