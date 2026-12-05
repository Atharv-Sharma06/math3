import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d2-solving-exp-log",
  objectives: [
    "I can evaluate common and natural logs on a calculator and use change of base for any other base.",
    "I can solve an exponential equation with unlike bases by isolating the exponential, rewriting in log form and using change of base.",
    "I can solve a logarithmic equation by isolating the log, rewriting in exponential form and solving.",
    "I can check every log-equation answer in the ORIGINAL equation and reject extraneous solutions (negative argument or invalid base).",
    "I can round calculator answers correctly, keeping full precision until the last step.",
  ],
  intuition:
    "To solve for a variable that is stuck in an exponent, you need the one tool that can reach it: a logarithm. To solve for a variable inside a log, you need the opposite tool: an exponential. Either way the plan is the same, isolate the exp or log piece, rewrite it in the other form, and finish with ordinary algebra. Log equations also come with a safety check, because you can never take the log of a negative number.",
  vocabulary: [
    { term: "Change of base", definition: "$\\log_b a=\\dfrac{\\log a}{\\log b}$ for $a>0$, $b>0$, $b\\neq1$ (if $b=1$ the denominator would be 0). It lets a calculator with only $\\log$ and $\\ln$ buttons evaluate a log of any base." },
    { term: "Isolate", definition: "Use inverse operations to get the exponential or log term alone on one side, before rewriting." },
    { term: "Extraneous solution", definition: "A value that comes out of correct algebra but fails in the original equation, for example because it makes a log argument or a base negative." },
    { term: "Natural logarithm", definition: "$\\ln x=\\log_e x$. Use it to undo $e^{(\\ldots)}$." },
  ],
  formulaIds: ["u3.change-of-base", "u3.log-definition", "u3.log-identities", "u3.power-rule"],
  sections: [
    {
      id: "calculator-logs",
      title: "Common and natural logs on a calculator",
      body:
        "The $\\log$ button is base 10 and the $\\ln$ button is base $e$. A power of ten is easy: $\\log 1000=3$. A non-power such as $\\log 350$ lands between 2 and 3 because $100<350<1000$, and the calculator gives about $2.544$.\n\nAlways type the parentheses: $\\log(350)$, not $\\log 350$ followed by more keys.",
    },
    {
      id: "change-of-base",
      title: "Any other base: change of base",
      body:
        "If the base is not 10 or $e$, divide two calculator logs: $\\log_b a=\\dfrac{\\log a}{\\log b}$. The argument goes on top, the base on the bottom. You may use $\\ln$ on both lines instead of $\\log$, and the answer is identical.\n\nThe check is built in: $\\log_3 27=\\dfrac{\\log 27}{\\log 3}=\\dfrac{1.4314}{0.4771}=3$. Type it as $\\log(27)/\\log(3)$ with parentheses.",
      callout: { tone: "warning", text: "A flipped fraction is the classic error. $\\log_2 8=\\dfrac{\\log 8}{\\log 2}=3$. The flip, $\\dfrac{\\log 2}{\\log 8}=\\tfrac13$, answers the wrong question." },
    },
    {
      id: "solve-exponential",
      title: "Solving exponential equations",
      body:
        "Four steps: (1) isolate the base and exponent, (2) rewrite in log form, (3) use change of base if needed, (4) solve for the variable.\n\nIsolate first. In $4\\cdot7^{x}-6=50$, add 6 and divide by 4 to get $7^x=14$. Only then can you write $x=\\log_7 14\\approx1.356$. A term added to the exponential is subtracted off before anything else; you cannot merge $2+4^u$ into a base-6 power.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-1, 4],
          y: [-2, 35],
          curves: [{ kind: "fn", expr: "5^x+2", domain: [-1, 2.3], tone: "accent", label: "y = 5^x + 2" }],
          hlines: [{ y: 30, tone: "danger", label: "y = 30" }],
          points: [{ x: 2.0704, y: 30, label: "x ≈ 2.07", tone: "success" }],
          step: 5,
          caption: "Solving $5^x+2=30$ is asking where the curve meets $y=30$. Algebra: $5^x=28$, so $x=\\log_5 28\\approx2.07$.",
        },
      },
    },
    {
      id: "special-exp-cases",
      title: "Special cases: no solution, two solutions, base e",
      body:
        "An exponential is always positive, so $b^{x}=0$ and $b^{x}=-3$ have **no solution**. If the exponent is squared and the isolated side is 1, use $\\log_b 1=0$: $4^{x^2-9}=1$ means $x^2-9=0$, so $x=\\pm3$.\n\nFor base $e$ use $\\ln$: from $e^{x-2}=9$ take $\\ln$ of both sides, so $x-2=\\ln 9$ and $x=2+\\ln9\\approx4.197$.",
      callout: { tone: "tip", text: "Taking a log of both sides is the same as rewriting in log form. Use whichever feels cleaner, but isolate first either way." },
    },
    {
      id: "solve-log",
      title: "Solving logarithmic equations and checking",
      body:
        "Four steps again: (1) isolate the log, (2) rewrite in exponential form, (3) solve, and (4) **CHECK YOUR ANSWERS**. For $\\log_5(2x+3)=2$ rewrite as $2x+3=5^2=25$, so $x=11$. Check: $2(11)+3=25>0$ and $\\log_5 25=2$.\n\nIf a coefficient multiplies the log, divide it away first: $3\\log_2(5-2x)+4=13$ gives $\\log_2(5-2x)=3$ before you rewrite.",
    },
    {
      id: "extraneous",
      title: "Extraneous roots: variable bases and quadratics",
      body:
        "A log needs a positive argument, and a base must be positive and not 1. When the variable is in the base or the argument, solving can create quadratics with two roots, and one may not survive the check.\n\nExample: $\\log_x(3x+10)=2$ becomes $x^2=3x+10$, so $(x-5)(x+2)=0$. The root $x=-2$ gives a negative base, so reject it. Only $x=5$ works: $\\log_5 25=2$.",
      callout: { tone: "teacher", text: "Mr. Gloade says \"we can't have a log of a negative number or a negative base\" and checks answers by rewriting with change of base, such as $\\log(27)/\\log(3)=3$." },
    },
  ],
  examples: [
    {
      id: "e1-base10",
      title: "Base-10 exponential with a linear exponent",
      difficulty: 1,
      problem: "Solve $10^{2x-1}=350$. Round to the nearest thousandth.",
      steps: [
        { text: "The exponential is already isolated and the base is 10, so rewrite with the common log.", math: "2x-1=\\log 350" },
        { text: "Evaluate the log with full precision.", math: "\\log 350\\approx2.5441" },
        { text: "Solve the linear equation: add 1, then divide by 2.", math: "2x=3.5441\\;\\Rightarrow\\;x=1.7720" },
        { text: "Check by substituting back: $10^{2(1.772)-1}=10^{2.544}\\approx350$.", math: "10^{2.544}\\approx 350\\ \\checkmark" },
      ],
      answer: "$x\\approx1.772$",
    },
    {
      id: "e2-unlike",
      title: "Unlike bases with a constant to clear",
      difficulty: 2,
      problem: "Solve $4\\cdot7^{x}-6=50$. Round to the nearest thousandth.",
      steps: [
        { text: "Isolate $7^x$. Add 6 to both sides first.", math: "4\\cdot7^x=56" },
        { text: "Divide both sides by 4.", math: "7^x=14" },
        { text: "Rewrite in log form. The base 7 stays the base.", math: "x=\\log_7 14" },
        { text: "Use change of base: argument on top, base on the bottom.", math: "x=\\dfrac{\\log 14}{\\log 7}=\\dfrac{1.1461}{0.8451}\\approx1.356" },
        { text: "Sanity check: $7^1=7$ and $7^2=49$, and 14 is between them, so $x$ should be between 1 and 2.", math: "1<1.356<2\\ \\checkmark" },
      ],
      answer: "$x\\approx1.356$",
    },
    {
      id: "e3-variable-base",
      title: "A variable base and an extraneous root",
      difficulty: 3,
      problem: "Solve $\\log_x(3x+10)=2$ and check your answers.",
      steps: [
        { text: "The log is already isolated. Rewrite in exponential form: base $x$, exponent 2, result $3x+10$.", math: "x^2=3x+10" },
        { text: "Move everything to one side and factor.", math: "x^2-3x-10=0\\;\\Rightarrow\\;(x-5)(x+2)=0" },
        { text: "The candidates are $x=5$ and $x=-2$. Check each in the ORIGINAL equation. For $x=-2$ the base would be negative, which is not allowed.", math: "x=-2\\ \\times" },
        { text: "For $x=5$: base 5 is valid, the argument is $3(5)+10=25>0$, and $\\log_5 25=2$.", math: "\\log_5 25=2\\ \\checkmark" },
      ],
      answer: "$x=5$ only. The root $x=-2$ is extraneous.",
    },
    {
      id: "e4-quadratic-arg",
      title: "A quadratic argument with two valid roots",
      difficulty: 4,
      problem: "Solve $\\log_3(x^2+6x)=3$ and check both roots.",
      steps: [
        { text: "Rewrite in exponential form with base 3.", math: "x^2+6x=3^3=27" },
        { text: "Set the quadratic equal to zero and factor.", math: "x^2+6x-27=0\\;\\Rightarrow\\;(x+9)(x-3)=0" },
        { text: "Test $x=3$: the argument is $9+18=27>0$ and $\\log_3 27=3$.", math: "\\log_3 27=3\\ \\checkmark" },
        { text: "Test $x=-9$: the argument is $81-54=27>0$. Even though $x$ is negative, the argument is positive, so it is allowed.", math: "\\log_3 27=3\\ \\checkmark" },
        { text: "A negative solution is not automatically extraneous. What must be positive is the argument (and the base, if it contains $x$).", math: "x=3\\ \\text{or}\\ x=-9" },
      ],
      answer: "$x=3$ or $x=-9$ (both valid).",
    },
  ],
  checkpoints: [
    {
      id: "cp-cob",
      afterSection: "change-of-base",
      question: {
        prompt: "Evaluate $\\log_3 20$ to the nearest hundredth.",
        answer: { kind: "numeric", value: Math.log(20) / Math.log(3), places: 2 },
        answerDisplay: "2.73",
        hints: ["Change of base: argument on top, base on the bottom.", "Compute $\\log(20)/\\log(3)$ with parentheses."],
        solution: [
          { text: "Apply the formula.", math: "\\log_3 20=\\dfrac{\\log 20}{\\log 3}" },
          { text: "Evaluate: $\\dfrac{1.3010}{0.4771}\\approx2.73$. Check: $3^{2}=9$ and $3^{3}=27$, so the answer should be between 2 and 3.", math: "2.73" },
        ],
        inputHint: "Round to 2 decimal places",
      },
    },
    { id: "cp-solve-exp", afterSection: "solve-exponential", question: { templateId: "u3.solve-exp.isolate", difficulty: 2 } },
    {
      id: "cp-no-solution",
      afterSection: "special-exp-cases",
      question: {
        prompt: "How many real solutions does $3^{x}+5=2$ have?",
        answer: {
          kind: "choice",
          options: [
            { id: "none", label: "None" },
            { id: "one", label: "One, $x=\\log_3(-3)$" },
            { id: "two", label: "Two" },
            { id: "inf", label: "Infinitely many" },
          ],
          correct: "none",
        },
        answerDisplay: "\\text{None}",
        hints: ["Isolate $3^x$ first.", "Can a positive base raised to a real power ever be negative?"],
        solution: [
          { text: "Subtract 5 from both sides.", math: "3^x=-3" },
          { text: "A positive base to any real power is positive, so it can never equal $-3$. There is no solution." },
        ],
      },
    },
    { id: "cp-extraneous", afterSection: "extraneous", question: { templateId: "u3.solve-log.extraneous", difficulty: 3 } },
    { id: "cp-single-log", afterSection: "solve-log", question: { templateId: "u3.solve-log.single-log", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Solving $4\\cdot7^x-6=50$ by writing $x=\\log_7(50)-6$ or taking the log of 50 and 6 separately.",
      why: "The constant and coefficient belong to the exponential's side. Rewriting before isolating attaches them to the wrong place.",
      fix: "Add 6, divide by 4, and only then rewrite $7^x=14$ as $x=\\log_7 14$.",
      id: "inverse-procedure",
    },
    {
      mistake: "Computing $\\log_2 100$ as $\\dfrac{\\log 2}{\\log 100}$, or typing log(100/2).",
      why: "The formula is $\\log_b a=\\dfrac{\\log a}{\\log b}$: argument over base. Without parentheses a calculator may divide in the wrong order.",
      fix: "Write the fraction first, then type log(100)/log(2) with every parenthesis.",
      id: "formula-confusion",
    },
    {
      mistake: "Keeping $x=-2$ in $\\log_x(3x+10)=2$ because \"it solved the quadratic\".",
      why: "A base must be positive and not 1. Algebra after rewriting can introduce roots that break the original log.",
      fix: "After every log equation, write \"check\", substitute into the ORIGINAL, and make sure the base and the argument are positive.",
      id: "extraneous-solution",
    },
    {
      mistake: "Claiming $2^x=-8$ or $10^x=0$ has a solution.",
      why: "$b^x>0$ for every real $x$ when $b>0$. Neither a negative number nor zero is ever an output.",
      fix: "After isolating the exponential, ask whether the other side is positive. If not, write \"no solution\".",
    },
    {
      mistake: "Rounding intermediate decimals (like $\\log 7\\approx0.85$) and ending up off in the hundredths place.",
      why: "Rounding early compounds error, especially when dividing two logs.",
      fix: "Keep every digit your calculator holds and round only the final answer to the requested place (the notes use 3 decimals; the homework asks for hundredths).",
      id: "rounding",
    },
  ],
  practice: {
    templateIds: [
      "u3.log-evaluate.calculator",
      "u3.log-evaluate.between",
      "u3.change-of-base.choose-form",
      "u3.change-of-base.evaluate",
      "u3.change-of-base.chain",
      "u3.solve-exp.isolate",
      "u3.solve-exp.squared-exponent",
      "u3.solve-exp.exists-or-not",
      "u3.solve-exp.unlike-bases",
      "u3.solve-log.single-log",
      "u3.solve-log.extraneous",
      "u3.solve-log.variable-base",
      "u3.solve-log.quadratic-argument",
      "u3.solve-log.natural",
    ],
  },
  mastery: {
    templateIds: [
      "u3.change-of-base.evaluate",
      "u3.solve-exp.isolate",
      "u3.solve-exp.exists-or-not",
      "u3.solve-log.single-log",
      "u3.log-evaluate.calculator",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade defines the common log (base 10) and uses change of base for anything else. His exponential steps are boxed: (1) isolate base and exponent, (2) rewrite in logarithmic form, (3) apply change of base if needed, (4) solve. For logs: (1) isolate the log, (2) rewrite in exponential form, (3) solve, (4) CHECK YOUR ANSWERS, with the last step written in capitals. He checks by substituting into the original equation and evaluating with change of base. Intermediate decimals are kept to three places in the notes and the final answer is boxed. Homework asks for the nearest hundredth.\n\nHis examples include a squared exponent where the isolated side is 1 (using $\\log_b 1=0$ and getting $\\pm$ answers), a natural-base equation solved with $\\ln$, a variable-base log with one rejected root, and a quadratic-argument log where both roots are valid.",
  corrections: [
    {
      source: "Your study guide — Unit 3, Log rules table and Expand example",
      issue: "The log rules and the expand example do not say the arguments must be positive.",
      correction: "The product and quotient rules need positive arguments and a base $c>0$, $c\\ne1$. $\\log(x^2)=2\\log x$ needs $x>0$ (in general $\\log x^2=2\\log|x|$), and $b^{\\log_b x}=x$ holds for $x>0$. Check every solution in the original equation.",
    },
    {
      source: "Your study guide — Unit 3, Log rules table",
      issue: "The guide's table leans on the product and quotient rules.",
      correction: "Mr. Gloade's Unit 3 notes use the power rule and solving. Learn those first; the product and quotient rules are supplemental here.",
    },
    {
      source: "Day 2 Solving Exp and Log Notes key.pdf, p.2, log problem 4 ($\\log_x(2x+8)=2$)",
      issue: "After $x^2=2x+8$ the key writes the next line as $x^2-2x+8=0$.",
      correction: "It should be $x^2-2x-8=0$. The factoring $(x-4)(x+2)$ that follows in the key is correct, and $x=-2$ is rejected because a base cannot be negative.",
    },
    {
      source: "Day 2 Homework vs. Day 4 Quiz Review keys",
      issue: "Rounding instructions differ: the Day 2 homework asks for the nearest hundredth while the notes and later quiz key use three decimal places.",
      correction: "Follow the rounding instruction written on each problem. When none is given, 3 decimals is the safest choice for practice.",
    },
  ],
};
