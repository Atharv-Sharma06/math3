import type { Flashcard } from "@/lib/flashcards/types";

const T = String.raw;

type Spec = Omit<Flashcard, "id" | "unitId" | "source">;

const specs: [string, Spec][] = [
  ["excluded-value", { type: "definition", skillIds: ["u6.rational-domain"], front: T`What is an **excluded value** of a rational expression, and where do you find it?`, back: T`A value of $x$ that makes an ORIGINAL denominator equal $0$. Factor each denominator and set each factor equal to $0$.`, why: T`The expression is not defined when you would divide by $0$.` }],
  ["extraneous", { type: "definition", skillIds: ["u6.extraneous-rational"], front: T`What is an **extraneous solution** of a rational equation?`, back: T`A value that comes out of the algebra but makes an original denominator $0$, so it fails in the original equation and must be rejected.`, why: T`Multiplying by the LCD can create a solution that the original equation does not allow.` }],
  ["hole-def", { type: "definition", skillIds: ["u6.holes-va"], front: T`What is a **hole** in the graph of a rational function, and what creates it?`, back: T`A single missing point, drawn as an open circle. It is created by a factor that appears in both the numerator and denominator and cancels completely.`, why: T`The cancelled factor is still $0$ at that x-value, so the original function is not defined there.` }],
  ["va-def", { type: "definition", skillIds: ["u6.holes-va"], front: T`What is a **vertical asymptote**, and which factors create one?`, back: T`A vertical line $x=a$ the graph approaches but never touches. It comes from a denominator factor $(x-a)$ that remains after cancelling.`, why: T`Near $x=a$ the denominator is close to $0$ but the numerator is not, so $|f(x)|$ grows without bound.` }],
  ["ha-def", { type: "definition", skillIds: ["u6.horizontal-asymptotes"], front: T`What does a **horizontal asymptote** $y=b$ describe?`, back: T`The end behavior: $f(x)$ gets close to $b$ as $x\to\infty$ or $x\to-\infty$. The graph may still cross the line somewhere in the middle.` }],
  ["slant-def", { type: "definition", skillIds: ["u6.slant-asymptote"], front: T`What is a **slant (oblique) asymptote**, and when does one exist?`, back: T`A non-horizontal line the graph approaches at the ends. It exists when the numerator's degree is exactly one more than the denominator's. Divide to get the line.` }],
  ["lcd-def", { type: "definition", skillIds: ["u6.add-subtract-rational"], front: T`How do you build the **LCD** of several rational expressions?`, back: T`Factor every denominator completely. Take each distinct factor once, at the highest power it has in any denominator. Leave it factored.` }],
  ["complex-def", { type: "definition", skillIds: ["u6.complex-fractions"], front: T`What is a **complex fraction** and what does its long bar mean?`, back: T`A fraction with fractions in its numerator, denominator, or both. The long bar means "divide": simplify the top, simplify the bottom, then flip the bottom and multiply.` }],
  ["recip-inverse", { type: "concept", skillIds: ["u6.rational-graph", "u1.inverse-algebraic"], front: T`How is the **reciprocal** of $f(x)=\frac{x+1}{x-2}$ different from its **inverse**?`, back: T`The reciprocal is $\frac{x-2}{x+1}$, which is just the flipped fraction. The inverse is found by swapping $x$ and $y$ and solving for $y$. Here $f^{-1}(x)=\frac{2x+1}{x-1}$.` }],
  ["work-rate", { type: "definition", skillIds: ["u6.work-problems"], front: T`If a worker finishes a job alone in $a$ hours, what is the worker's **rate**, and how do rates combine?`, back: T`The rate is $\frac{1}{a}$ job per hour. Rates of workers who help each other ADD, and a rate that undoes the work (a drain) is subtracted.`, why: T`Times do not add. What adds is the amount done per hour.` }],
  ["cancel-factors", { type: "concept", skillIds: ["u6.simplify-rational"], front: T`Why can you cancel the $(x+3)$ in $\frac{(x-3)(x+3)}{(x+2)(x+3)}$ but not the $x$ in $\frac{x+5}{x}$?`, back: T`Cancelling divides top and bottom by a common FACTOR. $(x+3)$ is multiplied on both. In $\frac{x+5}{x}$ the $x$ is a TERM added to $5$, not a factor of the whole numerator.` }],
  ["restrictions-origin", { type: "concept", skillIds: ["u6.rational-domain"], front: T`After simplifying $\frac{(x-3)(x+3)}{(x+2)(x+3)}$ to $\frac{x-3}{x+2}$, what are the excluded values and why?`, back: T`$x\neq -2$ and $x\neq -3$. Restrictions come from the ORIGINAL denominator, so the cancelled factor $(x+3)$ still excludes $x=-3$.` }],
  ["common-denominator", { type: "concept", skillIds: ["u6.add-subtract-rational", "u6.multiply-divide-rational"], front: T`Which rational operations need a common denominator, and which do not?`, back: T`Adding and subtracting need one. Multiplying and dividing do not: factor, cancel across, multiply. Solving an equation uses the LCD to clear the fractions.` }],
  ["divide-restrictions", { type: "concept", skillIds: ["u6.multiply-divide-rational"], front: T`In $\frac{A}{B}\div\frac{C}{D}$, which polynomials give excluded values?`, back: T`The zeros of $B$, $D$ AND $C$ (the divisor's numerator, which lands in a denominator after you flip).` }],
  ["opposites", { type: "concept", skillIds: ["u6.simplify-rational", "u6.add-subtract-rational"], front: T`What is $\frac{3-x}{x-3}$, and how do you handle $(3-x)$ next to $(x-3)$?`, back: T`$-1$ (for $x\neq 3$). They are opposites: $3-x=-(x-3)$. Factor out $-1$ so they match, and carry the sign.` }],
  ["ha-rules", { type: "concept", skillIds: ["u6.horizontal-asymptotes"], front: T`Compare the degrees $n$ (top) and $d$ (bottom). What is the horizontal asymptote in each case: $n<d$, $n=d$, $n>d$?`, back: T`$n<d$: $y=0$. $n=d$: $y=$ ratio of leading coefficients. $n>d$: no horizontal asymptote (slant if $n=d+1$).` }],
  ["slant-gap", { type: "concept", skillIds: ["u6.slant-asymptote"], front: T`Does $\frac{2x^3+3}{x-1}$ have a slant asymptote? Why or why not?`, back: T`No. A slant asymptote needs a degree gap of exactly $1$, and here the gap is $2$. There is no horizontal or slant asymptote; the ends behave like $2x^2$.` }],
  ["cross-ha", { type: "concept", skillIds: ["u6.horizontal-asymptotes"], front: T`Can a rational function's graph cross its horizontal asymptote?`, back: T`Yes. A horizontal asymptote only describes end behavior as $x\to\pm\infty$. For example $y=\frac{x}{x^2+1}$ crosses $y=0$ at the origin.` }],
  ["odd-even-zero", { type: "concept", skillIds: ["u6.rational-graph", "u6.rational-intercepts"], front: T`At a zero from a numerator factor $(x-a)^k$, when does the graph cross and when does it bounce?`, back: T`Odd $k$: it crosses the axis. Even $k$: it touches and bounces back. A cubed factor still crosses (flattened).` }],
  ["odd-even-va", { type: "concept", skillIds: ["u6.rational-graph", "u6.holes-va"], front: T`At a vertical asymptote from a denominator factor $(x-a)^k$, how does the graph approach it on the two sides?`, back: T`Odd $k$: opposite infinities (one side up, one side down). Even $k$: the same infinity on both sides.` }],
  ["solve-vs-simplify", { type: "concept", skillIds: ["u6.solve-rational", "u6.simplify-rational"], front: T`How do you know whether to solve for $x$ or simplify in a rational problem?`, back: T`Look for an equals sign. With one, multiply by the LCD, solve and check. Without one, simplify or combine and give an expression. State restrictions either way.` }],
  ["drain", { type: "concept", skillIds: ["u6.work-problems"], front: T`Two hoses fill a pool in $6$ h and $4$ h, and a drain empties it in $12$ h. Write the equation for the time $t$ with everything open.`, back: T`$\frac{1}{6}+\frac{1}{4}-\frac{1}{12}=\frac{1}{t}$, so $t=3$ hours. The drain's rate is subtracted.` }],
  ["graph-hole", {
    type: "graph", skillIds: ["u6.holes-va"],
    front: T`This graph is $y=\frac{x+2}{x-3}$ with an open circle at $\left(1,-\frac{3}{2}\right)$. What does the open circle tell you about the original function's factors?`,
    frontDiagram: { type: "graph", x: [-6, 8], y: [-6, 6], curves: [{ kind: "fn", expr: "(x+2)/(x-3)" }], points: [{ x: 1, y: -1.5, open: true }], vlines: [{ x: 3 }], hlines: [{ y: 1 }] },
    back: T`A factor $(x-1)$ appeared in both the numerator and denominator and cancelled, for example $\frac{(x-1)(x+2)}{(x-1)(x-3)}$. The vertical line at $x=3$ is the asymptote.`,
  }],
  ["graph-ha0", {
    type: "graph", skillIds: ["u6.horizontal-asymptotes", "u6.holes-va"],
    front: T`Read this graph: give the vertical asymptote, the horizontal asymptote, and whether the two sides go to the same or opposite infinities.`,
    frontDiagram: { type: "graph", x: [-4, 8], y: [-6, 6], curves: [{ kind: "fn", expr: "1/(x-2)" }], vlines: [{ x: 2 }], hlines: [{ y: 0 }] },
    back: T`VA $x=2$, HA $y=0$, opposite infinities (down on the left, up on the right), as for $f(x)=\frac{1}{x-2}$ with an odd-multiplicity factor.`,
  }],
  ["graph-same", {
    type: "graph", skillIds: ["u6.rational-graph"],
    front: T`This graph goes to $+\infty$ on both sides of its vertical asymptote. What does that say about the denominator factor?`,
    frontDiagram: { type: "graph", x: [-3, 7], y: [-2, 8], curves: [{ kind: "fn", expr: "1/(x-2)^2" }], vlines: [{ x: 2 }], hlines: [{ y: 0 }] },
    back: T`The factor $(x-2)$ has EVEN multiplicity (here squared) and the numerator is positive near $x=2$, so both sides go to the same infinity: $f(x)=\frac{1}{(x-2)^2}$.`,
  }],
  ["graph-slant", {
    type: "graph", skillIds: ["u6.slant-asymptote"],
    front: T`The dashed line is the slant asymptote of $f(x)=\frac{x^2+x-1}{x+2}$. What is its equation and how do you find it?`,
    frontDiagram: { type: "graph", x: [-8, 8], y: [-10, 10], curves: [{ kind: "fn", expr: "(x^2+x-1)/(x+2)" }, { kind: "fn", expr: "x-1", dashed: true, tone: "muted" }], vlines: [{ x: -2 }] },
    back: T`$y=x-1$. Divide the numerator by the denominator: the quotient is $x-1$ and the remainder $\frac{1}{x+2}$ shrinks toward $0$.`,
  }],
  ["graph-bounce", {
    type: "graph", skillIds: ["u6.rational-graph", "u6.rational-intercepts"],
    front: T`This graph touches the x-axis at $x=2$ and turns around. What does that say about the factor $(x-2)$ in the numerator?`,
    frontDiagram: { type: "graph", x: [-6, 8], y: [-6, 8], curves: [{ kind: "fn", expr: "(x-2)^2/((x+1)*(x-3))" }], points: [{ x: 2, y: 0 }], vlines: [{ x: -1 }, { x: 3 }], hlines: [{ y: 1 }] },
    back: T`$(x-2)$ has even multiplicity (squared), so the graph bounces. The curve is $f(x)=\frac{(x-2)^2}{(x+1)(x-3)}$ with VAs $x=-1,3$ and HA $y=1$.`,
  }],
  ["graph-shifted", {
    type: "graph", skillIds: ["u6.horizontal-asymptotes", "u6.holes-va"],
    front: T`For $y=\frac{2}{x+1}-3$ (graphed), what are the vertical and horizontal asymptotes?`,
    frontDiagram: { type: "graph", x: [-6, 6], y: [-9, 4], curves: [{ kind: "fn", expr: "2/(x+1)-3" }], vlines: [{ x: -1 }], hlines: [{ y: -3 }] },
    back: T`VA $x=-1$ (where the denominator is $0$) and HA $y=-3$ (the vertical shift), since $\frac{2}{x+1}\to 0$ at the ends.`,
  }],
  ["mistake-minus", { type: "mistake", skillIds: ["u6.add-subtract-rational"], front: T`A student writes $\frac{x+4}{x(x-1)}-\frac{x-3}{x(x-1)}=\frac{x+4-x-3}{x(x-1)}$. What went wrong?`, back: T`The minus sign must be distributed over the whole second numerator: $(x+4)-(x-3)=x+4-x+3=7$, so the answer is $\frac{7}{x(x-1)}$.` }],
  ["mistake-cross", { type: "mistake", skillIds: ["u6.solve-rational"], front: T`A student cross-multiplies $\frac{1}{x}+\frac{1}{2}=\frac{3}{4}$. Why is that a mistake?`, back: T`Cross-multiplication is only for ONE fraction equal to ONE fraction. With a sum on a side, use the LCD method: multiply every term by $4x$.` }],
  ["mistake-current", { type: "mistake", skillIds: ["u6.work-problems"], front: T`A boat travels upstream against a current of $c$. A student uses speed $b+c$. What is wrong?`, back: T`Against the current the boat is slowed, so the speed is $b-c$. Downstream (with the current) it is $b+c$.` }],
  ["mistake-hole-asymptote", { type: "mistake", skillIds: ["u6.holes-va"], front: T`A student says $f(x)=\frac{(x-1)(x+2)}{(x-1)(x-3)}$ has vertical asymptotes at $x=1$ and $x=3$. Correct them.`, back: T`$(x-1)$ cancels, so $x=1$ is a HOLE (at $\left(1,-\frac{3}{2}\right)$). Only $x=3$ is a vertical asymptote.` }],
  ["mistake-keep-root", { type: "mistake", skillIds: ["u6.extraneous-rational"], front: T`Solving $\frac{x}{x-2}=\frac{2}{x-2}+3$ gives $x=2$. What do you conclude?`, back: T`$x=2$ is an excluded value, so it is extraneous. The equation has NO solution.`, why: T`Multiplying both sides by $(x-2)$ is multiplying by $0$ when $x=2$.` }],
  ["strategy-solve", { type: "strategy", skillIds: ["u6.solve-rational", "u6.extraneous-rational"], front: T`List the six steps for solving a rational equation.`, back: T`1. Factor the denominators. 2. Write the excluded values. 3. Find the LCD. 4. Multiply every term by the LCD and cancel. 5. Solve what remains. 6. Check every answer against the excluded values.` }],
  ["strategy-simplify", { type: "strategy", skillIds: ["u6.simplify-rational"], front: T`What are the steps to simplify a rational expression?`, back: T`State the excluded values. Factor the GCF first, then trinomials, differences of squares or cubes. Cancel common factors. Reduce the coefficients and leave the answer factored.` }],
  ["strategy-features", { type: "strategy", skillIds: ["u6.rational-graph"], front: T`In what order do you read the features of a rational function from its factored form?`, back: T`Zeros and pass or bounce; y-intercept; vertical asymptotes and same or opposite approach; holes; horizontal asymptote (or slant).` }],
  ["strategy-work", { type: "strategy", skillIds: ["u6.work-problems"], front: T`What is your plan for a "working together" problem?`, back: T`Convert each time to a rate $\frac{1}{\text{time}}$, add (subtract any drain), set equal to $\frac{1}{t}$ or total $1$ job, multiply by the LCD and solve. Check that $t$ is shorter than the fastest time alone.` }],
  ["hole-multiplicity", { type: "concept", skillIds: ["u6.holes-va"], front: T`When does a common factor $(x-a)$ give a hole, and when does it still leave a vertical asymptote? Compare $\frac{x-1}{x-1}$ with $\frac{x-1}{(x-1)^2}$.`, back: T`A hole only if $(x-a)$ cancels completely: it appears in the numerator at least as many times as in the denominator. $\frac{x-1}{(x-1)^2}=\frac{1}{x-1}$ still has $(x-1)$ in the denominator, so $x=1$ is a vertical asymptote, not a hole.` }],
  ["mistake-cross-ha", { type: "mistake", skillIds: ["u6.horizontal-asymptotes"], front: T`A student says a graph can never cross its horizontal asymptote. Give a counterexample.`, back: T`A horizontal asymptote only describes end behavior. $f(x)=\frac{x}{x^2+1}$ has the horizontal asymptote $y=0$ but crosses it at $x=0$. A graph never touches a VERTICAL asymptote.` }],
  ["strategy-hole", { type: "strategy", skillIds: ["u6.holes-va"], front: T`How do you find the coordinates of a hole?`, back: T`Factor and find a factor that cancels completely, $(x-a)$. Then substitute $x=a$ into the SIMPLIFIED function to get $y$. The hole is $(a,\ g(a))$.` }],
  ["strategy-slant", { type: "strategy", skillIds: ["u6.slant-asymptote"], front: T`How do you find the equation of a slant asymptote?`, back: T`Check that the numerator's degree is exactly one more than the denominator's. Divide (long or synthetic division). The quotient $mx+b$ gives $y=mx+b$; ignore the remainder.` }],
  ["strategy-model", { type: "strategy", skillIds: ["u6.work-problems"], front: T`For a model like $C(t)=\frac{50t}{t^2+25}$, how do you find the times when $C(t)=4$, and what do you do with two answers?`, back: T`Set $50t=4(t^2+25)$ and solve the quadratic: $t=2.5$ or $t=10$. Both are valid (the denominator is never $0$). Use the context to interpret each one.` }],
];

export const CARDS: Flashcard[] = specs.map(([slug, spec]) => ({
  id: `u6.card.${slug}`,
  unitId: "u6",
  source: "builtin",
  ...spec,
}));
