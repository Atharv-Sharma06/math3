/**
 * "Why does it work?" explanations for the key formulas and procedures of
 * every unit. Plain RichText ($...$ KaTeX), written to be read in a minute and
 * to end with a question that makes the student do some of the thinking.
 */
import type { RichText } from "@/lib/questions/types";

export interface WhyEntry {
  id: string;
  title: string;
  /** Skills this explanation applies to. */
  skillIds: string[];
  paragraphs: RichText[];
  /** A question for the student to answer in their own words. */
  check: RichText;
}

const e = (x: WhyEntry): WhyEntry => x;

export const WHY_LIBRARY: WhyEntry[] = [
  /* ---------------- Foundations ---------------- */
  e({
    id: "f-signs",
    title: "Why -3² and (-3)² differ",
    skillIds: ["f.integer-signs"],
    paragraphs: [
      String.raw`An exponent binds more tightly than a negative sign. In $-3^2$ the exponent only touches the 3, so it means $-(3\cdot 3)=-9$. Parentheses change that: $(-3)^2=(-3)(-3)=9$.`,
      String.raw`Subtracting is the same as adding the opposite: $5-(-2)=5+2$. A negative times a negative is positive because "the opposite of the opposite" brings you back.`,
    ],
    check: String.raw`What does $-4^2$ equal, and what would you change to make it $16$?`,
  }),
  e({
    id: "f-distribute",
    title: "Why distributing works",
    skillIds: ["f.distribute-combine"],
    paragraphs: [
      String.raw`$a(b+c)$ is the area of a rectangle with height $a$ and width $b+c$. Cut the width into a $b$ piece and a $c$ piece and the area is $ab+ac$. That is why the $a$ multiplies EVERY term inside, not just the first.`,
      String.raw`A minus sign in front of parentheses is a multiplication by $-1$, so it flips the sign of every term inside: $-(x-3)=-x+3$.`,
    ],
    check: String.raw`Why must the $-$ in $5-(2x-7)$ change the sign of the $7$ as well as the $2x$?`,
  }),
  e({
    id: "f-fractions",
    title: "Why fractions need common denominators",
    skillIds: ["f.fractions"],
    paragraphs: [
      String.raw`Adding fractions means counting pieces, and you can only count pieces that are the same size. $\frac12+\frac13$ mixes halves and thirds, so rewrite both in sixths: $\frac36+\frac26=\frac56$.`,
      String.raw`Multiplying is different: $\frac23\cdot\frac45$ means "$\frac23$ of $\frac45$", so numerators multiply and denominators multiply. Dividing by a fraction asks how many of those pieces fit, which is why you multiply by the reciprocal.`,
    ],
    check: String.raw`Why is $\frac12+\frac13$ not $\frac25$?`,
  }),
  e({
    id: "f-exponents",
    title: "Why the exponent rules work",
    skillIds: ["f.exponent-rules"],
    paragraphs: [
      String.raw`An exponent counts repeated factors. $x^3\cdot x^2=(x\cdot x\cdot x)(x\cdot x)$ has five factors of $x$, so exponents ADD: $x^{3+2}=x^5$. And $(x^3)^2=x^3\cdot x^3=x^6$, so exponents MULTIPLY for a power of a power.`,
      String.raw`Dividing $\frac{x^3}{x^3}=1$, but the quotient rule gives $x^{3-3}=x^0$, so $x^0=1$ must hold. Likewise $\frac{x^2}{x^5}=x^{-3}$ and also $\frac1{x^3}$, so $x^{-3}=\frac1{x^3}$.`,
    ],
    check: String.raw`Using the same idea, why is $2^3\cdot 2^4=2^7$ and not $4^7$?`,
  }),
  e({
    id: "f-linear",
    title: "Why you can do the same thing to both sides",
    skillIds: ["f.solve-linear"],
    paragraphs: [
      String.raw`An equation is a balanced scale. If you add, subtract, multiply or divide BOTH sides by the same (non-zero) number the scale stays balanced, so the solution never changes. Solving means choosing those moves to peel away everything around $x$, undoing operations in reverse order.`,
    ],
    check: String.raw`In $3x+5=20$, which operation is undone first, and why that one?`,
  }),
  e({
    id: "f-factoring",
    title: "Why factoring a trinomial works",
    skillIds: ["f.factoring-basics"],
    paragraphs: [
      String.raw`Factoring undoes multiplying. $(x+p)(x+q)=x^2+(p+q)x+pq$, so to factor $x^2+bx+c$ you look for two numbers whose PRODUCT is $c$ and whose SUM is $b$.`,
      String.raw`Always pull out the greatest common factor first: it makes the remaining trinomial smaller and easier, and you never miss a factor.`,
    ],
    check: String.raw`What do the two numbers have to multiply to and add to for $x^2+7x+12$?`,
  }),
  e({
    id: "f-radicals",
    title: "Why radicals simplify the way they do",
    skillIds: ["f.radicals"],
    paragraphs: [
      String.raw`$\sqrt{ab}=\sqrt a\cdot\sqrt b$ for non-negative $a,b$, so you can pull a perfect square out: $\sqrt{72}=\sqrt{36\cdot 2}=6\sqrt2$.`,
      String.raw`Rationalizing multiplies by a form of $1$. $\frac{1}{\sqrt3}\cdot\frac{\sqrt3}{\sqrt3}=\frac{\sqrt3}{3}$ has the same value but no radical in the denominator. There is no rule that makes $\sqrt{a+b}$ equal $\sqrt a+\sqrt b$.`,
    ],
    check: String.raw`Why can $\sqrt{50}$ be written as $5\sqrt2$?`,
  }),
  e({
    id: "f-pythagorean",
    title: "Why the distance formula is the Pythagorean theorem",
    skillIds: ["f.pythagorean"],
    paragraphs: [
      String.raw`Two points make a right triangle: a horizontal leg of length $|x_2-x_1|$ and a vertical leg of length $|y_2-y_1|$. The segment between the points is the hypotenuse, so $d^2=(x_2-x_1)^2+(y_2-y_1)^2$.`,
    ],
    check: String.raw`What are the two legs of the triangle for the points $(1,2)$ and $(4,6)$?`,
  }),

  /* ---------------- Unit 1 ---------------- */
  e({
    id: "u1-linear-forms",
    title: "Where point-slope form comes from",
    skillIds: ["u1.linear-forms"],
    paragraphs: [
      String.raw`Slope is a constant rate: between any point $(x,y)$ on the line and a known point $(x_1,y_1)$, $\frac{y-y_1}{x-x_1}=m$. Multiply both sides by $x-x_1$ and you get point-slope form $y-y_1=m(x-x_1)$. Distribute and solve for $y$ to get slope-intercept form.`,
    ],
    check: String.raw`Why does it not matter which point on the line you use in point-slope form?`,
  }),
  e({
    id: "u1-quadratic-formula",
    title: "Why the quadratic formula works",
    skillIds: ["u1.quadratic-solve", "u2.complex-solutions"],
    paragraphs: [
      String.raw`The quadratic formula is completing the square done once for every quadratic. Start with $ax^2+bx+c=0$ and divide by $a$: $x^2+\frac bax=-\frac ca$.`,
      String.raw`Add $\left(\frac b{2a}\right)^2$ to both sides so the left side becomes a perfect square: $\left(x+\frac b{2a}\right)^2=\frac{b^2-4ac}{4a^2}$.`,
      String.raw`Take square roots (remember $\pm$): $x+\frac b{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}$, so $x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$. The part under the root, $b^2-4ac$, decides everything: positive gives two real solutions, zero gives one, negative gives two complex solutions.`,
    ],
    check: String.raw`In the step where we add $\left(\frac b{2a}\right)^2$ to both sides, why that exact number?`,
  }),
  e({
    id: "u1-vertex",
    title: "Why the vertex is at x = -b/(2a)",
    skillIds: ["u1.quadratic-features"],
    paragraphs: [
      String.raw`A parabola is symmetric about its axis, so the vertex sits exactly halfway between the two zeros. The zeros add up to $-\frac ba$ (from the quadratic formula the $\pm$ parts cancel), so the midpoint is $\frac12\left(-\frac ba\right)=-\frac b{2a}$.`,
      String.raw`Completing the square gives the same thing: $a\left(x+\frac b{2a}\right)^2+k$ has its smallest or largest value when the squared part is $0$, at $x=-\frac b{2a}$.`,
    ],
    check: String.raw`If a parabola has zeros at $x=1$ and $x=7$, where is its axis of symmetry and why?`,
  }),
  e({
    id: "u1-function-test",
    title: "Why the vertical line test works",
    skillIds: ["u1.function-test", "u1.function-notation"],
    paragraphs: [
      String.raw`A function gives each input exactly one output. A vertical line collects every point with the same $x$-value, so if it ever hits the graph twice, one input has two outputs and the graph is not a function.`,
      String.raw`$f(x)$ is just the output for the input $x$. $f(3)$ means replace every $x$ with $3$ and evaluate. It does not mean $f$ times $3$.`,
    ],
    check: String.raw`Why does a circle fail the vertical line test but a line that is not vertical passes?`,
  }),
  e({
    id: "u1-domain",
    title: "Why some inputs are not allowed",
    skillIds: ["u1.domain-range", "u1.interval-notation"],
    paragraphs: [
      String.raw`The domain is every input that produces a real output. You cannot divide by $0$ (no number times $0$ gives $1$), and you cannot take an even root of a negative number in the real numbers. So look for denominators equal to zero and negative values under even roots.`,
      String.raw`In interval notation a round bracket means the endpoint is not included and a square bracket means it is. Infinity always gets a round bracket because it is not a number you can reach.`,
    ],
    check: String.raw`For $f(x)=\frac{\sqrt{x-2}}{x-5}$, which two things must you check?`,
  }),
  e({
    id: "u1-transformations",
    title: "Why f(x - h) shifts right",
    skillIds: ["u1.transformations"],
    paragraphs: [
      String.raw`In $g(x)=f(x-3)$, the output $g$ gives at $x=5$ is $f(2)$. Whatever $f$ did at input $a$, $g$ does at input $a+3$, so every feature moves 3 units RIGHT. Changes inside the parentheses act on $x$ and work backwards from what you expect.`,
      String.raw`Changes outside, like $f(x)+3$ or $2f(x)$, act on the output directly: they move or stretch the graph vertically in the way you expect. A factor inside, $f(2x)$, squeezes horizontally by $\frac12$ because $x$ only needs to be half as large to reach the same input.`,
    ],
    check: String.raw`If $f(4)=9$ and $g(x)=f(x-3)$, which $x$ gives $g(x)=9$?`,
  }),
  e({
    id: "u1-inverse",
    title: "Why you swap x and y to find an inverse",
    skillIds: ["u1.inverse-algebraic", "u1.inverse-graph"],
    paragraphs: [
      String.raw`A function sends an input $a$ to an output $b$. Its inverse must send $b$ back to $a$, so every ordered pair $(a,b)$ becomes $(b,a)$. Swapping $x$ and $y$ in the equation does exactly that, and then solving for $y$ makes the new rule explicit.`,
      String.raw`Swapping coordinates reflects a graph across the line $y=x$, which is why the graph of an inverse is a mirror image of the original. Solve by undoing operations in reverse order: if $f$ multiplies and then adds, the inverse subtracts and then divides (shoes on last, shoes off first).`,
    ],
    check: String.raw`If the point $(2,7)$ is on $f$, what point must be on $f^{-1}$?`,
  }),
  e({
    id: "u1-inverse-verify",
    title: "Why f(f⁻¹(x)) = x checks an inverse",
    skillIds: ["u1.inverse-verify", "u1.composition"],
    paragraphs: [
      String.raw`Composition means feeding one function's output into the other: $(f\circ g)(x)=f(g(x))$, working from the inside out. If $g$ undoes $f$, then doing $g$ and then $f$ gets you back where you started, so $f(g(x))=x$ and $g(f(x))=x$ for every $x$ in the domains.`,
      String.raw`Both directions matter because both functions must undo each other. Passing the check is proof; matching only one side is not enough.`,
    ],
    check: String.raw`Why does $f(g(x))=x$ mean "$g$ undoes $f$"?`,
  }),
  e({
    id: "u1-abs",
    title: "Why absolute value equations split into two cases",
    skillIds: ["u1.abs-equations", "u1.abs-inequalities", "u1.abs-graphs"],
    paragraphs: [
      String.raw`$|A|$ is the distance of $A$ from $0$. If $|A|=5$, then $A$ is $5$ units from $0$, so $A=5$ OR $A=-5$. Isolate the absolute value first; if it equals a negative number there is no solution because a distance cannot be negative.`,
      String.raw`For inequalities, $|A|<5$ means "within 5 of zero", so $-5<A<5$ (AND, a single interval between). $|A|>5$ means "more than 5 away", so $A<-5$ OR $A>5$ (two pieces outside). The graph is a V because the output is the distance from the vertex.`,
    ],
    check: String.raw`Why does $|x-2|=-3$ have no solution?`,
  }),
  e({
    id: "u1-systems",
    title: "Why substitution and elimination work",
    skillIds: ["u1.systems-substitution", "u1.systems-elimination", "u1.systems-graphing"],
    paragraphs: [
      String.raw`A solution of a system is a point that makes BOTH equations true, which is exactly where the two graphs cross. Anything true for that point in both equations stays true when you combine them.`,
      String.raw`Substitution replaces a variable by something equal to it. Elimination adds equal quantities to equal quantities, so the sum of two true equations is still true, and you choose multipliers so one variable cancels.`,
    ],
    check: String.raw`Why is it legal to add two equations together?`,
  }),
  e({
    id: "u1-piecewise",
    title: "Why piecewise functions need their domains",
    skillIds: ["u1.piecewise-eval", "u1.piecewise-graph"],
    paragraphs: [
      String.raw`A piecewise function is a rulebook: the input decides which rule you use. To evaluate, find which condition the input satisfies, then use only that formula. To graph, draw each rule only on its own interval, with a closed dot where the endpoint is included and an open dot where it is not.`,
    ],
    check: String.raw`Why does an input of exactly the boundary value only use one of the two rules?`,
  }),

  /* ---------------- Unit 2 ---------------- */
  e({
    id: "u2-end-behavior",
    title: "Why the leading term controls end behavior",
    skillIds: ["u2.end-behavior", "u2.poly-classify"],
    paragraphs: [
      String.raw`For huge $|x|$, the highest power dwarfs the others. At $x=100$, $x^3=1{,}000{,}000$ but $5x^2=50{,}000$. So a polynomial behaves like its leading term $ax^n$ at the ends.`,
      String.raw`An even $n$ sends both ends the same direction (sign of $a$ decides up or down); an odd $n$ sends them opposite directions, because an odd power keeps the sign of $x$.`,
    ],
    check: String.raw`Why do $x^2$ and $x^4$ have the same end behavior but $x^2$ and $x^3$ do not?`,
  }),
  e({
    id: "u2-multiplicity",
    title: "Why odd multiplicity crosses and even multiplicity bounces",
    skillIds: ["u2.zeros-multiplicity", "u2.poly-graph", "u2.poly-extrema-intervals"],
    paragraphs: [
      String.raw`Near a zero $r$ of multiplicity $m$ the polynomial looks like $c(x-r)^m$. If $m$ is odd, $(x-r)^m$ changes sign across $r$, so the graph crosses. If $m$ is even it keeps the same sign, so the graph touches the axis and turns around.`,
      String.raw`Larger odd $m\ge3$ makes the crossing flatten out near the axis, like $x^3$ does at the origin.`,
    ],
    check: String.raw`What happens to the sign of $(x-2)^2$ as $x$ passes through $2$?`,
  }),
  e({
    id: "u2-write-from-roots",
    title: "Why zeros become factors",
    skillIds: ["u2.write-from-roots", "u2.build-from-graph", "u2.solve-for-a"],
    paragraphs: [
      String.raw`If $r$ is a zero then $p(r)=0$, and a product is zero when a factor is zero, so $(x-r)$ must be a factor. Multiply the factors for all the zeros.`,
      String.raw`Every vertical stretch of that product has the same zeros, so one extra point on the graph (not a zero) fixes the leading coefficient $a$: substitute the point and solve for $a$.`,
    ],
    check: String.raw`Why can't the zeros alone determine $a$?`,
  }),
  e({
    id: "u2-conjugates",
    title: "Why complex zeros come in conjugate pairs",
    skillIds: ["u2.complex-conjugates"],
    paragraphs: [
      String.raw`When coefficients are real, conjugating both sides of $p(z)=0$ leaves the coefficients unchanged, so $p(\bar z)=\overline{p(z)}=0$. If $a+bi$ is a zero then $a-bi$ must be a zero too.`,
      String.raw`You can see it in the quadratic formula: the $\pm$ produces $\pm i\frac{\sqrt{4ac-b^2}}{2a}$. And the product $(x-(a+bi))(x-(a-bi))=x^2-2ax+a^2+b^2$ has real coefficients, which is the only way to build a real polynomial from them.`,
    ],
    check: String.raw`If $3-2i$ is a zero of a real polynomial, what other zero must it have?`,
  }),
  e({
    id: "u2-division",
    title: "Why polynomial division and synthetic division work",
    skillIds: ["u2.long-division", "u2.synthetic-division"],
    paragraphs: [
      String.raw`Division is the reverse of multiplication: $p(x)=d(x)\cdot q(x)+r(x)$ with the remainder of lower degree than $d$. Long division builds $q$ one term at a time by matching the leading term.`,
      String.raw`Synthetic division is long division by $x-c$ with the variables removed: only the coefficients matter, and "multiply by $c$ and add" is the same arithmetic you do each step in long division. That is why the last number is the remainder.`,
    ],
    check: String.raw`Why must you write a zero for any missing power of $x$ before dividing?`,
  }),
  e({
    id: "u2-remainder",
    title: "Why p(c) is the remainder",
    skillIds: ["u2.remainder-factor-theorem"],
    paragraphs: [
      String.raw`Dividing by $x-c$ gives $p(x)=(x-c)\,q(x)+r$, where $r$ is a constant. Now substitute $x=c$: the first term becomes $(c-c)\,q(c)=0$, leaving $p(c)=r$.`,
      String.raw`So the remainder is just $p(c)$. If $p(c)=0$ the remainder is zero, meaning $x-c$ divides evenly: it is a factor (the Factor Theorem).`,
    ],
    check: String.raw`Why does the term $(x-c)q(x)$ disappear when $x=c$?`,
  }),
  e({
    id: "u2-rational-root",
    title: "Why the Rational Root Theorem lists p/q",
    skillIds: ["u2.rational-root-theorem", "u2.find-all-zeros"],
    paragraphs: [
      String.raw`Suppose $\frac pq$ (lowest terms) is a zero of $a_nx^n+\dots+a_0$ with integer coefficients. Multiply the equation by $q^n$: $a_np^n+a_{n-1}p^{n-1}q+\dots+a_0q^n=0$. Every term except $a_0q^n$ has a factor of $p$, so $p$ divides $a_0q^n$; since $p$ and $q$ share no factor, $p$ divides $a_0$. The same argument shows $q$ divides $a_n$.`,
      String.raw`So candidate zeros are (factors of the constant)/(factors of the leading coefficient). Test candidates with synthetic division, and each success shrinks the polynomial until you can solve what is left. The Fundamental Theorem of Algebra says a degree-$n$ polynomial has exactly $n$ zeros counting multiplicity and complex ones.`,
    ],
    check: String.raw`For $2x^3-3x^2+5x-6$, what are all the possible values of $p$ and of $q$?`,
  }),
  e({
    id: "u2-special-factoring",
    title: "Why the special factoring patterns work",
    skillIds: ["u2.special-factoring"],
    paragraphs: [
      String.raw`Multiply to check: $(a-b)(a+b)=a^2+ab-ab-b^2=a^2-b^2$. The middle terms cancel, which is why a difference of squares has no middle term.`,
      String.raw`Likewise $(a-b)(a^2+ab+b^2)=a^3-b^3$ because every middle term cancels in pairs, and $(a+b)(a^2-ab+b^2)=a^3+b^3$. A SUM of squares $a^2+b^2$ has no such cancellation, so it does not factor over the real numbers.`,
    ],
    check: String.raw`Why does $x^2-16$ factor but $x^2+16$ does not (over the reals)?`,
  }),

  /* ---------------- Unit 3 ---------------- */
  e({
    id: "u3-log-def",
    title: "What a logarithm means",
    skillIds: ["u3.exp-log-convert", "u3.log-evaluate", "u3.exp-log-inverse"],
    paragraphs: [
      String.raw`$\log_b x$ is the exponent you must put on $b$ to get $x$. The statements $\log_b x=y$ and $b^y=x$ say the same thing, so a logarithm is just an exponent written in a different order.`,
      String.raw`Because $\log_b$ and $b^{\,\cdot}$ undo each other, $\log_b(b^x)=x$ and $b^{\log_b x}=x$. That is the same swap-$x$-and-$y$ idea as any inverse: the graph of $y=\log_b x$ is the reflection of $y=b^x$ across $y=x$.`,
    ],
    check: String.raw`In your own words, what is $\log_2 8$ asking, and what is the answer?`,
  }),
  e({
    id: "u3-log-rules",
    title: "Why the log rules follow from exponent rules",
    skillIds: ["u3.log-properties"],
    paragraphs: [
      String.raw`Let $m=\log_b M$ and $n=\log_b N$, so $M=b^m$ and $N=b^n$. Then $MN=b^m\cdot b^n=b^{m+n}$, which says $\log_b(MN)=m+n=\log_bM+\log_bN$. Multiplying numbers adds exponents, so the log of a product is a sum.`,
      String.raw`In the same way $\frac MN=b^{m-n}$ gives the quotient rule, and $M^k=(b^m)^k=b^{mk}$ gives $\log_b(M^k)=k\log_bM$.`,
      String.raw`There is no rule for $\log(M+N)$, because $b^m+b^n$ does not simplify to a single power of $b$.`,
    ],
    check: String.raw`Which exponent rule is hiding behind $\log_b(M^k)=k\log_b M$?`,
  }),
  e({
    id: "u3-change-of-base",
    title: "Why the change-of-base formula works",
    skillIds: ["u3.change-of-base"],
    paragraphs: [
      String.raw`Let $y=\log_b x$, so $b^y=x$. Take $\log_c$ of both sides: $y\log_c b=\log_c x$ (power rule). Divide: $y=\frac{\log_c x}{\log_c b}$. Calculators only have $\log$ (base 10) and $\ln$, so this lets you evaluate any base.`,
    ],
    check: String.raw`Which log rule turned $\log_c(b^y)$ into $y\log_c b$?`,
  }),
  e({
    id: "u3-solving",
    title: "Why logs solve exponential equations",
    skillIds: ["u3.solve-exp", "u3.like-bases", "u3.solve-log"],
    paragraphs: [
      String.raw`If both sides can be written with the same base, $b^m=b^n$ forces $m=n$ because exponential functions are one-to-one. Otherwise take a log of both sides and use the power rule to bring the unknown exponent down: $\log(b^x)=x\log b$.`,
      String.raw`For log equations, rewrite in exponential form (or condense to one log) and solve. Then CHECK: the argument of a log must be positive, so any solution that makes an argument zero or negative is extraneous.`,
    ],
    check: String.raw`Why does taking a log of both sides help when the variable is in an exponent?`,
  }),
  e({
    id: "u3-growth",
    title: "Where the growth and compound interest formulas come from",
    skillIds: ["u3.compound-interest", "u3.continuous-growth", "u3.growth-decay", "u3.exp-applications"],
    paragraphs: [
      String.raw`Growth by a percent is repeated multiplication. Growing $r$ per period multiplies by $1+r$ each period, so after $t$ periods $A=P(1+r)^t$. Decay by $r$ multiplies by $1-r$.`,
      String.raw`Compounding $n$ times a year splits the rate: each period multiplies by $1+\frac rn$, and there are $nt$ periods, so $A=P\left(1+\frac rn\right)^{nt}$.`,
      String.raw`As $n$ grows without bound, $\left(1+\frac rn\right)^{n}$ approaches $e^r$ (that is how $e$ is defined), giving continuous growth $A=Pe^{rt}$.`,
    ],
    check: String.raw`Why does a bigger $n$ give slightly more money but never an unlimited amount?`,
  }),
  e({
    id: "u3-graphs",
    title: "Why exponential and log graphs look the way they do",
    skillIds: ["u3.exp-graphs", "u3.log-graphs", "u3.log-domain-asymptote"],
    paragraphs: [
      String.raw`$b^x$ is always positive and never reaches $0$, so $y=0$ is a horizontal asymptote and the $y$-intercept is $1$ (since $b^0=1$). Because $\log_b$ is the inverse, its graph is the reflection across $y=x$: a vertical asymptote at $x=0$ and an $x$-intercept at $1$.`,
      String.raw`The domain of a log is $x>0$ because $b^y$ is never zero or negative, so no exponent produces such an input. Shifting $x$ inside the log, as in $\log_b(x-h)$, moves the asymptote to $x=h$.`,
    ],
    check: String.raw`Why can't you take the log of a negative number?`,
  }),

  /* ---------------- Unit 4 ---------------- */
  e({
    id: "u4-circle-equation",
    title: "Why the circle equation looks like that",
    skillIds: ["u4.circle-equation", "u4.circle-from-conditions", "u4.circle-complete-square"],
    paragraphs: [
      String.raw`A circle is every point at distance $r$ from the center $(h,k)$. By the distance formula (the Pythagorean theorem) $\sqrt{(x-h)^2+(y-k)^2}=r$; squaring gives $(x-h)^2+(y-k)^2=r^2$.`,
      String.raw`To read a circle from a general equation, complete the square in $x$ and in $y$: add $\left(\frac b2\right)^2$ for each variable to BOTH sides, so the left side becomes two perfect squares and the right side becomes $r^2$.`,
    ],
    check: String.raw`When you add a number to complete the square on the left, why must you add it to the right side too?`,
  }),
  e({
    id: "u4-prism-cylinder",
    title: "Why V = Bh for prisms and cylinders",
    skillIds: ["u4.prism-cylinder", "u4.composite-solids", "u4.cross-sections"],
    paragraphs: [
      String.raw`Stack identical layers, each with area $B$ and almost no thickness, up to a height $h$. Total volume is layer area times how many layers fit: $V=Bh$. Cavalieri's principle says solids with equal cross-sectional area at every height have equal volume, so slanted prisms use the same formula with perpendicular height.`,
    ],
    check: String.raw`Why does a slanted prism with the same base and height have the same volume as a right prism?`,
  }),
  e({
    id: "u4-pyramid-cone",
    title: "Why V = ⅓Bh for pyramids and cones",
    skillIds: ["u4.pyramid-cone", "u4.slant-height"],
    paragraphs: [
      String.raw`A cube with edge $s$ can be cut into 3 congruent square pyramids that meet at one corner. Each has a base that is a face of the cube (area $B=s^2$) and height $s$, so each pyramid has volume $\frac13s^3=\frac13Bh$. Cavalieri's principle extends the same factor to every pyramid and cone with the same base and height.`,
      String.raw`The slant height is the hypotenuse of a right triangle whose legs are the height and a horizontal distance (half the base edge for a square pyramid, the radius for a cone), so find it with the Pythagorean theorem when the problem gives you the height.`,
    ],
    check: String.raw`Why is the volume of a cone exactly one third of the cylinder with the same base and height?`,
  }),
  e({
    id: "u4-sphere",
    title: "Why V = 4/3 πr³ and SA = 4πr²",
    skillIds: ["u4.sphere"],
    paragraphs: [
      String.raw`Compare a hemisphere of radius $r$ with a cylinder of radius $r$ and height $r$ with a cone removed from it. At height $h$ above the base the hemisphere's slice is a disk of area $\pi(r^2-h^2)$, and the cylinder-minus-cone slice is a ring of area $\pi r^2-\pi h^2$. They are equal at every height, so by Cavalieri the volumes match: $\pi r^3-\frac13\pi r^3=\frac23\pi r^3$.`,
      String.raw`A whole sphere is twice that: $V=\frac43\pi r^3$. Growing the radius by a thin shell adds volume equal to surface area times thickness, so the surface area is the rate at which $V$ grows with $r$: $\frac{d}{dr}\left(\frac43\pi r^3\right)=4\pi r^2$.`,
    ],
    check: String.raw`What is the area of the hemisphere's slice at height $h=r$, and why does that make sense?`,
  }),

  /* ---------------- Unit 5 ---------------- */
  e({
    id: "u5-concurrency",
    title: "Why the triangle centers are where they are",
    skillIds: ["u5.concurrency-identify", "u5.concurrency-properties"],
    paragraphs: [
      String.raw`Every point on the perpendicular bisector of a side is the same distance from that side's endpoints. Where two bisectors meet, that point is equidistant from all three vertices, so it is the center of the circumscribed circle (circumcenter).`,
      String.raw`Every point on an angle bisector is the same distance from the two sides of the angle, so the bisectors meet at the incenter, the center of the inscribed circle. The medians meet at the centroid, which divides each median 2:1 from the vertex, and is the triangle's balance point.`,
    ],
    check: String.raw`Why must the circumcenter of an obtuse triangle lie outside the triangle?`,
  }),
  e({
    id: "u5-inscribed",
    title: "Why an inscribed angle is half its arc",
    skillIds: ["u5.central-inscribed-angles", "u5.arcs-chords"],
    paragraphs: [
      String.raw`Start with an inscribed angle that has one side through the center. The radius to the other point makes an isosceles triangle, so its two base angles are equal. The central angle is an exterior angle of that triangle, so it equals the sum of those two equal angles: the central angle is twice the inscribed angle.`,
      String.raw`A central angle equals its arc, so the inscribed angle is $\frac12$ its intercepted arc. If the center is inside or outside the angle, split it with a diameter and add or subtract two of these cases. A consequence: an angle inscribed in a semicircle intercepts $180^\circ$, so it is $90^\circ$.`,
    ],
    check: String.raw`Why are the two base angles of that triangle equal?`,
  }),
  e({
    id: "u5-tangent",
    title: "Why a tangent is perpendicular to the radius",
    skillIds: ["u5.tangent-properties"],
    paragraphs: [
      String.raw`Every point of a tangent line except the point of tangency lies outside the circle, so it is farther from the center than the radius. That makes the radius to the point of tangency the shortest segment from the center to the line, and the shortest segment from a point to a line is the perpendicular one.`,
      String.raw`Two tangent segments from the same outside point are equal: the two right triangles share the hypotenuse (center to the outside point) and have equal radii, so they are congruent by HL.`,
    ],
    check: String.raw`Which two sides of the right triangles are known to be equal in the HL argument?`,
  }),
  e({
    id: "u5-angles-circles",
    title: "Why angles inside and outside a circle use sums and differences of arcs",
    skillIds: ["u5.angles-in-circles", "u5.segments-in-circles"],
    paragraphs: [
      String.raw`Where two chords cross inside the circle, the angle is an exterior angle of a triangle whose other two angles are inscribed angles on the two arcs, so it equals $\frac12(\text{arc}_1+\text{arc}_2)$. For a vertex OUTSIDE the circle the angle is the difference of two inscribed angles, so it is $\frac12(\text{far arc}-\text{near arc})$.`,
      String.raw`For intersecting chords, inscribed angles that intercept the same arc are equal, which makes the two triangles at the crossing similar, so ratios of sides match: $AE\cdot EB=CE\cdot ED$.`,
    ],
    check: String.raw`Why is the angle inside the circle the AVERAGE of the two arcs but the one outside uses their difference?`,
  }),
  e({
    id: "u5-arc-sector",
    title: "Why arc length and sector area are fractions of the circle",
    skillIds: ["u5.arc-length", "u5.sector-area"],
    paragraphs: [
      String.raw`A central angle of $\theta^\circ$ takes up $\frac\theta{360}$ of the full turn, so its arc is the same fraction of the circumference, $\frac\theta{360}\cdot2\pi r$, and its sector is the same fraction of the area, $\frac\theta{360}\cdot\pi r^2$.`,
    ],
    check: String.raw`If a sector has a $90^\circ$ angle, what fraction of the circle's area is it, without any formula?`,
  }),
  e({
    id: "u5-parallelogram",
    title: "Why parallelogram properties are true",
    skillIds: ["u5.parallelogram-properties", "u5.parallelogram-proofs", "u5.classify-quadrilaterals", "u5.triangle-congruence-proofs"],
    paragraphs: [
      String.raw`Draw a diagonal. Parallel sides make alternate interior angles equal, and the diagonal is shared, so the two triangles are congruent by ASA. Corresponding parts of congruent triangles are congruent (CPCTC), which gives opposite sides equal and opposite angles equal.`,
      String.raw`Drawing both diagonals and using the same angle pairs makes two more congruent triangles, which shows the diagonals bisect each other. Each congruence criterion (SSS, SAS, ASA, AAS, HL) pins down a triangle's size and shape; SSA does not, so it cannot prove congruence.`,
    ],
    check: String.raw`Which pair of angles is equal because the sides are parallel?`,
  }),
  e({
    id: "u5-density",
    title: "What density means",
    skillIds: ["u5.density"],
    paragraphs: [
      String.raw`Density $\rho=\frac mV$ is how much mass fits in each unit of volume. So $m=\rho V$ and $V=\frac m\rho$. The units tell you what to do: grams per cubic centimeter times cubic centimeters leaves grams. Find the volume with the geometry formula first, in the same length units as the density.`,
    ],
    check: String.raw`If the density is in $\text{g/cm}^3$ and the dimensions are in meters, what must you do first?`,
  }),

  /* ---------------- Unit 6 ---------------- */
  e({
    id: "u6-rational-ops",
    title: "Why rational expressions follow fraction rules",
    skillIds: ["u6.simplify-rational", "u6.multiply-divide-rational", "u6.add-subtract-rational", "u6.complex-fractions"],
    paragraphs: [
      String.raw`A rational expression is a fraction with polynomials. You may cancel only common FACTORS, because a factor divided by itself is $1$: $\frac{(x-3)(x+3)}{x-3}=x+3$ for $x\neq3$. You cannot cancel terms joined by $+$ or $-$ ($\frac{x+3}{3}\ne x$).`,
      String.raw`To add, use a common denominator so you are adding same-sized pieces, exactly like $\frac12+\frac13$. Dividing is multiplying by the reciprocal. A complex fraction is a division, or multiply top and bottom by the LCD of the small fractions.`,
    ],
    check: String.raw`Why can you cancel $(x-3)$ in $\frac{(x-3)(x+3)}{x-3}$ but not the $x$ in $\frac{x+3}{x}$?`,
  }),
  e({
    id: "u6-solve-rational",
    title: "Why rational equations can have extraneous solutions",
    skillIds: ["u6.solve-rational", "u6.extraneous-rational", "u6.rational-domain"],
    paragraphs: [
      String.raw`Multiply both sides by the LCD to clear the fractions. But if a solution makes the LCD equal to $0$, you effectively multiplied both sides by zero, which can turn a false statement into a true one. Such a value was never allowed in the original equation, so it is extraneous.`,
      String.raw`So state the excluded values first (denominators equal to $0$), solve, then discard any solution that is excluded.`,
    ],
    check: String.raw`Why is it not enough to check your answer in the cleared-fractions equation?`,
  }),
  e({
    id: "u6-work",
    title: "Why rates add in work problems",
    skillIds: ["u6.work-problems"],
    paragraphs: [
      String.raw`If you finish a job in $4$ hours you complete $\frac14$ of it each hour. Working together, the hourly parts add: $\frac14+\frac16$ of the job per hour. The time together is the reciprocal of that combined rate. Times do NOT add, because working together is faster than either alone.`,
    ],
    check: String.raw`Why must the time together be shorter than the shorter of the two individual times?`,
  }),
  e({
    id: "u6-asymptotes",
    title: "Why holes and asymptotes happen",
    skillIds: ["u6.holes-va", "u6.horizontal-asymptotes", "u6.slant-asymptote", "u6.rational-intercepts", "u6.rational-graph"],
    paragraphs: [
      String.raw`If a factor cancels, the function has no value at that $x$ but approaches a finite value, giving a HOLE. If the factor stays in the denominator (and the numerator is not zero there), the output blows up as $x$ nears it, giving a VERTICAL ASYMPTOTE.`,
      String.raw`For large $|x|$ only the leading terms matter. If the denominator's degree is bigger the output shrinks to $0$; if the degrees are equal it approaches the ratio of the leading coefficients; if the numerator's degree is exactly one more, long division gives a slant line. Zeros of the numerator are the $x$-intercepts.`,
    ],
    check: String.raw`Why does a higher power in the denominator force the function toward $0$ at the ends?`,
  }),

  /* ---------------- Unit 7 ---------------- */
  e({
    id: "u7-radians",
    title: "Why radians exist and why π rad = 180°",
    skillIds: ["u7.deg-rad", "u7.arc-length-radians", "u7.sector-area-radians", "u7.coterminal"],
    paragraphs: [
      String.raw`A radian is defined by the circle itself: $\theta=\frac sr$, the arc length divided by the radius. An angle of $1$ radian cuts an arc exactly one radius long. A half circle has arc $\pi r$, so its angle is $\frac{\pi r}r=\pi$ radians, which is why $\pi\text{ rad}=180^\circ$.`,
      String.raw`Because $\theta=\frac sr$, arc length is simply $s=r\theta$, and a sector is the fraction $\frac\theta{2\pi}$ of $\pi r^2$, so $A=\frac12r^2\theta$. Adding a full turn ($2\pi$) lands on the same terminal side, which is what coterminal means.`,
    ],
    check: String.raw`How many radians is a quarter turn, and how do you know without a formula?`,
  }),
  e({
    id: "u7-unit-circle",
    title: "Where the exact unit-circle values come from",
    skillIds: ["u7.unit-circle-values", "u7.reference-angles", "u7.quadrant-signs", "u7.trig-from-point"],
    paragraphs: [
      String.raw`On the unit circle the point at angle $\theta$ is $(\cos\theta,\sin\theta)$. For $45^\circ$ the triangle is isosceles with hypotenuse $1$, so the legs satisfy $2a^2=1$ and $a=\frac{\sqrt2}2$. For $30^\circ$ and $60^\circ$ the triangle is half of an equilateral triangle, giving sides $\frac12$ and $\frac{\sqrt3}2$.`,
      String.raw`Every other angle reuses these through its reference angle (the acute angle to the $x$-axis); the quadrant only decides the signs: $\cos$ is the $x$-coordinate and $\sin$ is the $y$-coordinate. For a point $(x,y)$ not on the unit circle, use $r=\sqrt{x^2+y^2}$ and $\cos\theta=\frac xr$, $\sin\theta=\frac yr$.`,
    ],
    check: String.raw`In which quadrants is $\cos\theta$ negative, and why?`,
  }),
  e({
    id: "u7-pythagorean-identity",
    title: "Why sin²θ + cos²θ = 1",
    skillIds: ["u7.pythagorean-identity"],
    paragraphs: [
      String.raw`The point $(\cos\theta,\sin\theta)$ lies on the unit circle $x^2+y^2=1$. Substituting the coordinates gives $\cos^2\theta+\sin^2\theta=1$. So if you know one of them and the quadrant, you can find the other: $\sin\theta=\pm\sqrt{1-\cos^2\theta}$, with the sign chosen by the quadrant.`,
    ],
    check: String.raw`Why do you need the quadrant to finish a problem that gives only $\cos\theta$?`,
  }),
  e({
    id: "u7-period",
    title: "Why the period is 2π/|b|",
    skillIds: ["u7.sinusoid-features", "u7.sinusoid-graph", "u7.sinusoid-equation"],
    paragraphs: [
      String.raw`$\sin$ completes one full cycle when its input goes from $0$ to $2\pi$. In $y=a\sin(bx)+k$ the input is $bx$, so one cycle finishes when $bx=2\pi$, that is $x=\frac{2\pi}b$. A larger $|b|$ squeezes the cycle, so the period is $\frac{2\pi}{|b|}$.`,
      String.raw`The amplitude is $|a|$ (half the distance between the maximum and minimum), the midline is $y=k$, and a horizontal shift moves the starting point of the cycle. To write an equation: midline is the average of max and min, amplitude is half their difference, and $b=\frac{2\pi}{\text{period}}$.`,
    ],
    check: String.raw`If the period is $4$, what is $b$, and how many cycles fit between $0$ and $12$?`,
  }),
  e({
    id: "u7-modeling",
    title: "Why Ferris wheels are sinusoids",
    skillIds: ["u7.ferris-wheel", "u7.trig-applications"],
    paragraphs: [
      String.raw`A rider moves around a circle at a steady rate, so the height is the $y$-coordinate of a point moving around a circle plus the height of the center. The midline is the center's height, the amplitude is the radius, and the period is the time for one revolution. The starting position decides whether you use sine, cosine, or a shift.`,
    ],
    check: String.raw`At the bottom of the wheel, is the height at the midline, the maximum or the minimum, and what does that tell you about the start of the cycle?`,
  }),

  /* ---------------- Unit 8 ---------------- */
  e({
    id: "u8-sampling",
    title: "Why random sampling is the standard",
    skillIds: ["u8.population-sample", "u8.sampling-methods", "u8.bias"],
    paragraphs: [
      String.raw`A random sample gives every member of the population the same chance of being chosen, so on average the sample mirrors the population and no group is systematically favored. A bigger sample reduces random variation but does NOT fix bias: a million volunteers is still a volunteer sample.`,
      String.raw`Bias comes from how the sample is chosen (undercoverage, convenience, voluntary response, non-response) or from how questions are asked (wording).`,
    ],
    check: String.raw`Why does making a biased sample bigger not make it trustworthy?`,
  }),
  e({
    id: "u8-study-types",
    title: "Why only experiments can show cause and effect",
    skillIds: ["u8.study-types", "u8.experiment-design", "u8.correlation-causation"],
    paragraphs: [
      String.raw`In an observational study groups differ in many ways besides the one you care about (lurking variables), so a link may be due to something else. Random ASSIGNMENT to treatments spreads those other differences evenly across groups, so any remaining difference can be credited to the treatment.`,
      String.raw`Random sampling lets you generalize to a population; random assignment lets you claim causation. They answer different questions.`,
    ],
    check: String.raw`What is the difference between random sampling and random assignment?`,
  }),
  e({
    id: "u8-margin-of-error",
    title: "Why the margin of error is about 1/√n",
    skillIds: ["u8.margin-of-error", "u8.confidence-interval"],
    paragraphs: [
      String.raw`The sample proportion $\hat p$ varies by about $\sqrt{\frac{\hat p(1-\hat p)}n}$ from sample to sample, and $\hat p(1-\hat p)$ is never more than $\frac14$ (at $\hat p=\frac12$). So the typical variation is at most $\frac{1}{2\sqrt n}$. A 95% interval reaches about 2 of those units out, giving a margin of error of roughly $2\cdot\frac1{2\sqrt n}=\frac1{\sqrt n}$.`,
      String.raw`Because $n$ sits under a square root, to cut the margin of error in half you need FOUR times the sample size. The interval $\hat p\pm\text{ME}$ gives plausible values for the population proportion; it is not the range that 95% of individual people fall in.`,
    ],
    check: String.raw`If a poll of $100$ people has a margin of error of about $10\%$, what sample size gives about $5\%$?`,
  }),
  e({
    id: "u8-simulation",
    title: "Why simulations help decide what is just chance",
    skillIds: ["u8.simulations", "u8.data-analysis", "u8.statistical-articles"],
    paragraphs: [
      String.raw`A simulation repeats a random process many times under an assumed model to see what outcomes are typical by chance alone. If the real result would be very rare in the simulation (for example fewer than about 5% of runs), chance alone is an unlikely explanation and the difference is probably real.`,
    ],
    check: String.raw`If your observed result shows up in $40\%$ of simulated runs, would you call it unusual?`,
  }),
];

const bySkill = new Map<string, WhyEntry>();
for (const entry of WHY_LIBRARY) for (const id of entry.skillIds) if (!bySkill.has(id)) bySkill.set(id, entry);

export function whyForSkill(skillId: string): WhyEntry | undefined {
  return bySkill.get(skillId);
}
