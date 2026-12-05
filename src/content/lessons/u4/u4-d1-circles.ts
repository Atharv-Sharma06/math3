import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d1-circles",
  objectives: [
    "I can read the center and radius from a circle's graph or from its equation, and write the equation in center-radius form.",
    "I can write a circle's equation from a center plus a radius, a diameter, a point on the circle, a circumference or an area.",
    "I can find the radius and the point of tangency when a circle is tangent to a horizontal or vertical line.",
    "I can convert between general form and center-radius form by completing the square and by expanding.",
  ],
  intuition:
    "A circle is not a mysterious curve. It is simply every point that sits the same distance, $r$, from one special point, the center. The equation of a circle is that sentence written in algebra: take the distance formula, set it equal to $r$, and square both sides. Everything in this lesson, reading, writing and rewriting circle equations, is a way of moving between that sentence, a picture and a formula.",
  vocabulary: [
    { term: "Circle", definition: "The set of all points in a plane that are the same distance from a fixed point called the center." },
    { term: "Radius ($r$)", definition: "The distance from the center to any point on the circle. It is half the diameter." },
    { term: "Diameter", definition: "A segment through the center with both endpoints on the circle. Its length is $2r$." },
    { term: "Center-radius form", definition: "$(x-h)^2+(y-k)^2=r^2$. The center is $(h,k)$ and the right side is the radius SQUARED. Many books call this standard form." },
    { term: "General form", definition: "The expanded version with everything on the left, $x^2+y^2+Dx+Ey+F=0$." },
    { term: "Tangent line", definition: "A line that touches a circle at exactly one point, the point of tangency. The radius drawn to that point is perpendicular to the line." },
    { term: "Completing the square", definition: "Adding the right constant to make an expression like $x^2+bx$ into a perfect square $(x+\\tfrac b2)^2$." },
  ],
  formulaIds: [
    "u4.circle-circumference",
    "u4.circle-area",
    "u4.distance-formula",
    "u4.midpoint-formula",
    "u4.circle-standard",
    "u4.circle-general",
    "u4.complete-square",
    "u4.tangent-radius",
  ],
  sections: [
    {
      id: "circle-rule",
      title: "A circle is a distance rule",
      body:
        "Pick a center $(h,k)$ and a radius $r$. A point $(x,y)$ is on the circle exactly when its distance to the center equals $r$.\n\nThe distance formula says $\\sqrt{(x-h)^2+(y-k)^2}=r$. Square both sides and you get the equation of the circle:\n\n$$(x-h)^2+(y-k)^2=r^2$$\n\nDrag the center and the radius in the explorer and watch how the equation changes.",
      visual: { kind: "circle-equation-explorer", caption: "Move the center and change the radius. Notice what happens to the signs inside the parentheses." },
    },
    {
      id: "read-equation",
      title: "Reading an equation: center, radius and the sign flip",
      body:
        "In $(x-h)^2+(y-k)^2=r^2$ the center is $(h,k)$. Because of the minus signs, what you see in the parentheses is the OPPOSITE of the coordinate. So $(x+3)^2$ means $h=-3$, and $(y-5)^2$ means $k=5$.\n\nThe right side is $r^2$, not $r$. For $=16$ the radius is $4$. If $r^2$ is not a perfect square, simplify the root: $r^2=12$ gives $r=2\\sqrt{3}$. When the center is the origin there is nothing to subtract, so the equation shortens to $x^2+y^2=r^2$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-5, 7],
          y: [-6, 5],
          curves: [{ kind: "parametric", x: "2+3*cos(t)", y: "-1+3*sin(t)", t: [0, 6.283185307], tone: "accent" }],
          points: [{ x: 2, y: -1, label: "(2, -1)", tone: "accent" }, { x: 5, y: -1, label: "r = 3", tone: "muted" }],
          caption: "The circle $(x-2)^2+(y+1)^2=9$: center $(2,-1)$, radius $3$.",
        },
      },
      callout: { tone: "teacher", text: "Mr. Gloade writes the substitution with parentheses first, such as $(x-(-3))^2$, and then simplifies to $(x+3)^2$. This is the easiest way to see the sign flip and avoid it." },
    },
    {
      id: "build-equation",
      title: "Writing an equation from information",
      body:
        "Every problem is a hunt for two things: the center $(h,k)$ and $r^2$.\n\n- **Center and radius:** square the radius.\n- **Center and diameter:** halve the diameter first, then square.\n- **Center and a point on the circle:** you do not need $r$ itself. Compute $r^2=(x-h)^2+(y-k)^2$ by plugging the point in.\n- **Circumference or area:** use $C=2\\pi r$ or $A=\\pi r^2$ to find $r$ (or $r^2$), then write the equation.\n- **Endpoints of a diameter:** the center is the midpoint; the radius is half the distance between the endpoints.",
      callout: { tone: "warning", text: "If a circle has area $47\\pi$, then $r^2=47$, so the equation ends in $=47$. Do not write $=47\\pi$. Likewise a circumference of $10\\pi$ means $r=5$ and the equation ends in $=25$." },
    },
    {
      id: "tangent",
      title: "Tangent lines",
      body:
        "A tangent line touches the circle at one point and the radius to that point is perpendicular to the line. So when a circle is tangent to a **horizontal** line $y=c$, the radius is the vertical gap $|k-c|$ and the point of tangency is $(h,c)$. For a **vertical** line $x=c$ the radius is $|h-c|$ and the point of tangency is $(c,k)$.\n\nExample: center $(-3,4)$ and tangent to $y=-1$. The gap is $|4-(-1)|=5$, so $r=5$ and the circle touches the line at $(-3,-1)$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-10, 6],
          y: [-3, 10],
          curves: [{ kind: "parametric", x: "-3+5*cos(t)", y: "4+5*sin(t)", t: [0, 6.283185307], tone: "accent" }, { kind: "segment", from: [-3, 4], to: [-3, -1], tone: "secondary" }],
          hlines: [{ y: -1, tone: "danger", label: "y = -1" }],
          points: [{ x: -3, y: 4, label: "center", tone: "accent" }, { x: -3, y: -1, label: "tangent point", tone: "danger" }],
          caption: "The radius to the point of tangency is perpendicular to the tangent line.",
        },
      },
      callout: { tone: "tip", text: "Measure the gap from the CENTER to the line, not from the origin to the line, and count in the right direction. Tangent to $x=4$ with center $(-2,5)$ gives $r=|4-(-2)|=6$, not $4$ and not $2$." },
    },
    {
      id: "complete-square",
      title: "General form to center-radius form",
      body:
        "When the equation is in general form, $x^2+y^2+Dx+Ey+F=0$, complete the square separately in $x$ and in $y$.\n\n1. Move the constant to the right side. Gather $x$ terms and $y$ terms (rearrange first if some squared terms are on the right).\n2. Take half of each linear coefficient and square it: $(D/2)^2$ and $(E/2)^2$.\n3. Add BOTH numbers to BOTH sides.\n4. Factor each side into perfect squares.\n5. Read off the center and $r$.\n\nExample: $x^2+y^2-6x+4y-3=0$ becomes $(x^2-6x+9)+(y^2+4y+4)=3+9+4$, so $(x-3)^2+(y+2)^2=16$. The center is $(3,-2)$ and $r=4$.",
      callout: { tone: "warning", text: "Check that the right side is positive. If it is $0$ the graph is a single point, and if it is negative there is no real graph at all, so it is not a circle." },
    },
    {
      id: "expand",
      title: "Center-radius form to general form",
      body:
        "To go the other way, expand each square and collect everything on the left side so it equals zero.\n\n$(x-3)^2+(y+1)^2=20$ becomes $x^2-6x+9+y^2+2y+1-20=0$, so $x^2+y^2-6x+2y-10=0$.\n\nYou can check your work with the pattern: the center is $(-D/2,\\,-E/2)$, so $D=-6$ and $E=2$ match the center $(3,-1)$, and $r^2=\\tfrac{D^2}{4}+\\tfrac{E^2}{4}-F=9+1+10=20$.",
    },
  ],
  examples: [
    {
      id: "u4-d1-ex1",
      title: "Write an equation from a center and a radius",
      difficulty: 1,
      problem: "Write the equation of the circle with center $(-2,3)$ and radius $4$.",
      steps: [
        { text: "Identify $h$ and $k$. Remember that $h$ is the x-coordinate of the center.", math: "h=-2,\\quad k=3,\\quad r=4" },
        { text: "Substitute into the center-radius form, using parentheses so the sign is not lost.", math: "(x-(-2))^2+(y-3)^2=4^2" },
        { text: "Simplify the double negative and square the radius.", math: "(x+2)^2+(y-3)^2=16" },
      ],
      answer: "$(x+2)^2+(y-3)^2=16$",
    },
    {
      id: "u4-d1-ex2",
      title: "Center and a point on the circle",
      difficulty: 2,
      problem: "A circle has center $(2,-1)$ and passes through $(5,6)$. Write its equation.",
      steps: [
        { text: "We are not told $r$, but we know the point is exactly $r$ away from the center. So plug the point into the left side of the equation to get $r^2$.", math: "r^2=(5-2)^2+(6-(-1))^2" },
        { text: "Evaluate. Notice we only need $r^2$, not $r$.", math: "r^2=3^2+7^2=9+49=58" },
        { text: "Write the equation. Leave $r^2$ as $58$; there is no need for a square root.", math: "(x-2)^2+(y+1)^2=58" },
      ],
      answer: "$(x-2)^2+(y+1)^2=58$",
    },
    {
      id: "u4-d1-ex3",
      title: "Endpoints of a diameter",
      difficulty: 3,
      problem: "The endpoints of a diameter are $(-4,1)$ and $(2,5)$. Write the equation of the circle.",
      steps: [
        { text: "The center of a circle is the midpoint of any diameter.", math: "\\left(\\tfrac{-4+2}{2},\\ \\tfrac{1+5}{2}\\right)=(-1,3)" },
        { text: "The radius is the distance from the center to an endpoint. Use $(2,5)$.", math: "r^2=(2-(-1))^2+(5-3)^2=3^2+2^2=13" },
        { text: "Check with the other endpoint: $(-4-(-1))^2+(1-3)^2=9+4=13$. Same value, as it should be.", math: "(-3)^2+(-2)^2=13" },
        { text: "Write the equation.", math: "(x+1)^2+(y-3)^2=13" },
      ],
      answer: "$(x+1)^2+(y-3)^2=13$",
    },
    {
      id: "u4-d1-ex4",
      title: "Complete the square",
      difficulty: 4,
      problem: "Find the center and radius of $x^2+y^2+8x-10y+13=0$.",
      steps: [
        { text: "Group the $x$ terms and the $y$ terms and move the constant to the right.", math: "(x^2+8x)+(y^2-10y)=-13" },
        { text: "Half of $8$ is $4$ and $4^2=16$. Half of $-10$ is $-5$ and $(-5)^2=25$. Add both to both sides.", math: "(x^2+8x+16)+(y^2-10y+25)=-13+16+25" },
        { text: "Factor each trinomial into a perfect square and add on the right.", math: "(x+4)^2+(y-5)^2=28" },
        { text: "Read the center from the opposite signs. The radius is the square root of $28$, simplified.", math: "r=\\sqrt{28}=2\\sqrt{7}" },
      ],
      answer: "Center $(-4,5)$, radius $2\\sqrt{7}$ (so $r^2=28$).",
    },
    {
      id: "u4-d1-ex5",
      title: "Tangent to two vertical lines",
      difficulty: 5,
      problem: "A circle is tangent to the lines $x=-3$ and $x=9$, and its center lies on the line $y=-2$. Write its equation and give both points of tangency.",
      steps: [
        { text: "Two parallel tangent lines are on opposite ends of a diameter, so the diameter is the distance between them.", math: "9-(-3)=12 \\Rightarrow r=6" },
        { text: "The center is halfway between the lines horizontally, and it is on $y=-2$.", math: "h=\\tfrac{-3+9}{2}=3,\\quad k=-2" },
        { text: "Write the equation with $r^2=36$.", math: "(x-3)^2+(y+2)^2=36" },
        { text: "A vertical tangent line touches at the same height as the center, so both points of tangency have $y=-2$.", math: "(-3,-2)\\ \\text{and}\\ (9,-2)" },
      ],
      answer: "$(x-3)^2+(y+2)^2=36$, touching the lines at $(-3,-2)$ and $(9,-2)$.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d1-cp1",
      afterSection: "read-equation",
      question: {
        prompt: "What are the center and radius of the circle $(x+4)^2+(y-7)^2=20$?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "Center $(-4,7)$, radius $2\\sqrt{5}$" },
            { id: "b", label: "Center $(4,-7)$, radius $2\\sqrt{5}$", misconception: "sign-error", feedback: "The signs in the parentheses are the opposite of the center's coordinates." },
            { id: "c", label: "Center $(-4,7)$, radius $20$", misconception: "concept-misread", feedback: "The right side is $r^2$. Take the square root." },
            { id: "d", label: "Center $(-4,7)$, radius $10$", misconception: "concept-misread", feedback: "Dividing by 2 is for diameters. Square root the right side." },
          ],
        },
        answerDisplay: "(-4,7),\\ r=2\\sqrt{5}",
        hints: ["Flip the sign of each number inside the parentheses to get the center.", "$r^2=20$, so $r=\\sqrt{20}$. Simplify the radical."],
        solution: [
          { text: "$(x+4)$ means $h=-4$ and $(y-7)$ means $k=7$." },
          { text: "The right side is $r^2=20$, so $r=\\sqrt{20}=2\\sqrt{5}$." },
        ],
      },
    },
    {
      id: "u4-d1-cp2",
      afterSection: "build-equation",
      question: {
        prompt: "Write the equation of the circle with center $(-1,2)$ that passes through $(2,6)$.",
        answer: { kind: "equation", lhs: "(x+1)^2+(y-2)^2", rhs: "25", variables: ["x", "y"], requireSameScale: true, display: "(x+1)^2+(y-2)^2=25" },
        answerDisplay: "(x+1)^2+(y-2)^2=25",
        inputHint: "Type the full equation, e.g. (x-1)^2+(y+3)^2=9",
        hints: ["Plug the point into $(x-h)^2+(y-k)^2$ to get $r^2$.", "The horizontal gap is $2-(-1)=3$ and the vertical gap is $6-2=4$."],
        solution: [
          { text: "Find $r^2$ from the point.", math: "r^2=(2+1)^2+(6-2)^2=9+16=25" },
          { text: "Write the equation with the center's signs flipped.", math: "(x+1)^2+(y-2)^2=25" },
        ],
        distractors: [
          { value: "(x-1)^2+(y+2)^2=25", misconception: "sign-error", feedback: "The center is $(-1,2)$, so $(x-(-1))=(x+1)$ and $(y-2)$." },
          { value: "(x+1)^2+(y-2)^2=5", misconception: "concept-misread", feedback: "You wrote $r$ on the right. It must be $r^2=25$." },
        ],
      },
    },
    { id: "u4-d1-cp3", afterSection: "tangent", question: { templateId: "u4.circle-from-conditions.tangent", difficulty: 2 } },
    { id: "u4-d1-cp4", afterSection: "complete-square", question: { templateId: "u4.circle-complete-square.center-radius", difficulty: 2 } },
    { id: "u4-d1-cp5", afterSection: "expand", question: { templateId: "u4.circle-complete-square.standard-form", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Reading $(x-2)^2+(y+1)^2=9$ as having center $(2,1)$ or $(-2,-1)$.",
      why: "The parentheses hold $x-h$ and $y-k$. A plus sign means the coordinate is negative, a minus sign means it is positive.",
      fix: "Rewrite $(y+1)$ as $(y-(-1))$ first. Then $k=-1$ is plain to see.",
      id: "sign-error",
    },
    {
      mistake: "Reading the right side as the radius ($=16$ means $r=16$), or squaring the radius twice when writing the equation.",
      why: "The equation has $r^2$ on the right, so the number there is already squared.",
      fix: "Going from the equation to the radius: take a square root. Going from the radius to the equation: square once.",
      id: "concept-misread",
    },
    {
      mistake: "Using the diameter as the radius, for example writing $=10^2$ for a circle of diameter $10$.",
      why: "$r$ is half the diameter, so a diameter of $10$ means $r=5$ and $r^2=25$.",
      fix: "Underline the word \"diameter\" in the problem and halve it before doing anything else.",
      id: "radius-diameter",
    },
    {
      mistake: "While completing the square, adding $(b/2)^2$ to only the left side, or adding $b/2$ instead of $(b/2)^2$.",
      why: "An equation stays true only if both sides change by the same amount, and the missing term of a perfect square is the SQUARE of half the coefficient.",
      fix: "Write the number you add under each group and on the right side as well. Half of $-10$ is $-5$; the number to add is $25$.",
      id: "completing-square",
    },
    {
      mistake: "Expanding $(y-9)^2$ as $y^2-81$ or $(x+3)^2$ as $x^2+9$.",
      why: "Squaring a binomial means multiplying it by itself, which creates a middle term: $(y-9)^2=y^2-18y+81$.",
      fix: "Write the binomial twice and multiply, or use $(a\\pm b)^2=a^2\\pm2ab+b^2$.",
      id: "distribution",
    },
    {
      mistake: "For a circle tangent to $x=-3$ with center $(1,5)$, using $3$ or $1$ as the radius.",
      why: "The radius is the distance from the center to the line: $|1-(-3)|=4$.",
      fix: "Sketch the center and the line, then count the gap between them.",
    },
  ],
  practice: {
    templateIds: [
      "u4.circle-measures.formulas",
      "u4.circle-measures.word",
      "u4.circle-equation.read",
      "u4.circle-equation.write",
      "u4.circle-equation.points-on",
      "u4.circle-from-conditions.center-point",
      "u4.circle-from-conditions.diameter",
      "u4.circle-from-conditions.tangent",
      "u4.circle-complete-square.center-radius",
      "u4.circle-complete-square.standard-form",
      "u4.circle-complete-square.expand",
      "u4.circle-complete-square.classify",
      "f.pythagorean.distance",
    ],
  },
  mastery: {
    templateIds: [
      "u4.circle-equation.write",
      "u4.circle-from-conditions.center-point",
      "u4.circle-from-conditions.diameter",
      "u4.circle-complete-square.center-radius",
      "u4.circle-complete-square.expand",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade calls $(x-h)^2+(y-k)^2=r^2$ **center-radius form** in the notes and homework (the Day 2 key and the scanned review key say \"standard form\"; it is the same equation). He writes the right side as $r^2$ and leaves it unsimplified when it is not a perfect square ($=8$, $=12$, $=47$). When the center is the origin he writes $x^2+y^2=9$ rather than $(x-0)^2+(y-0)^2=9$. General form is written $x^2+y^2+cx+dy+e=0$ with everything on the left.\n\nFor completing the square he asks for this layout: group the $x$ terms and the $y$ terms, move the constant to the right, add $(b/2)^2$ to BOTH sides, factor, then write \"C: $(h,k)$, r: number\". Some scrambled equations hide squared terms on the right side (for example $x^2=-y^2-10x$), so rearrange before you start. He graphs a circle by plotting the center and then the four points $r$ units left, right, up and down. In the review packet some questions say \"complete 4/6\", which means do any four of the six lettered parts.",
  corrections: [
    {
      source: "Day 1 Circles Notes key.pdf, page 2 (#8, #9)",
      issue: "The printed problems read $(x-5)^2+(y+3)^2=\\sqrt{81}$ and $(x+6)^2+(y+3)^2=\\sqrt{12}$, while the guided notes have $=81$ and $=12$. Read literally, $\\sqrt{81}$ on the right would mean $r^2=9$, but the key gives $r=9$ and $r=2\\sqrt{3}$.",
      correction: "The right sides should be $81$ and $12$, which are $r^2$. The radical sign is a transcription artifact. This lesson uses $r^2=81$ and $r^2=12$.",
    },
    {
      source: "Day 1 homework key.pdf, page 2 (#13)",
      issue: "Expanding $x^2+(y-9)^2=30$ the key's second line has $+18y$.",
      correction: "$x^2+y^2-18y+81-30=0$ gives $x^2+y^2-18y+51=0$. The $y$ term is $-18y$.",
    },
    {
      source: "Day 1 homework key.pdf, page 2 (#14)",
      issue: "For $(x+\\tfrac34)^2+(y-\\tfrac25)^2=12$ the key writes $\\tfrac68x$ then $\\tfrac34x$ (it should be $\\tfrac32x$), and its cleared-denominator version has the wrong $x$ coefficient and the wrong sign on $y$.",
      correction: "$x^2+y^2+\\tfrac32x-\\tfrac45y-\\tfrac{4511}{400}=0$. Multiplying by $400$ gives $400x^2+400y^2+600x-320y-4511=0$.",
    },
    {
      source: "Unit 4 Review Packet Key A.pdf and Review Packet Hints.pdf, page 1 (#3b)",
      issue: "Diameter endpoints $(3,1)$ and $(3,7)$ have midpoint $(3,4)$ and radius $3$, but both files write $(x-3)^2+(y+4)^2=9$.",
      correction: "The equation is $(x-3)^2+(y-4)^2=9$. The key's own graph is centered at $(3,4)$.",
    },
    {
      source: "Day 1 notes (#10 to #15) and review packet #5",
      issue: "Completing the square only gives a circle when the right side is positive. The notes never state this, though every printed problem satisfies it.",
      correction: "After completing the square, check that $r^2>0$. If it equals $0$ the graph is a single point; if it is negative there is no real graph.",
    },
    {
      source: "Day 1 notes vs Day 2 key",
      issue: "The same equation form is called \"center-radius form\" in some files and \"standard form\" in others.",
      correction: "This course uses center-radius form and accepts \"standard form\" as the same thing. \"General form\" always means the expanded equation set equal to $0$.",
    },
  ],
};
