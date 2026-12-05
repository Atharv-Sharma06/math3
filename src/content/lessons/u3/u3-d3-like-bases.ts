import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d3-like-bases",
  objectives: [
    "I can solve an exponential equation whose two sides already have the same base by setting the exponents equal.",
    "I can rewrite different bases (such as 9, 27, 4, 16, 243) as powers of a common base and simplify with exponent rules first.",
    "I can solve a logarithmic equation with the same log and base on both sides by setting the arguments equal.",
    "I can check each log-equation answer for positive arguments and reject extraneous roots.",
  ],
  intuition:
    "If two powers of the same base are equal, their exponents must be equal. Each exponent value gives a different answer, so $2^a=2^b$ can only happen when $a=b$. That means you can skip logs and calculators whenever you can write both sides with the same base. Logs work the same way: if $\\log_b M=\\log_b N$, then $M$ and $N$ had to be the same number.",
  vocabulary: [
    { term: "Like (common) base", definition: "The same base on both sides of an equation, such as $3^{x+1}=3^{2x}$. Rewrite 9 as $3^2$ to create one." },
    { term: "One-to-one property", definition: "For $b>0$, $b\\neq1$: $b^m=b^n$ implies $m=n$, and $\\log_b M=\\log_b N$ implies $M=N$ (with $M,N>0$). The teacher calls using it \"cancelling out\" the like bases or logs." },
    { term: "Product rule for exponents", definition: "$b^m\\cdot b^n=b^{m+n}$. You ADD exponents when you multiply powers of the same base." },
    { term: "Power of a power", definition: "$(b^m)^n=b^{mn}$. You multiply exponents here." },
  ],
  formulaIds: ["u3.one-to-one-exp", "u3.one-to-one-log", "u3.log-identities"],
  sections: [
    {
      id: "same-base",
      title: "Same base: set the exponents equal",
      body:
        "The exponential $y=2^x$ climbs steadily and never repeats a height. A horizontal line meets it at most once. So if $2^{3x-1}=2^{x+5}$, the two exponents must match: $3x-1=x+5$, so $x=3$.\n\nThe steps: (1) check that the bases agree, (2) simplify until there is one power on each side, (3) set the exponents equal, (4) solve.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-3, 5],
          y: [-1, 12],
          curves: [{ kind: "fn", expr: "2^x", domain: [-3, 3.6], tone: "accent", label: "y = 2^x" }],
          hlines: [{ y: 8, tone: "muted", label: "y = 8" }],
          points: [{ x: 3, y: 8, label: "(3, 8)", tone: "success" }],
          step: 1,
          caption: "A horizontal line crosses $y=2^x$ only once, so $2^a=2^b$ forces $a=b$.",
        },
      },
    },
    {
      id: "combine",
      title: "Combine products first",
      body:
        "When a side is a product of powers with the same base, ADD the exponents: $2^{x+3}\\cdot2^{2x-1}=2^{3x+2}$. Only after there is a single power on each side do you set the exponents equal.\n\nWatch the operation. Multiplying powers adds exponents; raising a power to a power multiplies them.",
      callout: { tone: "tip", text: "Write each side as one power, say a base $b$ to a bracketed exponent, then draw the equals sign between the exponents." },
    },
    {
      id: "rewrite-bases",
      title: "Different bases: rewrite as powers of a common base",
      body:
        "If the bases differ, look for a base they both come from. 4, 8 and 16 are powers of 2. 9, 27 and 243 are powers of 3. Rewrite each base and multiply the new exponent across the **whole** exponent: $9^{u}=(3^2)^{u}=3^{2u}$.\n\nFractions and roots rewrite too: $\\tfrac1{10}=10^{-1}$, $\\sqrt[3]{x}=x^{1/3}$.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Common base", "Powers to recognize"],
          rows: [
            ["2", "$4=2^2,\\ 8=2^3,\\ 16=2^4,\\ 32=2^5,\\ 64=2^6,\\ \\tfrac12=2^{-1}$"],
            ["3", "$9=3^2,\\ 27=3^3,\\ 81=3^4,\\ 243=3^5,\\ \\tfrac13=3^{-1}$"],
            ["5", "$25=5^2,\\ 125=5^3,\\ 625=5^4,\\ \\tfrac15=5^{-1}$"],
            ["10", "$100=10^2,\\ 1000=10^3,\\ 0.1=10^{-1}$"],
          ],
        },
        caption: "Memorize these. Spotting the common base is half the problem.",
      },
    },
    {
      id: "special-ones",
      title: "A power equal to 1 and other disguises",
      body:
        "A \"1\" on one side is not a dead end: $1=b^0$ for every base. So $5^{x-4}=1$ means $x-4=0$, and $x=4$. A solution of 0 is fine.\n\nTo identify the common base without solving, ask which small number all the bases are powers of. For $8$, $2$ and $32$ it is 2; for $9$, $3$ and $243$ it is 3.",
    },
    {
      id: "log-like-base",
      title: "Same log on both sides: set the arguments equal",
      body:
        "If $\\log_7(2x+3)=\\log_7(x^2-12)$, the logs cancel and the insides are equal: $2x+3=x^2-12$. Solve, then **check**: each solution must make both arguments positive.\n\nFor $\\ln$ of a rational expression, cross-multiply after dropping the logs, then check in the original.",
      callout: { tone: "warning", text: "Do not skip the check. A root can solve the algebra and still give a log of a negative number." },
    },
  ],
  examples: [
    {
      id: "e1-same",
      title: "Same base, set exponents equal",
      difficulty: 1,
      problem: "Solve $5^{3x-4}=5^{x+6}$.",
      steps: [
        { text: "Both sides are powers of 5, so the exponents must be equal.", math: "3x-4=x+6" },
        { text: "Subtract $x$ from both sides and add 4.", math: "2x=10" },
        { text: "Divide by 2.", math: "x=5" },
        { text: "Check: $5^{3(5)-4}=5^{11}$ and $5^{5+6}=5^{11}$.", math: "5^{11}=5^{11}\\ \\checkmark" },
      ],
      answer: "$x=5$",
    },
    {
      id: "e2-product",
      title: "A product of same-base powers",
      difficulty: 2,
      problem: "Solve $2^{x+3}\\cdot2^{2x-1}=2^{11}$.",
      steps: [
        { text: "Same base on the left, multiplied, so add the exponents.", math: "2^{(x+3)+(2x-1)}=2^{11}\\;\\Rightarrow\\;2^{3x+2}=2^{11}" },
        { text: "One power on each side. Set exponents equal.", math: "3x+2=11" },
        { text: "Solve.", math: "3x=9\\;\\Rightarrow\\;x=3" },
        { text: "Check: $2^{6}\\cdot2^{5}=2^{11}$.", math: "64\\cdot32=2048=2^{11}\\ \\checkmark" },
      ],
      answer: "$x=3$",
    },
    {
      id: "e3-rewrite",
      title: "Rewrite 9 and 27 as powers of 3",
      difficulty: 3,
      problem: "Solve $9^{x+1}=27^{2x-3}$.",
      steps: [
        { text: "Both 9 and 27 are powers of 3: $9=3^2$ and $27=3^3$.", math: "(3^2)^{x+1}=(3^3)^{2x-3}" },
        { text: "Multiply each new exponent across the whole exponent (power of a power).", math: "3^{2x+2}=3^{6x-9}" },
        { text: "Set exponents equal.", math: "2x+2=6x-9" },
        { text: "Collect: $11=4x$.", math: "x=\\dfrac{11}{4}" },
        { text: "Check: left exponent $2(\\tfrac{11}{4})+2=\\tfrac{15}{2}$; right exponent $6(\\tfrac{11}{4})-9=\\tfrac{15}{2}$.", math: "\\tfrac{15}{2}=\\tfrac{15}{2}\\ \\checkmark" },
      ],
      answer: "$x=\\dfrac{11}{4}$",
    },
    {
      id: "e4-log-extraneous",
      title: "Same log on both sides with an extraneous root",
      difficulty: 4,
      problem: "Solve $\\log_7(2x+3)=\\log_7(x^2-12)$.",
      steps: [
        { text: "Same log and base on both sides, so the arguments are equal.", math: "2x+3=x^2-12" },
        { text: "Move everything to one side and factor.", math: "x^2-2x-15=0\\;\\Rightarrow\\;(x-5)(x+3)=0" },
        { text: "Check $x=5$: $2(5)+3=13$ and $5^2-12=13$. Both arguments are positive.", math: "\\log_7 13=\\log_7 13\\ \\checkmark" },
        { text: "Check $x=-3$: $2(-3)+3=-3$. The argument is negative, so $\\log_7(-3)$ does not exist.", math: "x=-3\\ \\times" },
      ],
      answer: "$x=5$ only. $x=-3$ is extraneous.",
    },
    {
      id: "e5-fractions",
      title: "Several bases and a fractional base",
      difficulty: 5,
      problem: "Solve $8^{x+2}\\cdot4^{x-1}=\\left(\\tfrac12\\right)^{x}$.",
      steps: [
        { text: "Choose 2 as the common base: $8=2^3$, $4=2^2$ and $\\tfrac12=2^{-1}$.", math: "(2^3)^{x+2}\\cdot(2^2)^{x-1}=(2^{-1})^{x}" },
        { text: "Multiply each exponent across the whole exponent.", math: "2^{3x+6}\\cdot2^{2x-2}=2^{-x}" },
        { text: "Add exponents on the left, because the product has the same base.", math: "2^{5x+4}=2^{-x}" },
        { text: "Set exponents equal and solve.", math: "5x+4=-x\\;\\Rightarrow\\;6x=-4\\;\\Rightarrow\\;x=-\\tfrac23" },
        { text: "Check: left exponent $5(-\\tfrac23)+4=\\tfrac23$; right exponent $-(-\\tfrac23)=\\tfrac23$.", math: "\\tfrac23=\\tfrac23\\ \\checkmark" },
      ],
      answer: "$x=-\\dfrac{2}{3}$",
    },
  ],
  checkpoints: [
    { id: "cp-identify", afterSection: "same-base", question: { templateId: "u3.like-bases.identify-base", difficulty: 1 } },
    { id: "cp-same", afterSection: "combine", question: { templateId: "u3.like-bases.same-base", difficulty: 2 } },
    {
      id: "cp-rewrite-static",
      afterSection: "rewrite-bases",
      question: {
        prompt: "Solve $4^{x}=32$. (Hint: use base 2.)",
        answer: { kind: "numeric", value: 2.5, exact: "5/2", lowestTerms: true },
        answerDisplay: "\\tfrac52",
        hints: ["Write 4 as $2^2$ and 32 as $2^5$.", "Multiply the exponent: $(2^2)^x=2^{2x}$."],
        solution: [
          { text: "Rewrite in base 2.", math: "(2^2)^x=2^5\\;\\Rightarrow\\;2^{2x}=2^5" },
          { text: "Set the exponents equal.", math: "2x=5\\;\\Rightarrow\\;x=\\tfrac52" },
        ],
        inputHint: "A fraction or decimal",
      },
    },
    { id: "cp-rewrite", afterSection: "special-ones", question: { templateId: "u3.like-bases.rewrite-base", difficulty: 3 } },
    { id: "cp-log-same", afterSection: "log-like-base", question: { templateId: "u3.like-bases.log-same", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "Reading $9^x=27$ as \"$x=3$\" because both numbers contain 3.",
      why: "The one-to-one property needs the SAME base. $9^x=27$ means $3^{2x}=3^3$, so $2x=3$ and $x=\\tfrac32$.",
      fix: "Before setting exponents equal, write both sides as powers of one base.",
      id: "exponent-rules",
    },
    {
      mistake: "Writing $9^{u}=3^{2+u}$ when rewriting a base.",
      why: "The new exponent multiplies the whole exponent: $(3^2)^u=3^{2u}$. Adding would be the product rule, a different situation.",
      fix: "After rewriting a base, put the old exponent in parentheses and distribute the multiplication over it, as in $3^{2(x+1)}$.",
      id: "exponent-rules",
    },
    {
      mistake: "Multiplying the exponents in $2^{x+3}\\cdot2^{2x-1}$ to get $2^{(x+3)(2x-1)}$.",
      why: "Multiplying powers of the same base ADDS exponents. Multiplying exponents is for a power of a power.",
      fix: "Ask: am I multiplying two powers (add) or raising a power to a power (multiply)?",
      id: "exponent-rules",
    },
    {
      mistake: "Saying $5^{x-4}=1$ has no solution.",
      why: "$1=5^0$ for any base, so the equation is $x-4=0$ and $x=4$. The answer 0 or any exponent that makes the power 1 is perfectly valid.",
      fix: "Rewrite 1 as $b^0$ and set the exponent equal to 0.",
      id: "missed-solution",
    },
    {
      mistake: "Keeping every root of $\\log_7(2x+3)=\\log_7(x^2-12)$.",
      why: "A root that makes an argument negative is extraneous, because the original equation asks for a log of a negative number.",
      fix: "Always write \"check\" and test the original arguments.",
      id: "extraneous-solution",
    },
    {
      mistake: "Dropping the log on one side only, or distributing a log over addition: $\\log(2x+3)=\\log 2x+\\log 3$.",
      why: "There is no rule for the log of a sum. You can drop logs only when a single log with the same base stands alone on each side.",
      fix: "Make each side one log with the same base, then set the arguments equal.",
      id: "log-rules",
    },
  ],
  practice: {
    templateIds: [
      "u3.like-bases.identify-base",
      "u3.like-bases.same-base",
      "u3.like-bases.rewrite-base",
      "u3.like-bases.log-same",
      "u3.solve-exp.isolate",
      "u3.solve-log.single-log",
    ],
  },
  mastery: {
    templateIds: ["u3.like-bases.same-base", "u3.like-bases.rewrite-base", "u3.like-bases.log-same", "u3.solve-log.single-log"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade's exponential steps are: (1) check whether the bases are the same, otherwise rewrite them; (2) simplify the exponents with the product rule until there is one power on each side; (3) \"cancel out\" the like bases and set the powers equal; (4) solve. He uses the phrase \"cancel out\", which is the one-to-one property in disguise. His rewriting examples include 9 and 3, 243 as $3^5$, $\\tfrac1{10}=10^{-1}$ and 16 with 4 as powers of 2.\n\nFor logs: (1) cancel the logs and like bases and set the insides equal, (2) solve, (3) check. He writes \"check\" and substitutes into both sides to show both arguments are positive. The ln of a rational expression is solved by cross-multiplying, and the solution is checked in the original expression.",
  supplemental: [
    {
      title: "Why \"cancelling\" like bases is legal",
      body:
        "The function $y=b^x$ (for $b>0,\\ b\\neq1$) is either always increasing or always decreasing, so each output comes from exactly one input. That is the one-to-one property: if $b^m=b^n$ then $m=n$. The same holds for $y=\\log_b x$, which is why $\\log_b M=\\log_b N$ forces $M=N$. What \"cancel\" really means is \"apply the inverse function to both sides\".",
      reason: "The teacher's notes use the phrase \"cancel out\" without explaining why it works; this fills the formal one-to-one justification gap.",
    },
  ],
};
