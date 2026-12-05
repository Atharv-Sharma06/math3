import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d4-practice",
  objectives: [
    "I can solve like-base exponential and logarithmic equations fluently, including rewriting bases and checking for extraneous roots.",
    "I can find the inverse of an exponential or log function and give the domain and range of both.",
    "I can rewrite a log with change of base and evaluate it to three decimal places.",
    "I can choose the right method for a mixed exponential or log equation and round correctly.",
  ],
  intuition:
    "Day 4 is the quiz review, so the skill being practiced is choosing the method. Look at the equation and ask one question: can I write both sides with the same base? If yes, set the exponents (or arguments) equal. If not, isolate the exponential or log, rewrite in the other form, and use change of base. Then, for logs, always check.",
  vocabulary: [
    { term: "Like-base method", definition: "Write both sides as powers of the same base (or as the same log) and set the exponents (or arguments) equal. No calculator needed." },
    { term: "Isolate-and-rewrite method", definition: "Get the exponential or log alone, rewrite it in the other form and finish with change of base on a calculator." },
    { term: "Extraneous root", definition: "A solution of the algebra that fails the original equation because a log argument or base would be negative." },
  ],
  formulaIds: ["u3.one-to-one-exp", "u3.one-to-one-log", "u3.inverse-exponential", "u3.inverse-log", "u3.change-of-base", "u3.log-domain"],
  sections: [
    {
      id: "choose-method",
      title: "Step one: choose the method",
      body:
        "Before writing anything, scan the equation. Same base (or easily made the same) means like-base. A number that is not a neat power means isolate, rewrite and use change of base. A log with a variable inside means rewrite as an exponential and check.\n\nThe table collects the decision.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["What you see", "Method", "Finish"],
          rows: [
            ["$2^{3x}\\cdot4^{x-2}=8^{x+1}$", "Rewrite to base 2, add exponents", "Set exponents equal"],
            ["$3\\cdot2^{x+1}-5=40$", "Isolate $2^{x+1}$, rewrite", "Change of base, round"],
            ["$\\ln(x^2-3x)=\\ln(x+12)$", "Drop the logs", "Solve, then CHECK"],
            ["$3\\log_2(5-2x)+4=13$", "Isolate the log, rewrite", "Solve, then CHECK"],
          ],
        },
        caption: "Same method in each row, different surface.",
      },
    },
    {
      id: "inverse-pattern",
      title: "Inverses: the pattern for f(x) = log_b(x - h) + k",
      body:
        "For a shifted log the inverse is an exponential: $f(x)=\\log_b(x-h)+k$ gives $f^{-1}(x)=b^{\\,x-k}+h$. The outside shift $k$ is subtracted inside the exponent and the inside shift $h$ is added at the end. With a coefficient, divide the whole $x-k$ by it first.\n\nDomain and range swap. For $\\log_b(x-h)+k$ the domain is $(h,\\infty)$ and the range is all reals, so the inverse has domain all reals and range $(h,\\infty)$.",
      visual: { kind: "inverse-visualizer", props: { preset: "exp" }, caption: "Reflect across the dashed line $y=x$. The asymptote of one becomes the asymptote of the other." },
    },
    {
      id: "change-of-base-check",
      title: "Change of base and the three-decimal habit",
      body:
        "The quiz key rounds to **three decimal places**. Use $\\log_b a=\\dfrac{\\log a}{\\log b}$ and type it in one line with parentheses. Some change-of-base problems are exact: $\\log_4 1024$ is exactly 5, because $4^5=1024$, so your calculator should show 5. When it does, you know the setup is right.\n\nKeep every digit until the end, then round once.",
    },
    {
      id: "check-habit",
      title: "The CHECK habit for logs",
      body:
        "Any equation with a variable inside a log or in a log's base needs a check. Substitute each candidate into the ORIGINAL equation and ask two things: is every argument positive, and is the base positive and not 1? One failure means that root is extraneous.\n\nMark rejected roots with an X and a note such as \"no negative\", exactly as the answer key does.",
      callout: { tone: "tip", text: "If you find two roots for a log equation and both pass, you still must test both. Negative roots can pass when the argument is a quadratic like $x^2+6x$." },
    },
  ],
  examples: [
    {
      id: "e1-like",
      title: "Like bases with three different bases",
      difficulty: 2,
      problem: "Solve $2^{3x}\\cdot4^{x-2}=8^{x+1}$.",
      steps: [
        { text: "All three bases are powers of 2: $4=2^2$ and $8=2^3$.", math: "2^{3x}\\cdot(2^2)^{x-2}=(2^3)^{x+1}" },
        { text: "Multiply exponents across the parentheses.", math: "2^{3x}\\cdot2^{2x-4}=2^{3x+3}" },
        { text: "Multiply same-base powers by adding exponents.", math: "2^{5x-4}=2^{3x+3}" },
        { text: "Set the exponents equal and solve.", math: "5x-4=3x+3\\;\\Rightarrow\\;2x=7\\;\\Rightarrow\\;x=\\tfrac72" },
      ],
      answer: "$x=\\dfrac72$",
    },
    {
      id: "e2-cob",
      title: "Change of base that evaluates exactly",
      difficulty: 2,
      problem: "Use change of base to evaluate $\\log_4 1024$. Does the result agree with the exponential form?",
      steps: [
        { text: "Write the formula with the argument on top.", math: "\\log_4 1024=\\dfrac{\\log 1024}{\\log 4}" },
        { text: "Evaluate each log and divide.", math: "\\dfrac{3.0103}{0.6021}=5.000" },
        { text: "Verify in exponential form: $4^{5}=4\\cdot4\\cdot4\\cdot4\\cdot4=1024$.", math: "4^5=1024\\ \\checkmark" },
      ],
      answer: "$\\log_4 1024=5$",
    },
    {
      id: "e3-unlike",
      title: "Unlike bases to three decimals",
      difficulty: 3,
      problem: "Solve $3\\cdot2^{x+1}-5=40$. Round to three decimal places.",
      steps: [
        { text: "Add 5 to both sides, then divide by 3 to isolate the exponential.", math: "3\\cdot2^{x+1}=45\\;\\Rightarrow\\;2^{x+1}=15" },
        { text: "Rewrite in log form.", math: "x+1=\\log_2 15" },
        { text: "Use change of base.", math: "x+1=\\dfrac{\\log 15}{\\log 2}\\approx3.9069" },
        { text: "Subtract 1 from the unrounded value.", math: "x\\approx2.907" },
        { text: "Check: $2^{2.907+1}=2^{3.907}\\approx15$ and $3(15)-5=40$.", math: "40\\ \\checkmark" },
      ],
      answer: "$x\\approx2.907$",
    },
    {
      id: "e4-inverse",
      title: "Inverse of a scaled natural log with domain and range",
      difficulty: 3,
      problem: "Find $f^{-1}(x)$ for $f(x)=5\\ln(x+2)-3$. State the domain and range of $f$ and $f^{-1}$.",
      steps: [
        { text: "Swap $x$ and $y$.", math: "x=5\\ln(y+2)-3" },
        { text: "Add 3, then divide by 5 to isolate the log.", math: "\\dfrac{x+3}{5}=\\ln(y+2)" },
        { text: "Rewrite with base $e$: $\\ln$ undoes $e^{(\\ldots)}$.", math: "y+2=e^{(x+3)/5}" },
        { text: "Subtract 2.", math: "f^{-1}(x)=e^{(x+3)/5}-2" },
        { text: "Domain of $f$ needs $x+2>0$. Swap domain and range for the inverse.", math: "f:\\ D=(-2,\\infty),\\ R=\\mathbb{R};\\quad f^{-1}:\\ D=\\mathbb{R},\\ R=(-2,\\infty)" },
      ],
      answer: "$f^{-1}(x)=e^{(x+3)/5}-2$; $f$: $D=(-2,\\infty)$, $R=\\mathbb{R}$; $f^{-1}$: $D=\\mathbb{R}$, $R=(-2,\\infty)$.",
    },
    {
      id: "e5-log-coef",
      title: "A coefficient and a negative inside coefficient",
      difficulty: 4,
      problem: "Solve $3\\log_2(5-2x)+4=13$ and check.",
      steps: [
        { text: "Isolate the log: subtract 4, then divide by 3.", math: "3\\log_2(5-2x)=9\\;\\Rightarrow\\;\\log_2(5-2x)=3" },
        { text: "Rewrite in exponential form.", math: "5-2x=2^3=8" },
        { text: "Solve the linear equation. Dividing by $-2$ flips the sign of the right side.", math: "-2x=3\\;\\Rightarrow\\;x=-\\tfrac32" },
        { text: "Check in the ORIGINAL: the argument is $5-2(-\\tfrac32)=8>0$, and $3\\log_2 8+4=3(3)+4=13$.", math: "13=13\\ \\checkmark" },
      ],
      answer: "$x=-\\dfrac32$",
    },
  ],
  checkpoints: [
    { id: "cp-same", afterSection: "choose-method", question: { templateId: "u3.like-bases.rewrite-base", difficulty: 2 } },
    { id: "cp-inverse", afterSection: "inverse-pattern", question: { templateId: "u3.exp-log-inverse.inverse-log", difficulty: 2 } },
    {
      id: "cp-exact-cob",
      afterSection: "change-of-base-check",
      question: {
        prompt: "Use change of base to evaluate $\\log_5 3125$. What whole number do you get?",
        answer: { kind: "numeric", value: 5 },
        answerDisplay: "5",
        hints: ["Compute $\\log(3125)/\\log(5)$.", "Check by multiplying five 5s: $5\\cdot5\\cdot5\\cdot5\\cdot5$."],
        solution: [
          { text: "Apply change of base.", math: "\\log_5 3125=\\dfrac{\\log 3125}{\\log 5}=\\dfrac{3.4949}{0.6990}=5" },
          { text: "Verify: $5^5=3125$.", math: "5^5=3125" },
        ],
      },
    },
    { id: "cp-check", afterSection: "check-habit", question: { templateId: "u3.solve-log.extraneous", difficulty: 3 } },
    { id: "cp-iso", afterSection: "check-habit", question: { templateId: "u3.solve-exp.isolate", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: "For $f(x)=\\log_b(x-h)+k$, writing the inverse as $b^{x+k}-h$.",
      why: "The inverse undoes operations in reverse. Since $k$ was added last, it is subtracted first inside the exponent. And $h$ was subtracted inside the log, so it is added at the end.",
      fix: "Swap, then isolate: subtract $k$ first, rewrite, then add $h$. Verify with a point.",
      id: "inverse-procedure",
    },
    {
      mistake: "Keeping the original domain and range for the inverse.",
      why: "The domain of $f^{-1}$ is the range of $f$ and the range of $f^{-1}$ is the domain of $f$.",
      fix: "Write both for $f$, then swap them. List $D$ and $R$ of $f$ first, as the key does.",
      id: "domain-restriction",
    },
    {
      mistake: "Leaving $7\\ln(x+2)$ or $\\tfrac14\\log_3(x)$ with its coefficient attached and taking $e^{(\\ldots)}$ of the whole thing.",
      why: "The coefficient multiplies the log, so rewriting before dividing it away puts the coefficient in the wrong place.",
      fix: "Isolate the log (divide by the coefficient) first. Then rewrite.",
    },
    {
      mistake: "Keeping a root that makes an argument negative, like $x=-8$ in $\\log(x+3)=\\log(2x+11)$, which solves $x+3=2x+11$ but makes both arguments negative.",
      why: "Algebra does not know about the domain restriction of logs.",
      fix: "Substitute every root into the original equation and test every argument.",
      id: "extraneous-solution",
    },
    {
      mistake: "Rounding to the wrong place, such as giving two decimals when the quiz asks for three.",
      why: "The key marks to three decimals, and intermediate rounding makes the last digit unreliable.",
      fix: "Read the rounding instruction, keep full precision until the end and round once.",
      id: "rounding",
    },
  ],
  practice: {
    templateIds: [
      "u3.like-bases.same-base",
      "u3.like-bases.rewrite-base",
      "u3.like-bases.log-same",
      "u3.exp-log-inverse.inverse-exp",
      "u3.exp-log-inverse.inverse-log",
      "u3.exp-log-inverse.domain-range",
      "u3.change-of-base.evaluate",
      "u3.change-of-base.chain",
      "u3.solve-exp.isolate",
      "u3.solve-exp.unlike-bases",
      "u3.solve-log.single-log",
      "u3.solve-log.extraneous",
      "u3.solve-log.natural",
    ],
  },
  mastery: {
    templateIds: [
      "u3.like-bases.rewrite-base",
      "u3.like-bases.log-same",
      "u3.exp-log-inverse.inverse-exp",
      "u3.exp-log-inverse.inverse-log",
      "u3.solve-exp.exists-or-not",
      "u3.exp-log-inverse.domain-range",
    ],
    count: 5,
    difficulties: [2, 3, 4],
  },
  teacherNotes:
    "Day 4 is the quiz review. Questions 1 to 7 are like-base exponential equations (bases 8, 3, 4, a product of two powers equal to 36, a power equal to 1, a unit fraction and a base-3 times base-9 product equal to 81). Questions 8 to 11 are log like-base equations with an extraneous-root check. Questions 12 to 15 ask for the inverse and the domain and range of a scaled base-6 exponential, a shifted base-5 log, a natural log with a leading 7 and a base-$e$ exponential. Questions 16 and 17 are change-of-base evaluations whose answers are whole numbers (2 and 5). Question 18 is a set of ten mixed equations with the target answers given, and students show steps for credit and round to three decimals.\n\nIn the key, the inverse lists $D$ and $R$ of $f$ first and then the swapped $D$ and $R$ for $f^{-1}$. A natural-log inverse is written with $e^{(\\ldots)}$. Extraneous roots are labelled with an X and the note \"no negative\".",
};
