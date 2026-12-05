import type { LessonContent } from "@/lib/content/types";

export const content: LessonContent = {
  lessonId: "u3-d1-exp-log-inverses",
  objectives: [
    "I can explain a logarithm as the answer to \"what power of the base gives this number?\" and evaluate simple logs without a calculator.",
    "I can rewrite an exponential equation as a logarithmic equation and back again, keeping track of the base.",
    "I can explain why $y=b^x$ and $y=\\log_b x$ are inverses, sketch both, and say how their domains, ranges and asymptotes swap.",
    "I can find the inverse of an exponential or logarithmic function by swapping $x$ and $y$, isolating the exp or log piece, and rewriting.",
    "I can state the domain and range of a function and of its inverse, and say when an inverse is not a function.",
  ],
  intuition:
    "An exponent answers \"what do I get if I multiply the base this many times?\". A logarithm asks the question backwards: \"how many times must I multiply the base to get this number?\". Doubling from 1 to 8 takes 3 doublings, so $\\log_2 8=3$. Because the two ideas undo each other, $b^x$ and $\\log_b x$ are inverse functions, and their graphs are mirror images across the line $y=x$.",
  vocabulary: [
    { term: "Logarithm", definition: "The exponent you need on a base to get a given number. $\\log_b x=y$ means $b^y=x$." },
    { term: "Base", definition: "The number being multiplied repeatedly in $b^y$. It stays the base when you switch between exponential and log form." },
    { term: "Argument", definition: "The number you take the log of, the $x$ in $\\log_b x$. It must be positive." },
    { term: "Common log", definition: "A log with base 10. We write $\\log x$ for $\\log_{10}x$." },
    { term: "Natural log", definition: "A log with base $e\\approx2.718$, written $\\ln x$. It undoes $e^x$." },
    { term: "Inverse function", definition: "A function that undoes another: $f^{-1}(f(x))=x$. Its graph is the reflection of $f$ across $y=x$, and domain and range swap." },
    { term: "Asymptote", definition: "A line a graph gets closer and closer to without touching. $y=b^x$ has a horizontal one; $y=\\log_b x$ has a vertical one." },
  ],
  formulaIds: ["u3.log-definition", "u3.log-identities", "u3.inverse-exponential", "u3.inverse-log", "u3.exp-graph-features", "u3.log-domain"],
  sections: [
    {
      id: "what-is-log",
      title: "A log counts how many times you multiply",
      body:
        "How many times must you multiply 2 to reach 8? Three times: $2\\cdot2\\cdot2=8$. How about 16,384? Counting by hand is painful, and that is the problem logarithms solve. We write the count as $\\log_2 8=3$ and read it \"log base 2 of 8 is 3\".\n\nSo a log is just an exponent in disguise. Every time you see $\\log_b x$, think: **b to what power gives x?**",
      visual: { kind: "log-meaning", props: { base: 2 }, caption: "Change the number and watch how many times the base is multiplied. That count is the log." },
    },
    {
      id: "rewrite-forms",
      title: "Rewriting between exponential and log form",
      body:
        "These two sentences say the same thing: $b^{x}=a \\iff \\log_b a = x$. Draw an arc from the base, around the equals sign, to the other side. The base stays the base, the exponent becomes the answer of the log, and the result of the power becomes the argument.\n\nThis rewrite is an essential step for solving equations and for finding inverses, so it needs to feel automatic.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "table",
          headers: ["Exponential form", "Logarithmic form", "Read as"],
          rows: [
            ["$2^{5}=32$", "$\\log_2 32=5$", "2 to the 5th is 32"],
            ["$10^{-3}=0.001$", "$\\log 0.001=-3$", "10 to the -3 is 0.001"],
            ["$7^{0}=1$", "$\\log_7 1=0$", "any base to the 0 is 1"],
            ["$9^{1/2}=3$", "$\\log_9 3=\\tfrac12$", "9 to the 1/2 is 3"],
          ],
        },
        caption: "In every row the base (2, 10, 7, 9) is the same on both sides.",
      },
      callout: { tone: "teacher", text: "Mr. Gloade draws the curved arrow from the base around the \"=\" sign. Do this on paper until you stop needing the arrow." },
    },
    {
      id: "special-values",
      title: "Logs of 1, of fractions and of numbers between 0 and 1",
      body:
        "Three facts save a lot of time. First, $\\log_b 1=0$ for every base, because $b^0=1$. Second, $\\log_b b=1$. Third, a log is **negative only when the argument is between 0 and 1** (with a base bigger than 1). For example $\\log_2\\tfrac18=-3$ because $2^{-3}=\\tfrac18$.\n\nRoots are fractional exponents: $\\log_8 2=\\tfrac13$ because $8^{1/3}=\\sqrt[3]{8}=2$. Do not assume a decimal argument means a negative log: $\\log 20$ is positive, since $20>1$.",
    },
    {
      id: "inverse-idea",
      title: "Exponentials and logs are inverses",
      body:
        "If you start with $x$, raise 2 to that power, then take $\\log_2$, you land back on $x$: $\\log_2(2^x)=x$. Going the other direction, $2^{\\log_2 x}=x$ (for $x>0$, since you can only take the log of a positive number). Each function undoes the other, which is what \"inverse\" means. For base $e$ the pair is $e^x$ and $\\ln x$.\n\nOn a graph, the points swap: $(3,8)$ is on $y=2^x$ and $(8,3)$ is on $y=\\log_2 x$. That makes the graphs mirror images across $y=x$.",
      visual: { kind: "exp-log-explorer", props: { mode: "both" }, caption: "Move the base and compare the exponential with its mirror image. Watch the horizontal asymptote turn into a vertical one." },
      callout: { tone: "note", text: "Here the qualification matters: a function has an inverse FUNCTION only if it is one-to-one (passes the horizontal line test). $2^x$ and $\\log_2 x$ are one-to-one, but $x^2$ is not, so its inverse needs a restricted domain or a $\\pm$." },
    },
    {
      id: "inverse-method",
      title: "Finding an inverse: swap, isolate, rewrite",
      body:
        "To find $f^{-1}$: write $y=f(x)$, swap $x$ and $y$, then **isolate the exponential (or log) piece first**, rewrite in the other form, and finish solving for $y$. Clearing a constant or a coefficient is done by adding, subtracting, multiplying or dividing, not by taking logs of both sides.\n\nThe order matters. Undo the outside operations in reverse order: the last operation done to $f$ is the first one you undo.",
      visual: { kind: "inverse-visualizer", props: { preset: "exp" }, caption: "The inverse of an exponential is a logarithm. Compare a point and its swapped partner." },
    },
    {
      id: "domain-range-swap",
      title: "Domain and range swap, and so do asymptotes",
      body:
        "Whatever the domain and range of $f$ were, $f^{-1}$ has them reversed. If $f(x)=2\\cdot3^{x+1}-4$ has domain $(-\\infty,\\infty)$ and range $(-4,\\infty)$, then $f^{-1}$ has domain $(-4,\\infty)$ and range $(-\\infty,\\infty)$.\n\nThe horizontal asymptote $y=-4$ of $f$ becomes the **vertical** asymptote $x=-4$ of $f^{-1}$. Write the asymptote value with a parenthesis because the graph never reaches it.",
      visual: {
        kind: "diagram",
        diagram: {
          type: "graph",
          x: [-8, 8],
          y: [-8, 8],
          curves: [
            { kind: "fn", expr: "2*3^(x+1)-4", domain: [-8, 1.2], tone: "accent", label: "f" },
            { kind: "fn", expr: "ln((x+4)/2)/ln(3)-1", domain: [-3.99, 8], tone: "secondary", label: "f inverse" },
            { kind: "fn", expr: "x", tone: "muted", dashed: true },
          ],
          hlines: [{ y: -4, tone: "muted" }],
          vlines: [{ x: -4, tone: "muted" }],
          caption: "$f(x)=2\\cdot3^{x+1}-4$ and its inverse, reflected over $y=x$. Asymptotes $y=-4$ and $x=-4$.",
        },
      },
    },
  ],
  examples: [
    {
      id: "e1-evaluate",
      title: "Evaluate logs by asking \"what power?\"",
      difficulty: 1,
      problem: "Evaluate $\\log_3 81$, $\\log_2\\tfrac18$ and $\\log_9 3$.",
      steps: [
        { text: "Turn each log into a question about the base. $\\log_3 81$ asks: 3 to what power is 81?", math: "3^{?}=81" },
        { text: "Multiply 3 until you hit 81: 3, 9, 27, 81. That took four factors.", math: "3^4=81\\;\\Rightarrow\\;\\log_3 81=4" },
        { text: "For $\\log_2\\tfrac18$, a fraction less than 1 means a negative exponent.", math: "2^{-3}=\\tfrac18\\;\\Rightarrow\\;\\log_2\\tfrac18=-3" },
        { text: "For $\\log_9 3$, the answer is smaller than the base, so it is a root, and a square root of 9 is 3.", math: "9^{1/2}=3\\;\\Rightarrow\\;\\log_9 3=\\tfrac12" },
      ],
      answer: "$\\log_3 81=4,\\quad \\log_2\\tfrac18=-3,\\quad \\log_9 3=\\tfrac12$",
    },
    {
      id: "e2-inverse-exp",
      title: "Inverse of an exponential function",
      difficulty: 2,
      problem: "Find $f^{-1}(x)$ for $f(x)=2\\cdot3^{x+1}-4$, and give the domain and range of $f$ and $f^{-1}$.",
      steps: [
        { text: "Write $y$ and swap $x$ and $y$.", math: "x=2\\cdot3^{y+1}-4" },
        { text: "Isolate the exponential. Add 4 first, then divide by 2 (the constant before the coefficient).", math: "\\dfrac{x+4}{2}=3^{y+1}" },
        { text: "Rewrite in log form. The base 3 stays the base.", math: "y+1=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)" },
        { text: "Subtract 1 to finish solving for $y$.", math: "f^{-1}(x)=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)-1" },
        { text: "The exponential has asymptote $y=-4$ and is always above it. Swap for the inverse.", math: "f:\\ D=(-\\infty,\\infty),\\ R=(-4,\\infty);\\quad f^{-1}:\\ D=(-4,\\infty),\\ R=(-\\infty,\\infty)" },
        { text: "Quick check with a point: $f(0)=2\\cdot3-4=2$, and $f^{-1}(2)=\\log_3 3-1=0$.", math: "f^{-1}(f(0))=0\\ \\checkmark" },
      ],
      answer: "$f^{-1}(x)=\\log_3\\!\\left(\\dfrac{x+4}{2}\\right)-1$; $f$: $D=\\mathbb{R}$, $R=(-4,\\infty)$; $f^{-1}$: $D=(-4,\\infty)$, $R=\\mathbb{R}$.",
    },
    {
      id: "e3-inverse-log",
      title: "Inverse of a log with a reflection",
      difficulty: 3,
      problem: "Find $g^{-1}(x)$ if $g(x)=4-2\\log_3(x+5)$. State the domain and range of both.",
      steps: [
        { text: "Swap $x$ and $y$.", math: "x=4-2\\log_3(y+5)" },
        { text: "Isolate the log. Subtract 4, then divide by $-2$. Keep the negative sign with the right side.", math: "\\dfrac{x-4}{-2}=\\log_3(y+5)\\;\\Rightarrow\\;\\dfrac{4-x}{2}=\\log_3(y+5)" },
        { text: "Rewrite as an exponential with base 3.", math: "y+5=3^{(4-x)/2}" },
        { text: "Subtract 5. The whole fraction $\\tfrac{4-x}{2}$ is the exponent.", math: "g^{-1}(x)=3^{(4-x)/2}-5" },
        { text: "Domain of $g$ needs $x+5>0$. The range of a log function is all reals. Swap them for $g^{-1}$.", math: "g:\\ D=(-5,\\infty),\\ R=\\mathbb{R};\\quad g^{-1}:\\ D=\\mathbb{R},\\ R=(-5,\\infty)" },
        { text: "Check: $g(4)=4-2\\log_3 9=0$, and $g^{-1}(0)=3^{2}-5=4$.", math: "g^{-1}(g(4))=4\\ \\checkmark" },
      ],
      answer: "$g^{-1}(x)=3^{(4-x)/2}-5$; $g$: $D=(-5,\\infty)$, $R=\\mathbb{R}$; $g^{-1}$: $D=\\mathbb{R}$, $R=(-5,\\infty)$.",
    },
    {
      id: "e4-squared",
      title: "A log of a squared argument is not one-to-one",
      difficulty: 4,
      problem: "Find the inverse of $p(x)=\\log_2(x^2-4)$. Is the inverse a function? Fix it by restricting the domain of $p$.",
      steps: [
        { text: "Swap $x$ and $y$ and rewrite in exponential form right away (the log is already isolated).", math: "x=\\log_2(y^2-4)\\;\\Rightarrow\\;2^x=y^2-4" },
        { text: "Add 4, then take a square root. A square root always gives two signs.", math: "y^2=2^x+4\\;\\Rightarrow\\;y=\\pm\\sqrt{2^x+4}" },
        { text: "Two outputs for one input means this inverse is NOT a function. That makes sense: $p(3)=p(-3)=\\log_2 5$, so $p$ fails the horizontal line test on its natural domain $(-\\infty,-2)\\cup(2,\\infty)$.", math: "p(3)=p(-3)=\\log_2 5" },
        { text: "Restrict $p$ to $x>2$. Now $p$ is one-to-one and the inverse keeps only the positive branch.", math: "p^{-1}(x)=\\sqrt{2^x+4},\\quad D=\\mathbb{R},\\ R=(2,\\infty)" },
        { text: "Check: $p(3)=\\log_2 5$, and $p^{-1}(\\log_2 5)=\\sqrt{5+4}=3$.", math: "p^{-1}(p(3))=3\\ \\checkmark" },
      ],
      answer: "On $x>2$: $p^{-1}(x)=\\sqrt{2^x+4}$ with domain $\\mathbb{R}$ and range $(2,\\infty)$. Without a restriction the inverse is the relation $\\pm\\sqrt{2^x+4}$, not a function.",
    },
  ],
  checkpoints: [
    {
      id: "cp-rewrite",
      afterSection: "rewrite-forms",
      question: {
        prompt: "Which equation is equivalent to $\\log_4 64=3$?",
        answer: {
          kind: "choice",
          options: [
            { id: "a", label: "$4^{3}=64$" },
            { id: "b", label: "$3^{4}=64$" },
            { id: "c", label: "$64^{3}=4$" },
            { id: "d", label: "$4^{64}=3$" },
          ],
          correct: "a",
        },
        answerDisplay: "4^{3}=64",
        hints: ["The base of the log is the base of the power.", "The value of the log is the exponent."],
        solution: [
          { text: "The base is 4, the log's value 3 is the exponent, and the argument 64 is the result.", math: "4^{3}=64" },
          { text: "Check: $4\\cdot4\\cdot4=64$." },
        ],
      },
    },
    { id: "cp-convert", afterSection: "rewrite-forms", question: { templateId: "u3.exp-log-convert.choose-form", difficulty: 1 } },
    { id: "cp-evaluate", afterSection: "special-values", question: { templateId: "u3.log-evaluate.exact", difficulty: 2 } },
    {
      id: "cp-domain-range",
      afterSection: "domain-range-swap",
      question: {
        prompt: "$f(x)=5^{x}+3$ has range $(3,\\infty)$. What is the domain of $f^{-1}$?",
        answer: { kind: "interval", parts: [{ lo: 3, hi: Infinity, loClosed: false, hiClosed: false }], notation: "any", variable: "x" },
        answerDisplay: "(3,\\infty)",
        hints: ["The domain of the inverse is the range of the original.", "Use a parenthesis at 3 because the graph never reaches the asymptote."],
        solution: [
          { text: "Domain and range swap, so the domain of $f^{-1}$ is the range of $f$.", math: "D_{f^{-1}}=R_f=(3,\\infty)" },
          { text: "Check with the formula: $f^{-1}(x)=\\log_5(x-3)$ needs $x-3>0$, so $x>3$." },
        ],
        inputHint: "Interval like (3, inf)",
      },
    },
    { id: "cp-inverse", afterSection: "domain-range-swap", question: { templateId: "u3.exp-log-inverse.inverse-exp", difficulty: 2 } },
  ],
  misconceptions: [
    {
      mistake: "Reading $\\log_2 8$ as \"2 times 8\" or \"8 divided by 2\", or answering 4.",
      why: "A log is an exponent. $\\log_2 8$ asks which power of 2 equals 8, so the answer is $3$, not a product or a quotient.",
      fix: "Always translate: $\\log_b x=?$ becomes $b^{?}=x$, then find the missing exponent.",
    },
    {
      mistake: "After swapping $x$ and $y$ in $x=\\tfrac12\\cdot4^{y}+3$, taking a log of both sides while the $\\tfrac12$ and $+3$ are still there.",
      why: "The log would apply to the whole sum, not just the exponential. The constant and coefficient have to be cleared first.",
      fix: "Isolate the exponential: subtract 3, multiply by 2, THEN rewrite $4^{y}=2(x-3)$ as $y=\\log_4\\big(2(x-3)\\big)$.",
      id: "inverse-procedure",
    },
    {
      mistake: "Giving the inverse of $f$ the same domain and range as $f$.",
      why: "Inverse functions swap inputs and outputs, so domain and range swap too, and a horizontal asymptote becomes a vertical one.",
      fix: "Write $D_f$ and $R_f$ first, then swap them. Check with a quick sketch.",
      id: "domain-restriction",
    },
    {
      mistake: "Believing a log is negative whenever the argument is a decimal. For example, saying $\\log 20.5<0$.",
      why: "The log is negative only when the argument is between 0 and 1 (and the base is greater than 1). $\\log 20.5\\approx1.31$ is positive.",
      fix: "Compare the argument to 1: bigger than 1 gives a positive log, equal to 1 gives zero, between 0 and 1 gives a negative log.",
    },
    {
      mistake: "Finding the inverse of $\\log_2(x^2-4)$ as $\\sqrt{2^x+4}$ and ignoring the minus branch.",
      why: "A squared expression is not one-to-one, so the inverse relation contains both $+\\sqrt{\\ }$ and $-\\sqrt{\\ }$ unless the original domain is restricted.",
      fix: "Write $\\pm$ when you take the square root, then either state that the inverse is not a function or restrict the domain of $f$.",
      id: "missed-solution",
    },
  ],
  practice: {
    templateIds: [
      "u3.exp-log-convert.choose-form",
      "u3.exp-log-convert.match",
      "u3.exp-log-convert.missing-value",
      "u3.log-evaluate.exact",
      "u3.log-evaluate.between",
      "u3.exp-log-inverse.inverse-exp",
      "u3.exp-log-inverse.inverse-log",
      "u3.exp-log-inverse.domain-range",
      "u3.exp-log-inverse.cancel",
      "u3.exp-graphs.transformations",
      "u3.exp-graphs.features",
      "u3.log-graphs.inverse-point",
    ],
  },
  mastery: {
    templateIds: [
      "u3.exp-log-convert.choose-form",
      "u3.log-evaluate.exact",
      "u3.exp-log-inverse.inverse-exp",
      "u3.exp-log-inverse.inverse-log",
      "u3.exp-log-inverse.domain-range",
    ],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes:
    "Mr. Gloade opens with \"how many times must 2 be multiplied to get 8, and to get 16,384?\" and introduces logs as the easier method. He boxes $b^x=a \\iff x=\\log_b a$, saying \"these are inverses of each other\", and teaches the rewrite with a curved arrow from the base around the equals sign. He uses $\\log(x)$ for base 10 and $\\ln$ for base $e$.\n\nFor inverses he writes $y=$, swaps $x$ and $y$, isolates the exponential (or log) piece first, then rewrites, and finally relabels as $f^{-1}(x)$. He states domain and range in interval notation (parentheses at asymptote values) and cross-checks with a quick sketch. His margin notes read \"decimals = neg #s\" and \"fractions = neg #s\" for logs of numbers between 0 and 1. The homework mixes linear, exponential (bases 10, 2, 5), log and shifted quadratic inverses.",
  supplemental: [
    {
      title: "Why only one-to-one functions have inverse functions",
      body:
        "A function has an inverse function exactly when no two inputs give the same output, which is the horizontal line test. Exponentials $b^x$ and logs $\\log_b x$ pass it, so their inverses are functions. A parabola or $\\log_b(x^2-c)$ fails it, so you must restrict the domain (for example $x\\ge0$) before you can name a single inverse function.",
      reason: "The teacher's Day 1 notes only touch one-to-one behavior in the extra worksheet; the formal horizontal-line-test justification is a coverage gap in his materials.",
    },
  ],
  corrections: [
    {
      source: "Your study guide — Unit 3, Log rules table and Expand example",
      issue: "The log rules and the expand example do not say the arguments must be positive.",
      correction: "The product and quotient rules need positive arguments and a base $c>0$, $c\\ne1$. $\\log(x^2)=2\\log x$ needs $x>0$ (in general $\\log x^2=2\\log|x|$), and $b^{\\log_b x}=x$ holds for $x>0$. Check every solution in the original equation.",
    },
    {
      source: "Your study guide — Skills You Need All Year, exponent and radical rules",
      issue: "The rules $a^0=1$ and $a^{m/n}=\\sqrt[n]{a^m}$ are stated without conditions.",
      correction: "$a^0=1$ for $a\\ne0$ (and $a^{-n}$, $\\dfrac{a^m}{a^n}$ also need $a\\ne0$). $a^{m/n}=\\sqrt[n]{a^m}$ needs $a\\ge0$ when $n$ is even, with $\\dfrac{m}{n}$ in lowest terms.",
    },
    {
      source: "Day 1 Extra - Inverse Review WS Key.pdf, p.2, problem 19",
      issue: "$v(x)=\\sqrt{x-3}+4$ is given Range $(-\\infty,\\infty)$ and the inverse is said to have Domain $(-\\infty,\\infty)$.",
      correction: "The range of $v$ is $[4,\\infty)$, so the inverse has domain $[4,\\infty)$. The inverse range $[3,\\infty)$ in the key is correct.",
    },
    {
      source: "Day 1 Extra - Inverse Review WS and Key, problem 20",
      issue: "$w(x)=2\\log(3x-7)$ is listed with Domain $(0,\\infty)$, and the key gives the inverse range as $(0,\\infty)$.",
      correction: "The domain needs $3x-7>0$, so it is $(\\tfrac73,\\infty)$, and the inverse range is $(\\tfrac73,\\infty)$.",
    },
    {
      source: "Day 1 Exp and Log Notes key.pdf, p.2, problem 3; Day 1 Extra - Inverse Review WS Key.pdf, p.1 problem 3 and p.2 problem 15",
      issue: "Inverses of $w(x)=\\log_5(3x^2-6)$ and other squared expressions are written as a single branch, or as $\\pm\\sqrt{\\ }$, with no domain restriction and no note that $w$ is not one-to-one.",
      correction: "The inverse is the relation $\\pm\\sqrt{(5^x+6)/3}$, which is not a function. Restricting $w$ to $x>\\sqrt2$ gives the function $+\\sqrt{(5^x+6)/3}$.",
    },
    {
      source: "Day 1 Extra - Inverse Review WS Key.pdf, p.1 problem 5 and p.2 problem 12",
      issue: "Inverses of $9\\sqrt{3x-6}$ and $\\sqrt{5^{2x}-3}$ are given without a domain restriction.",
      correction: "Each inverse is valid only for $x\\ge0$, because the original square root has range $[0,\\infty)$.",
    },
    {
      source: "Day 1 Extra - Inverse Review WS Key.pdf, p.1, problem 10",
      issue: "For $k(x)=2(5^{3x}-7)$ the key writes $\\tfrac x2-7=5^{3y}$ and $k^{-1}(x)=\\tfrac{\\log_5(x/2-7)}{3}$.",
      correction: "Add 7, not subtract: $\\tfrac x2+7=5^{3y}$, so $k^{-1}(x)=\\tfrac{\\log_5(x/2+7)}{3}$.",
    },
    {
      source: "Day 1 Exp and Log Notes key.pdf, p.1, margin notes",
      issue: "The margin notes \"decimals = neg #s\" and \"fractions = neg #s\" suggest any decimal or fraction argument gives a negative log.",
      correction: "Only an argument between 0 and 1 (with base greater than 1) gives a negative log. A decimal such as 20.5 gives a positive log.",
    },
  ],
};
