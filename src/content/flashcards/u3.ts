import type { Flashcard, CardType } from "@/lib/flashcards/types";
import type { Diagram, RichText } from "@/lib/questions/types";

function c(
  slug: string,
  type: CardType,
  skillIds: string[],
  front: RichText,
  back: RichText,
  extra: { why?: RichText; frontDiagram?: Diagram; backDiagram?: Diagram; tags?: string[] } = {},
): Flashcard {
  return { id: `u3.card.${slug}`, type, unitId: "u3", skillIds, front, back, source: "builtin", ...extra };
}

const CV = "u3.exp-log-convert";
const EV = "u3.log-evaluate";
const IN = "u3.exp-log-inverse";
const PR = "u3.log-properties";
const CB = "u3.change-of-base";
const SE = "u3.solve-exp";
const LB = "u3.like-bases";
const SL = "u3.solve-log";
const CI = "u3.compound-interest";
const CG = "u3.continuous-growth";
const GD = "u3.growth-decay";
const AP = "u3.exp-applications";
const EG = "u3.exp-graphs";
const LD = "u3.log-domain-asymptote";
const LG = "u3.log-graphs";

const expGraph: Diagram = {
  type: "graph",
  x: [-4, 5],
  y: [-2, 9],
  curves: [{ kind: "fn", expr: "2^x", domain: [-4, 3.2], tone: "accent" }],
  hlines: [{ y: 0, tone: "muted", label: "y = 0" }],
  points: [{ x: 0, y: 1, label: "(0, 1)", tone: "success" }, { x: 1, y: 2, label: "(1, 2)", tone: "success" }],
};

const logGraph: Diagram = {
  type: "graph",
  x: [-3, 9],
  y: [-4, 4],
  curves: [{ kind: "fn", expr: "ln(x)/ln(2)", domain: [0.06, 9], tone: "accent" }],
  vlines: [{ x: 0, tone: "muted", label: "x = 0" }],
  points: [{ x: 1, y: 0, label: "(1, 0)", tone: "success" }, { x: 2, y: 1, label: "(2, 1)", tone: "success" }, { x: 4, y: 2, label: "(4, 2)", tone: "success" }],
};

const shiftedLog: Diagram = {
  type: "graph",
  x: [-6, 8],
  y: [-5, 5],
  curves: [{ kind: "fn", expr: "ln(x+3)/ln(2)-1", domain: [-2.95, 8], tone: "accent" }],
  vlines: [{ x: -3, tone: "muted", label: "x = -3" }],
};

const decayGraph: Diagram = {
  type: "graph",
  x: [-3, 6],
  y: [-2, 9],
  curves: [{ kind: "fn", expr: "8*(1/2)^x", domain: [-3, 6], tone: "accent" }],
  hlines: [{ y: 0, tone: "muted" }],
  points: [{ x: 0, y: 8, label: "(0, 8)", tone: "success" }],
};

export const CARDS: Flashcard[] = [
  /* Definitions */
  c("log-meaning", "definition", [EV], "In your own words, what question does $\\log_b x$ ask?", "\"$b$ to what power gives $x$?\" It is the exponent, so $\\log_b x=y$ means $b^y=x$.", { why: "A log is just an exponent. Every log problem can be turned into a missing-exponent problem.", tags: ["logarithm"] }),
  c("common-natural", "definition", [EV], "What are the bases of $\\log x$ (no subscript) and $\\ln x$?", "$\\log x$ means $\\log_{10}x$ (common log). $\\ln x$ means $\\log_e x$ (natural log), where $e\\approx2.718$.", { tags: ["logarithm", "ln"] }),
  c("argument", "definition", [EV], "What is the argument of a log, and what restriction does it have?", "The argument is the number inside the log, the $x$ in $\\log_b x$. It must be strictly positive. The base must also be positive and not 1.", { why: "A positive base to any real power is positive, so a log of zero or a negative has no answer.", tags: ["domain"] }),
  c("inverse-def", "definition", [IN], "What does it mean for $g$ to be the inverse of $f$, and what happens to domain and range?", "$g(f(x))=x$ and $f(g(x))=x$: they undo each other. The domain of $f$ becomes the range of $g$ and vice versa. Their graphs mirror across $y=x$.", { tags: ["inverse"] }),
  c("one-to-one", "definition", [IN, LB], "What does \"one-to-one\" mean, and why does it matter for inverses and for solving $b^m=b^n$?", "Different inputs give different outputs (the horizontal line test). Only one-to-one functions have inverse FUNCTIONS, and it is why $b^m=b^n$ forces $m=n$.", { tags: ["inverse", "like bases"] }),
  c("extraneous", "definition", [SL], "What is an extraneous solution of a log equation?", "A value that solves the algebra after rewriting but fails the original equation because it would make a log argument (or the base) negative or zero.", { tags: ["extraneous"] }),
  c("half-life", "definition", [GD, AP], "What is a half-life and where does it go in $y=y_0(\\tfrac12)^{x/h}$?", "The time for the amount to fall to half. It is $h$, in the DENOMINATOR of the exponent $x/h$, which counts how many half-lives have passed.", { tags: ["half-life"] }),

  /* Concepts */
  c("rewrite-forms", "concept", [CV], "Rewrite $\\log_5 125=3$ as an exponential equation and say what stays the same.", "$5^3=125$. The base stays the base; the log's value becomes the exponent; the argument becomes the result.", { why: "Draw the arc from the base around the equals sign.", tags: ["rewrite"] }),
  c("log-of-one", "concept", [EV], "What is $\\log_b 1$ for any base, and why?", "It is $0$, because $b^0=1$. A power equal to 1 always has exponent 0.", { tags: ["logarithm"] }),
  c("negative-logs", "concept", [EV], "When is a log negative? Give an example.", "When the argument is between 0 and 1 (and the base is greater than 1). Example: $\\log_2\\tfrac18=-3$. A decimal bigger than 1, like $\\log 20.5$, is positive.", { tags: ["logarithm"] }),
  c("fraction-log", "concept", [EV], "Evaluate $\\log_8 2$ and explain how you know.", "$\\tfrac13$, because $8^{1/3}=\\sqrt[3]{8}=2$. A root is a unit-fraction exponent.", { tags: ["logarithm", "roots"] }),
  c("inverse-idea", "concept", [IN], "Simplify $\\log_3(3^{x+4})$ and $7^{\\log_7 20}$.", "$x+4$ and $20$. A log and an exponential with the SAME base undo each other.", { tags: ["inverse"] }),
  c("asymptote-swap", "concept", [IN, EG, LG], "What happens to the horizontal asymptote of $f(x)=b^x+k$ when you take the inverse?", "It becomes a vertical asymptote of the log: $y=k$ becomes $x=k$. Domain and range swap too.", { tags: ["inverse", "asymptote"] }),
  c("log-no-horizontal", "concept", [LG], "Does a log function have a horizontal asymptote? What does it have instead?", "No. It rises forever (slowly) and has a VERTICAL asymptote where the argument equals 0.", { tags: ["asymptote"] }),
  c("compounding-limit", "concept", [CI, CG], "Why does more frequent compounding give more money, and what is the limit?", "Interest starts earning interest sooner. Each increase in $n$ helps less, and the limit as compounding becomes continuous is $A=Pe^{rt}$.", { tags: ["finance"] }),
  c("doubling-p", "concept", [CI, CG], "Does the starting amount change the doubling time? Why or why not?", "No. Setting $A=2P$ divides $P$ out of both sides, so doubling time depends only on the rate and compounding.", { tags: ["doubling time"] }),
  c("exp-never-zero", "concept", [SE], "Why does $3^x+5=2$ (or $10^x=0$) have no solution?", "An exponential with a positive base is always positive. After isolating, the equation says it equals a negative number or zero, which never happens.", { tags: ["no solution"] }),

  /* Graph recognition */
  c("graph-exp", "graph", [EG], "Identify this graph's asymptote, its $y$-intercept and the base's behavior.", "Horizontal asymptote $y=0$; $y$-intercept $(0,1)$; increasing, so the base is greater than 1 (here, $y=2^x$). Domain $\\mathbb{R}$, range $(0,\\infty)$.", { frontDiagram: expGraph, tags: ["graph", "exponential"] }),
  c("graph-log", "graph", [LG], "State the domain, range, asymptote and two key points of this graph.", "$y=\\log_2x$: domain $(0,\\infty)$, range $\\mathbb{R}$, vertical asymptote $x=0$, points $(1,0)$ and $(2,1)$.", { frontDiagram: logGraph, tags: ["graph", "logarithm"] }),
  c("graph-shifted-log", "graph", [LG, LD], "Write the equation of this log graph with base 2 and give its domain.", "Asymptote $x=-3$, and $(-1,0)$ is on it. $y=\\log_2(x+3)-1$, domain $(-3,\\infty)$.", { frontDiagram: shiftedLog, tags: ["graph", "transformations"] }),
  c("graph-decay", "graph", [EG, GD], "Is this exponential growth or decay? What is its base and range?", "Decay: it falls left to right and approaches $y=0$. $y=8\\left(\\tfrac12\\right)^x$, base $\\tfrac12$ (between 0 and 1), range $(0,\\infty)$.", { frontDiagram: decayGraph, tags: ["graph", "decay"] }),
  c("asymptote-shift", "graph", [LD], "Where is the vertical asymptote of $y=\\log_3(x+4)-6$ and what moves it?", "$x=-4$. Only the horizontal shift (inside) moves a vertical asymptote. The $-6$ shifts the graph down but not the asymptote.", { tags: ["asymptote"] }),

  /* Common mistakes */
  c("mistake-flip-cob", "mistake", [CB], "What is wrong with $\\log_2 8=\\dfrac{\\log 2}{\\log 8}$?", "The fraction is flipped. Argument on top, base on the bottom: $\\dfrac{\\log 8}{\\log 2}=3$.", { tags: ["change of base"] }),
  c("mistake-log-sum", "mistake", [PR], "What is wrong with $\\log(x+3)=\\log x+\\log 3$?", "There is no rule for the log of a sum. Only a product splits: $\\log(3x)=\\log3+\\log x$.", { tags: ["log properties"] }),
  c("mistake-domain-flip", "mistake", [LD], "A student writes the domain of $\\log(8-x)$ as $(8,\\infty)$. Fix it.", "$8-x>0$ gives $x<8$ (dividing by $-1$ flips the inequality). The domain is $(-\\infty,8)$.", { tags: ["domain"] }),
  c("mistake-r-percent", "mistake", [CI], "What goes wrong if you substitute $r=6$ for a 6% rate?", "The formula needs the decimal $0.06$. With $r=6$ the factor $1+r/n$ is far too large and the amount is absurd.", { tags: ["finance"] }),
  c("mistake-forget-n", "mistake", [CI], "Solving $2=(1+\\tfrac{0.04}{12})^{12t}$ gives $12t=\\dfrac{\\ln 2}{\\ln(1+0.04/12)}\\approx208.3$. What is the last step students forget?", "Divide by $n=12$: $t\\approx208.3/12\\approx17.36$ years. The log expression equals $nt$, not $t$.", { tags: ["finance", "time"] }),
  c("mistake-extraneous", "mistake", [SL], "Why can't you stop once the quadratic $x^2=3x+10$ from $\\log_x(3x+10)=2$ is solved?", "You must check the roots. $x=-2$ gives a negative base, so it is extraneous. Only $x=5$ works.", { tags: ["extraneous"] }),
  c("mistake-cancel-bases", "mistake", [LB], "A student reads $9^x=27$ as $x=3$. What went wrong?", "The bases are different, so the exponents cannot be set equal yet. Write $3^{2x}=3^3$, then $2x=3$ and $x=\\tfrac32$.", { tags: ["like bases"] }),
  c("mistake-inverse-order", "mistake", [IN], "In finding the inverse of $y=2\\cdot3^{x}+5$ a student takes $\\log_3$ right after swapping. What should happen first?", "Isolate the exponential: subtract 5 and divide by 2. Only then rewrite $3^y=\\tfrac{x-5}{2}$ as $y=\\log_3\\tfrac{x-5}{2}$.", { tags: ["inverse"] }),
  c("mistake-depreciation", "mistake", [GD], "What factor should multiply the value each year for a 12% annual depreciation?", "$1-0.12=0.88$, not $1.12$ and not $0.12$.", { tags: ["decay"] }),
  c("mistake-ph-sign", "mistake", [AP], "What sign mistake makes a pH come out negative?", "Forgetting the minus sign in $\\mathrm{pH}=-\\log[H^+]$. A concentration below 1 has a negative log.", { tags: ["pH"] }),

  /* Strategies */
  c("strategy-solve-exp", "strategy", [SE], "What are the steps for solving an exponential equation with unlike bases?", "1. Isolate the exponential. 2. Rewrite in log form. 3. Use change of base. 4. Solve for the variable and round at the end.", { tags: ["strategy"] }),
  c("strategy-solve-log", "strategy", [SL], "What are the four steps for solving a log equation?", "1. Isolate the log. 2. Rewrite as an exponential. 3. Solve. 4. CHECK the answers in the original equation.", { tags: ["strategy"] }),
  c("strategy-like-base", "strategy", [LB], "How do you tell if an exponential equation can be solved with like bases?", "See if every base is a power of one small number (4, 8, 16 are powers of 2; 9, 27, 243 are powers of 3). If yes, rewrite, add or multiply exponents, and set them equal.", { tags: ["like bases"] }),
  c("strategy-inverse", "strategy", [IN], "What is the routine for finding $f^{-1}$ for an exponential or a log?", "Write $y=$, swap $x$ and $y$, isolate the exponential or log, rewrite in the other form, solve for $y$, then swap domain and range.", { tags: ["inverse"] }),
  c("strategy-pick-model", "strategy", [CI, CG, GD, AP], "Which word in a problem tells you to use $A=Pe^{rt}$, and which tells you to use $(1\\pm r)^t$?", "\"Compounded continuously\" gives $Pe^{rt}$. A percent change per period (appreciation, depreciation, growth or loss of $r\\%$ per year) gives $y_0(1\\pm r)^t$.", { tags: ["models"] }),
  c("strategy-domain-log", "strategy", [LD], "How do you find the domain and vertical asymptote of a log function?", "Set the argument $>0$ and solve (flip the inequality for a negative coefficient). The asymptote is the same expression set equal to 0.", { tags: ["domain", "asymptote"] }),
  c("strategy-rate", "strategy", [CI], "How do you solve a compound-interest equation for the rate $r$?", "Divide by $P$, take the $nt$-th root, subtract 1 and multiply by $n$. Convert to a percent at the end.", { tags: ["finance"] }),
  c("strategy-richter", "strategy", [AP], "How do you solve $R=2.784+0.682\\log E$ for $E$?", "Subtract 2.784, divide by 0.682, then rewrite as $E=10^{(\\ldots)}$ and keep full calculator precision.", { tags: ["Richter"] }),
];
