import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u4-d5-geometric-formulas-polynomials",
  objectives: [
    "I can write the perimeter of a figure whose sides are polynomials by adding sides and combining like terms.",
    "I can write area, surface area and volume as polynomials by substituting expressions into a geometry formula and multiplying out.",
    "I can expand squares and cubes of binomials, keeping $\\pi$ as a coefficient.",
    "I can subtract polynomial areas (shaded regions) and classify the result by degree and number of terms.",
    "I can solve for the variable when a perimeter, area or volume is given.",
  ],
  intuition:
    "A geometry formula does not care whether a side is the number $5$ or the expression $x+5$. If a square has side $x+5$ its area is still side times side, which is just a polynomial multiplication. So this day is Unit 2's polynomial arithmetic with a formula in front: write the formula, put the expressions in parentheses, multiply out carefully, and combine like terms.",
  vocabulary: [
    { term: "Polynomial expression", definition: "A sum of terms like $3x^2$, $-5x$ or $7$, with whole-number exponents on the variable." },
    { term: "Degree", definition: "The highest exponent of the variable in the polynomial (after simplifying)." },
    { term: "Like terms", definition: "Terms with the same variable part, like $3x^2$ and $-5x^2$. Only like terms can be combined." },
    { term: "Classification", definition: "Naming a polynomial by degree (linear, quadratic, cubic) and by number of terms (monomial, binomial, trinomial)." },
    { term: "Shaded region", definition: "A figure formed by removing a smaller shape from a larger one. Its area is the big area MINUS the small area." },
  ],
  formulaIds: [
    "u4.binomial-square",
    "u4.binomial-cube",
    "u4.rect-prism-surface-area",
    "u4.rect-prism-volume",
    "u4.triangle-area",
    "u4.circle-area",
    "u4.cylinder-volume",
    "u4.sphere-surface-area",
    "u4.pythagorean",
  ],
  sections: [
    {
      id: "formula-first",
      title: "Formula first, then parentheses",
      body:
        "Always write the formula first, then substitute each dimension inside parentheses. The parentheses remind you that the whole expression is the side, so you multiply the entire thing.\n\nFor a rectangle with sides $2x+1$ and $x-4$: $A=lw=(2x+1)(x-4)$. The picture below shows a box whose three edges are all polynomials.",
      visual: {
        kind: "diagram",
        diagram: { type: "solid", solid: "rect-prism", labels: { l: "x + 4", w: "2x - 1", h: "x + 1" }, caption: "Volume $=(x+4)(2x-1)(x+1)$. SA needs three pairs of faces." },
      },
    },
    {
      id: "perimeter",
      title: "Perimeter: add the sides, combine like terms",
      body:
        "Perimeter is the sum of all the side lengths. Add them, then collect like terms.\n\nTriangle with sides $x^2+3x$, $2x-1$ and $x^2-4$: $P=(x^2+3x)+(2x-1)+(x^2-4)=2x^2+5x-5$.\n\nFor a rectangle use both lengths and both widths: $P=2l+2w$, not $l+w$. If the perimeter is given and one side is missing, SUBTRACT the known sides from the perimeter.",
      callout: { tone: "warning", text: "Subtracting a polynomial means subtracting EVERY term of it: $(5x^2+7x+12)-(2x^2+3x-4)=3x^2+4x+16$. Distribute the negative sign across the whole parentheses." },
    },
    {
      id: "area",
      title: "Area: multiply, then combine",
      body:
        "Use distribution (or FOIL for two binomials) one row at a time.\n\n$(3x+4)(x-2)=3x^2-6x+4x-8=3x^2-2x-8$.\n\nSquaring a binomial gives THREE terms: $(x-3)^2=x^2-6x+9$, never $x^2-9$. For a triangle, $A=\\tfrac12bh$, so keep the $\\tfrac12$ and distribute it last. For a circle with radius $x+4$, $A=\\pi(x+4)^2=\\pi x^2+8\\pi x+16\\pi$.",
      callout: { tone: "teacher", text: "Mr. Gloade circles the final answer and writes it in descending degree, with $\\pi$ kept as a coefficient: $24\\pi x^3+24\\pi x^2+6\\pi x$." },
    },
    {
      id: "solids",
      title: "Surface area and volume with polynomial dimensions",
      body:
        "The same recipe works in three dimensions.\n\n- **Box:** $V=lwh$ and $SA=2lw+2lh+2wh$.\n- **Cube** with side $s$: $V=s^3$, so $(5x-2)^3=125x^3-150x^2+60x-8$.\n- **Cylinder:** $V=\\pi r^2h$. With $r=x+3$ and $h=2x$: $V=\\pi(x+3)^2(2x)=\\pi(x^2+6x+9)(2x)=2\\pi x^3+12\\pi x^2+18\\pi x$.\n- **Sphere:** with $r=3x-1$, $SA=4\\pi(3x-1)^2=4\\pi(9x^2-6x+1)=36\\pi x^2-24\\pi x+4\\pi$.\n\nAlways square or cube the WHOLE binomial before multiplying by anything else.",
      callout: { tone: "tip", text: "Check any polynomial answer by plugging in $x=1$ (or $x=2$) into both the original product and your result. They must match." },
    },
    {
      id: "shaded-classify",
      title: "Shaded regions and classifying the result",
      body:
        "A shaded region is a big shape minus a small shape. Write both areas first and subtract the whole second expression.\n\nA square with side $x+5$ has a square hole with side $x-1$ cut out: $A=(x+5)^2-(x-1)^2=(x^2+10x+25)-(x^2-2x+1)=12x+24$. The $x^2$ terms cancel, so the result is a **linear binomial**, even though squares were involved.\n\nTo classify, first simplify, then name by degree (linear, quadratic, cubic) and by number of terms (monomial, binomial, trinomial).",
    },
    {
      id: "solve-for-x",
      title: "When a measurement is given: solve for $x$",
      body:
        "If the problem tells you the value of a perimeter, area or volume, set your polynomial equal to it and solve.\n\nFor the shaded region above, suppose the area is $96$. Then $12x+24=96$, so $x=6$, and the side lengths are $x+5=11$ and $x-1=5$. Check: $121-25=96$.\n\nWith a quadratic result you may need to factor or use the quadratic formula, and reject any $x$ that would make a length negative.",
    },
  ],
  examples: [
    {
      id: "u4-d5-ex1",
      title: "Perimeter of a triangle",
      difficulty: 1,
      problem: "A triangle has sides $x^2+3x$, $2x-1$ and $x^2-4$. Write its perimeter and classify it.",
      steps: [
        { text: "Perimeter is the sum of the three sides.", math: "P=(x^2+3x)+(2x-1)+(x^2-4)" },
        { text: "Group like terms: the $x^2$ terms, the $x$ terms and the constants.", math: "P=(x^2+x^2)+(3x+2x)+(-1-4)" },
        { text: "Combine.", math: "P=2x^2+5x-5" },
        { text: "Highest exponent is $2$ and there are three terms." },
      ],
      answer: "$P=2x^2+5x-5$, a quadratic trinomial.",
    },
    {
      id: "u4-d5-ex2",
      title: "Area and perimeter of a rectangle",
      difficulty: 2,
      problem: "A rectangle has length $3x+4$ and width $x-2$. Find its area and perimeter.",
      steps: [
        { text: "Write the area formula, then substitute in parentheses.", math: "A=(3x+4)(x-2)" },
        { text: "Distribute: first times everything, then second times everything.", math: "A=3x^2-6x+4x-8" },
        { text: "Combine like terms.", math: "A=3x^2-2x-8" },
        { text: "For the perimeter use two lengths and two widths.", math: "P=2(3x+4)+2(x-2)=6x+8+2x-4=8x+4" },
      ],
      answer: "$A=3x^2-2x-8$ and $P=8x+4$.",
    },
    {
      id: "u4-d5-ex3",
      title: "Volume of a cylinder with polynomial dimensions",
      difficulty: 3,
      problem: "A cylinder has radius $x+3$ and height $2x$. Write its volume as a polynomial in standard form.",
      steps: [
        { text: "Write the formula and substitute with parentheses.", math: "V=\\pi(x+3)^2(2x)" },
        { text: "Square the binomial first, giving three terms.", math: "(x+3)^2=x^2+6x+9" },
        { text: "Multiply every term by $2x$ and keep $\\pi$ out front.", math: "V=\\pi(x^2+6x+9)(2x)=\\pi(2x^3+12x^2+18x)" },
        { text: "Write it with $\\pi$ distributed as a coefficient, in descending degree.", math: "V=2\\pi x^3+12\\pi x^2+18\\pi x" },
      ],
      answer: "$V=2\\pi x^3+12\\pi x^2+18\\pi x$ (a cubic trinomial).",
    },
    {
      id: "u4-d5-ex4",
      title: "Volume and surface area of a box",
      difficulty: 4,
      problem: "A box has edges $x+1$, $2x-1$ and $x+4$. Find its volume and its total surface area.",
      steps: [
        { text: "Multiply the first two edges.", math: "(x+1)(2x-1)=2x^2+x-1" },
        { text: "Multiply by the third edge.", math: "V=(2x^2+x-1)(x+4)=2x^3+8x^2+x^2+4x-x-4=2x^3+9x^2+3x-4" },
        { text: "For surface area compute the three face areas.", math: "(x+1)(2x-1)=2x^2+x-1,\\quad (x+1)(x+4)=x^2+5x+4,\\quad (2x-1)(x+4)=2x^2+7x-4" },
        { text: "Add them and double.", math: "SA=2(5x^2+13x-1)=10x^2+26x-2" },
        { text: "Check with $x=1$: the edges are $2,1,5$, so $V=10$ and $SA=2(2+10+5)=34$. Both formulas give $10$ and $34$.", math: "2+9+3-4=10,\\quad 10+26-2=34" },
      ],
      answer: "$V=2x^3+9x^2+3x-4$ and $SA=10x^2+26x-2$.",
    },
    {
      id: "u4-d5-ex5",
      title: "A shaded region and solving for x",
      difficulty: 5,
      problem: "A large square has side $x+5$ and a square with side $x-1$ is removed from it. (a) Write and classify the shaded area. (b) The shaded area is $96$. Find $x$ and both side lengths.",
      steps: [
        { text: "Shaded area is big minus small.", math: "A=(x+5)^2-(x-1)^2" },
        { text: "Expand each square (three terms each), and put the second in parentheses so the minus sign distributes.", math: "A=(x^2+10x+25)-(x^2-2x+1)" },
        { text: "Distribute the negative and combine. The $x^2$ terms cancel.", math: "A=x^2+10x+25-x^2+2x-1=12x+24" },
        { text: "That is a linear binomial. Now set it equal to $96$ and solve.", math: "12x+24=96\\ \\Rightarrow\\ 12x=72\\ \\Rightarrow\\ x=6" },
        { text: "Sides: $x+5=11$ and $x-1=5$. Check: $11^2-5^2=121-25=96$." },
      ],
      answer: "$A=12x+24$ (linear binomial); $x=6$, with side lengths $11$ and $5$.",
    },
  ],
  checkpoints: [
    {
      id: "u4-d5-cp1",
      afterSection: "area",
      question: {
        prompt: "A rectangle has length $x+4$ and width $2x-3$. Write its area as a polynomial in standard form.",
        answer: { kind: "expression", expr: "2*x^2+5*x-12", variables: ["x"], form: "expanded", display: "2x^2+5x-12" },
        answerDisplay: "2x^2+5x-12",
        inputHint: "Type something like 2x^2+5x-12",
        hints: ["Multiply every term of the first binomial by every term of the second.", "$x\\cdot2x=2x^2$, $x\\cdot(-3)=-3x$, $4\\cdot2x=8x$, $4\\cdot(-3)=-12$."],
        solution: [
          { text: "Distribute.", math: "(x+4)(2x-3)=2x^2-3x+8x-12" },
          { text: "Combine like terms.", math: "2x^2+5x-12" },
        ],
        distractors: [
          { value: "2*x^2-12", misconception: "distribution", feedback: "You multiplied only first-by-first and last-by-last. The middle terms are missing." },
        ],
      },
    },
    {
      id: "u4-d5-cp2",
      afterSection: "solids",
      question: {
        prompt: "Which is the correct expansion of $(x-3)^2$?",
        answer: {
          kind: "choice",
          correct: "a",
          options: [
            { id: "a", label: "$x^2-6x+9$" },
            { id: "b", label: "$x^2-9$", misconception: "distribution", feedback: "Squaring a binomial is NOT squaring each term. $(x-3)^2=(x-3)(x-3)$ has a middle term." },
            { id: "c", label: "$x^2+9$", misconception: "distribution", feedback: "You squared each term and lost both the middle term and the sign." },
            { id: "d", label: "$x^2-6x-9$", misconception: "sign-error", feedback: "$(-3)(-3)=+9$, not $-9$." },
          ],
        },
        answerDisplay: "x^2-6x+9",
        hints: ["Write the binomial twice and multiply.", "$(x-3)(x-3)=x^2-3x-3x+9$."],
        solution: [
          { text: "Write the binomial twice.", math: "(x-3)(x-3)" },
          { text: "Distribute and combine.", math: "x^2-3x-3x+9=x^2-6x+9" },
        ],
      },
    },
    { id: "u4-d5-cp3", afterSection: "perimeter", question: { templateId: "u4.poly-geometry.area-perimeter", difficulty: 2 } },
    { id: "u4-d5-cp4", afterSection: "shaded-classify", question: { templateId: "u4.poly-geometry.classify", difficulty: 2 } },
    { id: "u4-d5-cp5", afterSection: "solve-for-x", question: { templateId: "u4.poly-geometry.solve", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Writing $(x-3)^2=x^2-9$ or $x^2+9$.",
      why: "The square of a binomial is the binomial times itself, which creates a middle term $-6x$.",
      fix: "Always write $(x-3)(x-3)$ and multiply, or use $(a-b)^2=a^2-2ab+b^2$.",
      id: "distribution",
    },
    {
      mistake: "Distributing only the first term, as in $(4x^2+4x+1)(6x)=24x^3+4x+1$.",
      why: "The factor must multiply EVERY term inside the parentheses.",
      fix: "Draw an arrow from the outside factor to each term, and count that you have the same number of terms.",
      id: "distribution",
    },
    {
      mistake: "Subtracting a polynomial without changing all its signs, such as $(x^2+10x+25)-(x^2-2x+1)=x^2+10x+25-x^2-2x+1$.",
      why: "The minus sign belongs to every term in the parentheses, so $-(-2x)=+2x$ and $-(1)=-1$.",
      fix: "Rewrite with parentheses and flip each sign deliberately before combining.",
      id: "sign-error",
    },
    {
      mistake: "Forgetting the $\\tfrac12$ in a triangle's area, or using only $l+w$ for a rectangle's perimeter.",
      why: "A triangle is half of a rectangle, and a rectangle's perimeter has two lengths and two widths.",
      fix: "Write the formula before substituting: $A=\\tfrac12bh$ and $P=2l+2w$.",
      id: "formula-confusion",
    },
    {
      mistake: "Combining unlike terms (adding $x^2$ and $x$), or dropping $\\pi$, or putting $\\pi$ into the exponent.",
      why: "$x^2$ and $x$ are different powers. $\\pi$ is just a constant coefficient.",
      fix: "Combine only terms with the exact same variable part, and write $\\pi$ in front of each $x$-term.",
    },
    {
      mistake: "Confusing the degree of a polynomial with its number of terms when classifying.",
      why: "$3x^2-2x-8$ is degree $2$ (quadratic) and has three terms (trinomial). They are separate labels.",
      fix: "Simplify first, find the highest exponent for the degree, then count the terms.",
    },
  ],
  practice: {
    templateIds: [
      "u4.poly-geometry.area-perimeter",
      "u4.poly-geometry.solid",
      "u4.poly-geometry.solve",
      "u4.poly-geometry.classify",
      "u4.slant-height.solve",
      "f.pythagorean.missing-side",
    ],
  },
  mastery: {
    templateIds: ["u4.poly-geometry.area-perimeter", "u4.poly-geometry.solid", "u4.poly-geometry.solve", "u4.poly-geometry.classify"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade always writes the formula first ($A=\\tfrac12bh$, $V=lwh$), substitutes with parentheses, and then multiplies using distribution or FOIL one row at a time. Final answers are boxed and written in descending degree, and $\\pi$ stays as a coefficient. For Level 3 perimeters he circles the sum of the like terms, and for \"missing side\" problems he subtracts the known sides from the given perimeter. He uses $P=2l+2w$ with $w$ expressed in terms of $l$ when needed.\n\nThe homework set (the file is named \"Unit 4 Day 4 Geometry Formulas in Polynomials\") includes classification (\"quadratic trinomial\", \"cubic polynomial of 4 terms\"), shaded regions, surface area and volume of boxes, and $c^2$ from the Pythagorean theorem with polynomial legs. The review packet asks for the surface area of a sphere with $r=2x-3$ (answer $16\\pi x^2-48\\pi x+36\\pi$), a cylinder with $r=x-2$ and $h=x+1$, and the volume of a cube with side $x-6$ (answer $x^3-18x^2+108x-216$).",
  corrections: [
    {
      source: "Unit 4 Day 4 Geometry Formulas in Polynomials HW key (u4d5key.pdf), page 1 (#3)",
      issue: "The question asks for the classification and degree of the DIFFERENCE IN PERIMETER of squares with sides $7s$ and $s^2+10s$, but the key computes the difference in AREAS ($s^4+20s^3+51s^2$).",
      correction: "Perimeter difference: $4(s^2+10s)-4(7s)=4s^2+12s$, a quadratic binomial.",
    },
    {
      source: "u4d5key.pdf, page 1 (#6)",
      issue: "A rectangle with sides $10y+2$ and $7y-9$ is given the perimeter $28y-14$.",
      correction: "$P=2(10y+2)+2(7y-9)=34y-14$. The area $70y^2-76y-18$ in the key is correct.",
    },
    {
      source: "u4d5key.pdf, page 2 (#8)",
      issue: "The volume of the box $(s+4)(2s-1)(4s+3)$ shows a $35s^2$ term.",
      correction: "$V=8s^3+34s^2+5s-12$.",
    },
    {
      source: "u4d5key.pdf, page 2 (#9)",
      issue: "The shaded area $\\tfrac12(2s)(s+10)-\\tfrac12(s)(s+1)$ is simplified with a minus sign on the $s$ term in the final answer, although the line before is right.",
      correction: "$A=\\tfrac12s^2+\\tfrac{19}{2}s$.",
    },
    {
      source: "u4d5key.pdf, page 1 (#5)",
      issue: "Two right triangles are drawn with legs and hypotenuse such as $3x+1$, $6x+2$, $8x-2$. These do not satisfy $a^2+b^2=c^2$ for all $x$, so they are not really right triangles, and in the second triangle the key's area uses the side labelled $8x+2$ as a base although the right angle is between $9x+3$ and $5x-4$.",
      correction: "Treat these as formal practice of adding and multiplying expressions. If $9x+3$ and $5x-4$ are the legs, then $A=\\tfrac12(9x+3)(5x-4)=\\tfrac{45x^2-21x-12}{2}$.",
    },
    {
      source: "Unit 4 Review Packet Key A.pdf, page 4 (#10c)",
      issue: "The volume of a cube with side $x-6$ ends in $+216$.",
      correction: "$(x-6)^3=x^3-18x^2+108x-216$. The Hints file has the correct $-216$.",
    },
  ],
};
