import type { TopicNotes } from "@/lib/content/notes-types";

const T = String.raw;

export const notes: TopicNotes = {
  id: "u6-d4-practice",
  unitId: "u6",
  title: "Rational Expression Practice",
  subtitle: "Name the task, pick the matching method, and list the values x cannot be.",
  bigIdea: T`A **rational expression** is a fraction made of polynomials. A mixed practice sheet gives you simplify, multiply, divide, add, subtract and solve problems all together, and the hard part is choosing the right method for each one. The operation symbol (or an equals sign) tells you the method, and the denominators tell you which values of $x$ are not allowed.`,
  before: ["f-fractions", "f-factoring", "f-polynomials", "u6-d1-simplify-multiply-divide", "u6-d2-add-subtract", "u6-d3-solve-rational"],
  videos: [
    {
      youtubeId: "p-JyTt0L-Tk",
      title: "Rational Expressions , Adding, Subtracting, Multiplying, Dividing, Simplifying Complex Fractions",
      seconds: 5902,
      why: T`A long video that covers every operation on rational expressions, including complex fractions. It is a full course, so jump to the operation you are practicing. It goes with **One section per task** and **Task 5 (bonus): complex fractions**.`,
    },
    {
      youtubeId: "1fR_9ke5-n8",
      title: "Solving Rational Equations",
      seconds: 663,
      why: T`Solving equations that contain rational expressions. It goes with **Task 4: solve an equation**.`,
    },
    {
      youtubeId: "ifDEetTq8bM",
      title: "Simplifying Complex Rational Expressions",
      seconds: 766,
      why: T`Simplifying fractions that have fractions inside them. It goes with **Task 5 (bonus): complex fractions**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What this practice is about",
      blocks: [
        {
          type: "text",
          text: T`Mr. Gloade's Day 4 worksheet mixes five kinds of problems: 7 simplify, 6 multiply or divide, 9 add or subtract, 8 solve, and 4 bonus complex fractions. The worksheet header says: "Pay attention to the operation. What are the restricted values? Only solve if you see an equal sign."

Most lost points on a mixed sheet are not algebra slips. They are **wrong-tool** mistakes, such as finding a common denominator for a multiplication, or solving an expression that has no equals sign. So the first skill is reading the problem.`,
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: T`A sum of terms made of numbers and powers of $x$ with whole-number exponents.`,
          example: T`$x^2-4x$ and $x+3$ are polynomials.`,
        },
        {
          type: "term",
          term: "Rational expression",
          meaning: T`A fraction whose top and bottom are polynomials. It is the algebra version of a fraction such as $\dfrac{3}{4}$.`,
          example: T`$\dfrac{x+2}{x-5}$.`,
        },
        {
          type: "term",
          term: "Numerator and denominator",
          meaning: T`In a fraction, the **numerator** is the top number and the **denominator** is the bottom number. The bar between them means "divided by".`,
          example: T`In $\dfrac{3}{4}$ the numerator is $3$ and the denominator is $4$.`,
        },
        {
          type: "term",
          term: "Variable",
          meaning: T`A letter, such as $x$, that stands for a number we do not know yet or that can change.`,
          example: T`In $x+5$, if $x=2$ then the value is $7$.`,
        },
        {
          type: "term",
          term: "Binomial",
          meaning: T`An expression with exactly two terms added or subtracted. Pieces like $(x-4)$ and $(x+3)$ are binomials.`,
        },
        {
          type: "term",
          term: "Greatest common factor (GCF)",
          meaning: T`The biggest piece that divides evenly into every term. Taking it out means writing it in front, with parentheses around what is left.`,
          example: T`In $x^2-4x$ both terms contain $x$, so $x^2-4x=x(x-4)$.`,
        },
        {
          type: "term",
          term: "Difference of squares",
          meaning: T`A subtraction of two perfect squares. It always factors the same way: $a^2-b^2=(a-b)(a+b)$. Here $a$ and $b$ stand for any numbers or expressions.`,
          example: T`$x^2-16=(x-4)(x+4)$, because $16=4^2$.`,
        },
        {
          type: "term",
          term: "Distribute",
          meaning: T`Multiply a number in front of parentheses by every term inside. A minus sign in front counts as multiplying by $-1$, so it changes the sign of **every** term inside.`,
          example: T`$-2(x-2)=-2x+4$.`,
        },
        {
          type: "term",
          term: "Like terms",
          meaning: T`Terms with the same variable part. You can add or subtract them by adding or subtracting the numbers in front.`,
          example: T`$2x+3x=5x$, and $2-3=-1$.`,
        },
        {
          type: "term",
          term: "Factor",
          meaning: T`A piece that is multiplied. To **factor** an expression is to rewrite it as a product.`,
          example: T`$x^2-9=(x-3)(x+3)$. The factors are $(x-3)$ and $(x+3)$.`,
        },
        {
          type: "term",
          term: "Term",
          meaning: T`A piece that is added or subtracted. In $x+5$ the terms are $x$ and $5$. Terms are not factors.`,
        },
        {
          type: "term",
          term: "Restricted value (excluded value)",
          meaning: T`A value of $x$ that makes a denominator equal to $0$. Dividing by $0$ has no answer, so $x$ may never be one of these values.`,
          example: T`In $\dfrac{1}{x-5}$, the value $x=5$ makes $5-5=0$ in the denominator, so $x\neq 5$.`,
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: T`A fraction flipped upside down. The reciprocal of $\dfrac{2}{3}$ is $\dfrac{3}{2}$. A number times its reciprocal is $1$.`,
        },
        {
          type: "term",
          term: "Least common denominator (LCD)",
          meaning: T`The smallest expression that every denominator divides into evenly. It is needed to add, subtract or solve. It is **not** needed to multiply or divide.`,
          example: T`For denominators $(x-1)$ and $(x+1)$ the LCD is $(x-1)(x+1)$.`,
        },
        {
          type: "term",
          term: "Complex fraction",
          meaning: T`A fraction that has fractions in its top, its bottom, or both.`,
          example: T`$\dfrac{\frac{1}{x}}{\frac{2}{3}}$.`,
        },
        {
          type: "term",
          term: "Extraneous solution",
          meaning: T`A number that comes out of the solving steps but does not work in the original equation, usually because it is a restricted value. You must throw it away.`,
        },
      ],
    },
    {
      id: "name-the-task",
      title: "Step 1: name the task",
      blocks: [
        {
          type: "text",
          text: T`Read the instruction and look for clues before you write anything. The clue tells you the task, and the task tells you the method. This table is the whole strategy of the day.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Clue", "Task", "Method", "Answer is"],
              rows: [
                ["One fraction, \"simplify\"", "Simplify", "Factor, cancel", "an expression"],
                ["$\\cdot$ or $\\div$ between fractions", "Multiply or divide", "Factor, flip second (if $\\div$), cancel", "an expression"],
                ["$+$ or $-$ between fractions", "Add or subtract", "LCD, combine numerators", "an expression"],
                ["An $=$ sign", "Solve", "Multiply by LCD, solve, check", "values of $x$"],
                ["Fractions inside a fraction", "Complex fraction", "Simplify top and bottom, divide", "an expression"],
              ],
            },
            caption: T`Find the clue, name the task, then use that task's method. An answer to a non-equation is an expression, not a number.`,
          },
        },
        {
          type: "callout",
          tone: "remember",
          text: T`**Only solve if you see an equals sign.** With no equals sign there is nothing to solve for. You simplify, combine, multiply or divide, and your answer is an expression.`,
        },
      ],
      subsections: [
        {
          id: "same-ingredients",
          title: "Same ingredients, different tasks",
          blocks: [
            {
              type: "text",
              text: T`Look at these two. They use the same fractions.

- $\dfrac{2}{x-1}+\dfrac{3}{x+1}$ has no equals sign. It is an **expression**. You add and keep a fraction as the answer.
- $\dfrac{2}{x-1}+\dfrac{3}{x+1}=1$ has an equals sign. It is an **equation**. You multiply the denominators away and find $x$.

The LCD is the same in both. In the expression you keep it. In the equation you use it to clear the fractions.`,
            },
            {
              type: "table",
              headers: ["Feature", "Expression", "Equation"],
              rows: [
                ["Has an $=$ sign?", "No", "Yes"],
                ["What you do with the LCD", "Rewrite each fraction over it and keep it", "Multiply every term by it so the denominators disappear"],
                ["The answer looks like", T`$\dfrac{5x-1}{(x-1)(x+1)}$`, T`$x=0$ or $x=5$`],
                ["Check by", "Plugging in one allowed number and comparing", "Plugging each answer into the original equation"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "restrictions",
      title: "Step 2: restricted values for every problem",
      blocks: [
        {
          type: "text",
          text: T`Mr. Gloade wants restricted values listed for **every** problem, not only for equations. You find them by looking at the **original** denominators, before you cancel anything.`,
        },
        {
          type: "equation",
          name: "Excluded values of a rational expression",
          formulaId: "u6.excluded-values",
          latex: T`\frac{N(x)}{D(x)}\ \text{is defined only when}\ D(x)\neq 0`,
          inWords: T`A fraction with $N(x)$ on top and $D(x)$ on the bottom has an answer only when the bottom is not zero.`,
          symbols: [
            { symbol: "N(x)", meaning: T`The numerator (top). The notation $N(x)$ is read "N of x" and means "an expression that uses $x$". It is not $N$ times $x$.` },
            { symbol: "D(x)", meaning: T`The denominator (bottom), written the same way.` },
            { symbol: "\\neq", meaning: T`"Is not equal to".` },
            { symbol: "0", meaning: T`Dividing by zero has no answer, so the bottom may never be $0$.` },
          ],
          use: T`Use it on every problem. Factor each original denominator, set each factor equal to $0$, and list the values. In a division, also include the zeros of the divisor's numerator, because it becomes a denominator after you flip.`,
          example: T`For $\dfrac{x-1}{x^2-x-6}$, factor the bottom: $x^2-x-6=(x-3)(x+2)$. Set each factor to $0$: $x-3=0$ gives $x=3$, and $x+2=0$ gives $x=-2$. So $x\neq 3$ and $x\neq -2$.`,
        },
        {
          type: "text",
          text: T`The picture shows why a cancelled factor still counts. After cancelling, $\dfrac{x^2-9}{x^2+5x+6}$ becomes $\dfrac{x-3}{x+2}$. Plot both and they overlap everywhere except at $x=-3$, where the original has a **hole** (a single missing point). That is the value you were told to exclude.`,
        },
        {
          type: "visual",
          visual: {
            kind: "graphing-calculator",
            props: { initial: ["(x^2-9)/(x^2+5*x+6)", "(x-3)/(x+2)"] },
            caption: T`Both curves overlap except where the cancelled factor $(x+3)$ is zero, at $x=-3$. The original curve has a hole there. The shared vertical break at $x=-2$ is the other excluded value.`,
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Mistake:** listing restrictions from the simplified answer. The answer $\dfrac{x-3}{x+2}$ only shows $x\neq -2$, but the original also excludes $x=-3$. **Fix:** factor all original denominators first and write the restrictions before you cancel.`,
        },
        {
          type: "try",
          prompt: T`List every restriction for $\dfrac{x+2}{x-5}\div\dfrac{x-1}{x+3}$.`,
          hint: T`Include the zeros of both denominators and of the numerator of the divisor.`,
          answer: T`$x\neq 5,\ -3,\ 1$. The denominators give $x-5=0$ and $x+3=0$. The divisor is $\dfrac{x-1}{x+3}$, and after flipping, $x-1$ is in a denominator, so $x=1$ is also excluded.`,
        },
      ],
    },
    {
      id: "one-section-per-task",
      title: "One section per task",
      blocks: [
        {
          type: "text",
          text: T`Here is each method from scratch, with the equation behind it. Every one begins the same way: **factor everything you can, and write the restrictions.**`,
        },
      ],
      subsections: [
        {
          id: "task-simplify",
          title: "Task 1: simplify",
          blocks: [
            {
              type: "text",
              text: T`Simplifying a fraction means dividing the top and bottom by the same thing. $\dfrac{6}{9}=\dfrac{2\cdot3}{3\cdot3}=\dfrac{2}{3}$, because $\dfrac{3}{3}=1$. Rational expressions work the same way, but the shared pieces can be binomials such as $(x-4)$.

Steps:

1. Factor out the greatest common factor (GCF) from the top and bottom.
2. Factor what remains (difference of squares, trinomials).
3. Write the restrictions from the original bottom.
4. Cancel factors that appear on both the top and the bottom.`,
            },
            {
              type: "equation",
              name: "Cancelling common factors",
              formulaId: "u6.cancel-factors",
              latex: T`\frac{A\cdot C}{B\cdot C}=\frac{A}{B},\qquad C\neq 0`,
              inWords: T`If the same factor $C$ multiplies the whole top and the whole bottom, you can remove it from both.`,
              symbols: [
                { symbol: "A", meaning: T`What is left on top after you take out $C$.` },
                { symbol: "B", meaning: T`What is left on the bottom after you take out $C$. It is not zero.` },
                { symbol: "C", meaning: T`A common factor. $\dfrac{C}{C}=1$, and multiplying by $1$ changes nothing.` },
                { symbol: "\\cdot", meaning: T`Multiplication.` },
              ],
              use: T`Use it after factoring. It works only on **factors** (things multiplied), never on **terms** (things added).`,
              example: T`$\dfrac{x^2-9}{x^2+5x+6}=\dfrac{(x-3)(x+3)}{(x+2)(x+3)}$. Remove the shared $(x+3)$ to get $\dfrac{x-3}{x+2}$, with $x\neq -2,-3$.`,
            },
            {
              type: "callout",
              tone: "why",
              text: T`Cancelling works because $\dfrac{C}{C}=1$ and anything times $1$ is itself. It does **not** work on terms: in $\dfrac{x+5}{x}$ the $x$ is added to $5$ on top, not multiplied. Try $x=5$: $\dfrac{10}{5}=2$, but "cancelling" would give $5$. They disagree, so cancelling a term is wrong.`,
            },
            {
              type: "example",
              title: "Simplify a fraction",
              problem: T`Simplify $\dfrac{x^2-4x}{x^2-16}$ and state the restrictions.`,
              steps: [
                { text: T`The task is to simplify. Factor the top by taking out the GCF $x$.`, math: T`x^2-4x=x(x-4)` },
                { text: T`Factor the bottom as a difference of squares: $a^2-b^2=(a-b)(a+b)$ with $a=x$ and $b=4$.`, math: T`x^2-16=(x-4)(x+4)` },
                { text: T`Write the restrictions from the original bottom. Set each factor to $0$: $x-4=0$ gives $x=4$ and $x+4=0$ gives $x=-4$.`, math: T`x\neq 4,\ x\neq -4` },
                { text: T`Cancel the common factor $(x-4)$, because $\dfrac{x-4}{x-4}=1$.`, math: T`\frac{x(x-4)}{(x-4)(x+4)}=\frac{x}{x+4}` },
                { text: T`Check with $x=3$, which is allowed. The original is $\dfrac{9-12}{9-16}=\dfrac{-3}{-7}=\dfrac{3}{7}$. The answer is $\dfrac{3}{3+4}=\dfrac{3}{7}$. They match.`, math: T`\tfrac{3}{7}=\tfrac{3}{7}` },
              ],
              answer: T`$\dfrac{x}{x+4}$, with $x\neq \pm 4$.`,
            },
            {
              type: "try",
              prompt: T`Simplify $\dfrac{x^2-9}{x^2-3x}$ and state the restrictions.`,
              hint: T`Factor the top as a difference of squares and take $x$ out of the bottom.`,
              answer: T`The top is $(x-3)(x+3)$. The bottom is $x(x-3)$. The restrictions are $x\neq 0$ and $x\neq 3$. Cancelling $(x-3)$ leaves $\dfrac{x+3}{x}$.`,
            },
          ],
        },
        {
          id: "task-multiply-divide",
          title: "Task 2: multiply or divide",
          blocks: [
            {
              type: "text",
              text: T`To multiply fractions you multiply tops together and bottoms together: $\dfrac{2}{3}\cdot\dfrac{5}{7}=\dfrac{10}{21}$. **No common denominator is needed.** It is easier to factor first and cancel across before multiplying.`,
            },
            {
              type: "equation",
              name: "Multiplying rational expressions",
              formulaId: "u6.multiply-rational",
              latex: T`\frac{A}{B}\cdot\frac{C}{D}=\frac{AC}{BD}`,
              inWords: T`To multiply two fractions, multiply the tops together and multiply the bottoms together.`,
              symbols: [
                { symbol: "A,\\ C", meaning: T`The numerators (tops). They are polynomials.` },
                { symbol: "B,\\ D", meaning: T`The denominators (bottoms). Neither may be $0$.` },
                { symbol: "AC", meaning: T`$A$ times $C$. Writing letters side by side means multiplication.` },
              ],
              use: T`Use it when the operation between fractions is $\cdot$ (times). Factor everything first, cancel a factor on top with the same factor on the bottom of either fraction, then write what is left.`,
              example: T`$\dfrac{2}{3}\cdot\dfrac{9}{4}=\dfrac{2\cdot9}{3\cdot4}=\dfrac{18}{12}=\dfrac{3}{2}$.`,
            },
            {
              type: "text",
              text: T`To divide, you multiply by the **reciprocal** of the second fraction. Check with numbers: how many $\dfrac{1}{2}$s fit in $3$? $3\div\dfrac{1}{2}=3\cdot2=6$.`,
            },
            {
              type: "equation",
              name: "Dividing rational expressions",
              formulaId: "u6.divide-rational",
              latex: T`\frac{A}{B}\div\frac{C}{D}=\frac{A}{B}\cdot\frac{D}{C}`,
              inWords: T`To divide by a fraction, flip the second fraction and multiply.`,
              symbols: [
                { symbol: "A,\\ B", meaning: T`The numerator and denominator of the first fraction.` },
                { symbol: "C,\\ D", meaning: T`The numerator and denominator of the divisor (the fraction you divide by). Neither may be $0$.` },
                { symbol: "\\div", meaning: T`Division.` },
                { symbol: "\\dfrac{D}{C}", meaning: T`The reciprocal of the divisor. Only the **second** fraction is flipped.` },
              ],
              use: T`Use it when the operation is $\div$. Circle the divisor, flip only it, then multiply and cancel. Restrictions come from $B$, $D$ **and** $C$.`,
              example: T`$\dfrac{2}{3}\div\dfrac{4}{5}=\dfrac{2}{3}\cdot\dfrac{5}{4}=\dfrac{10}{12}=\dfrac{5}{6}$.`,
            },
            {
              type: "example",
              title: "Multiply",
              problem: T`Multiply $\dfrac{x+2}{x-3}\cdot\dfrac{x^2-9}{x^2+2x}$ and state the restrictions.`,
              steps: [
                { text: T`The operation is multiply, so no common denominator. Factor the pieces that can be factored. $x^2-9$ is a difference of squares. $x^2+2x$ has the GCF $x$.`, math: T`\frac{x+2}{x-3}\cdot\frac{(x-3)(x+3)}{x(x+2)}` },
                { text: T`Restrictions come from the original denominators $x-3$ and $x(x+2)$. Setting each factor to $0$ gives $3$, $0$ and $-2$.`, math: T`x\neq 3,\ 0,\ -2` },
                { text: T`Cancel $(x+2)$ (top of the first, bottom of the second) and $(x-3)$ (bottom of the first, top of the second).`, math: T`\frac{\cancel{(x+2)}}{\cancel{(x-3)}}\cdot\frac{\cancel{(x-3)}(x+3)}{x\cancel{(x+2)}}=\frac{x+3}{x}` },
                { text: T`Check with $x=1$. The original is $\dfrac{3}{-2}\cdot\dfrac{-8}{3}=\dfrac{-24}{-6}=4$. The answer is $\dfrac{1+3}{1}=4$.`, math: T`4=4` },
              ],
              answer: T`$\dfrac{x+3}{x}$, with $x\neq 3,\,0,\,-2$.`,
            },
            {
              type: "example",
              title: "Divide, with every restriction",
              problem: T`Divide $\dfrac{x^2+3x}{x^2-1}\div\dfrac{x^2-9}{x^2+x}$ and state every restriction.`,
              steps: [
                { text: T`Factor everything. Take $x$ out of $x^2+3x$ and $x^2+x$. Use a difference of squares on $x^2-1$ and $x^2-9$.`, math: T`\frac{x(x+3)}{(x-1)(x+1)}\div\frac{(x-3)(x+3)}{x(x+1)}` },
                { text: T`Restrictions come before flipping. The denominators $(x-1)(x+1)$ and $x(x+1)$ give $1$, $-1$, $0$. The divisor's numerator $(x-3)(x+3)$ gives $3$ and $-3$, since it will land in a denominator.`, math: T`x\neq -3,\ -1,\ 0,\ 1,\ 3` },
                { text: T`Flip only the second fraction and change $\div$ to $\cdot$.`, math: T`\frac{x(x+3)}{(x-1)(x+1)}\cdot\frac{x(x+1)}{(x-3)(x+3)}` },
                { text: T`Cancel $(x+3)$ and $(x+1)$, then multiply the $x$ factors: $x\cdot x=x^2$.`, math: T`\frac{x^2}{(x-1)(x-3)}` },
                { text: T`Check with $x=2$. The original is $\dfrac{10}{3}\div\dfrac{-5}{6}=\dfrac{10}{3}\cdot\dfrac{6}{-5}=-4$. The answer is $\dfrac{4}{(1)(-1)}=-4$.`, math: T`-4=-4` },
              ],
              answer: T`$\dfrac{x^2}{(x-1)(x-3)}$, with $x\neq -3,-1,0,1,3$.`,
            },
            {
              type: "try",
              prompt: T`Multiply $\dfrac{x^2-1}{x}\cdot\dfrac{x^2}{x+1}$ and state the restrictions.`,
              hint: T`Factor $x^2-1$ first. Then cancel $(x+1)$ and one $x$.`,
              answer: T`$\dfrac{(x-1)(x+1)}{x}\cdot\dfrac{x^2}{x+1}=x(x-1)$, with $x\neq 0,\,-1$.`,
            },
          ],
        },
        {
          id: "task-add-subtract",
          title: "Task 3: add or subtract",
          blocks: [
            {
              type: "text",
              text: T`You can only add or subtract pieces of the same size. $\dfrac{1}{2}+\dfrac{1}{3}$ becomes $\dfrac{3}{6}+\dfrac{2}{6}=\dfrac{5}{6}$ after both are rewritten over the common denominator $6$. Rational expressions need the same step.

To find the LCD, factor each denominator, then take every distinct factor once, at its highest power.`,
            },
            {
              type: "equation",
              name: "Building the LCD",
              formulaId: "u6.lcd-build",
              latex: T`\text{LCD}=\prod (\text{each distinct factor})^{\text{highest power}}`,
              inWords: T`The LCD is the product of every different factor that appears in any denominator, each raised to the biggest power it shows up with.`,
              symbols: [
                { symbol: "\\text{LCD}", meaning: T`The least common denominator, left in factored form.` },
                { symbol: "\\prod", meaning: T`A capital Greek letter pi used as a symbol for "multiply all of these together".` },
                { symbol: "\\text{highest power}", meaning: T`The largest exponent that a factor has in any one denominator.` },
              ],
              use: T`Use it before adding, subtracting or clearing fractions in an equation. Factor first.`,
              example: T`For $x^2-x-6=(x-3)(x+2)$ and $x^2+x-2=(x+2)(x-1)$ the shared factor $(x+2)$ is used once. The LCD is $(x-3)(x+2)(x-1)$.`,
            },
            {
              type: "equation",
              name: "Adding and subtracting rational expressions",
              formulaId: "u6.add-rational",
              latex: T`\frac{A}{B}\pm\frac{C}{D}=\frac{A\cdot\frac{L}{B}\ \pm\ C\cdot\frac{L}{D}}{L}`,
              inWords: T`Rewrite both fractions over the LCD by multiplying each top by whatever its bottom is missing, then add or subtract the tops and keep the LCD.`,
              symbols: [
                { symbol: "A,\\ C", meaning: T`The numerators.` },
                { symbol: "B,\\ D", meaning: T`The denominators.` },
                { symbol: "L", meaning: T`The LCD of $B$ and $D$.` },
                { symbol: "\\dfrac{L}{B}", meaning: T`The factor that $B$ is missing from the LCD. Multiplying the top and bottom of the first fraction by it makes the bottom equal $L$.` },
                { symbol: "\\pm", meaning: T`"Plus or minus". The equation holds for both addition and subtraction.` },
              ],
              use: T`Use it when the operation is $+$ or $-$. When subtracting, put the second numerator in parentheses and distribute the minus sign to **every** term in it.`,
              example: T`$\dfrac{1}{2}+\dfrac{1}{3}$ has $L=6$. $\dfrac{1\cdot3+1\cdot2}{6}=\dfrac{5}{6}$.`,
            },
            {
              type: "example",
              title: "Add",
              problem: T`Add $\dfrac{2}{x-1}+\dfrac{3}{x+1}$ and state the restrictions.`,
              steps: [
                { text: T`The plus sign means an LCD is needed. The denominators share no factor, so the LCD is their product. Restrictions come from each denominator.`, math: T`\text{LCD}=(x-1)(x+1),\quad x\neq \pm 1` },
                { text: T`Multiply the top and bottom of each fraction by what its bottom is missing. This is multiplying by $1$, so the value does not change.`, math: T`\frac{2(x+1)}{(x-1)(x+1)}+\frac{3(x-1)}{(x-1)(x+1)}` },
                { text: T`Distribute in each numerator: $2(x+1)=2x+2$ and $3(x-1)=3x-3$. Then add the tops over the one shared bottom.`, math: T`\frac{2x+2+3x-3}{(x-1)(x+1)}` },
                { text: T`Combine like terms: $2x+3x=5x$ and $2-3=-1$. Leave the bottom factored.`, math: T`\frac{5x-1}{(x-1)(x+1)}` },
                { text: T`Check with $x=2$. The original is $\dfrac{2}{1}+\dfrac{3}{3}=3$. The answer is $\dfrac{9}{(1)(3)}=3$.`, math: T`3=3` },
              ],
              answer: T`$\dfrac{5x-1}{(x-1)(x+1)}$, with $x\neq \pm 1$.`,
            },
            {
              type: "example",
              title: "Subtract",
              problem: T`Subtract $\dfrac{3}{x-2}-\dfrac{2}{x+4}$ and state the restrictions.`,
              steps: [
                { text: T`The LCD is $(x-2)(x+4)$. The restrictions are $2$ and $-4$.`, math: T`x\neq 2,\ x\neq -4` },
                { text: T`Rewrite both fractions over the LCD. Put the second numerator in parentheses, because the minus sign will apply to all of it.`, math: T`\frac{3(x+4)-2(x-2)}{(x-2)(x+4)}` },
                { text: T`Distribute: $3(x+4)=3x+12$ and $-2(x-2)=-2x+4$. The minus changes the sign of **both** terms, so $-2\cdot(-2)=+4$.`, math: T`\frac{3x+12-2x+4}{(x-2)(x+4)}` },
                { text: T`Combine like terms: $3x-2x=x$ and $12+4=16$.`, math: T`\frac{x+16}{(x-2)(x+4)}` },
                { text: T`Check with $x=1$. The original is $\dfrac{3}{-1}-\dfrac{2}{5}=-3-0.4=-3.4$. The answer is $\dfrac{17}{(-1)(5)}=-3.4$.`, math: T`-3.4=-3.4` },
              ],
              answer: T`$\dfrac{x+16}{(x-2)(x+4)}$, with $x\neq 2,\,-4$.`,
            },
            {
              type: "text",
              text: T`When one denominator is the reverse of another, such as $(3-x)$ and $(x-3)$, factor out $-1$ to make them match.`,
            },
            {
              type: "equation",
              name: "Opposite binomials",
              formulaId: "u6.opposite-binomials",
              latex: T`a-x=-(x-a),\qquad \frac{a-x}{x-a}=-1\ \ (x\neq a)`,
              inWords: T`Reversing the order of a subtraction gives the opposite. A reversed pair divided by each other is $-1$.`,
              symbols: [
                { symbol: "a", meaning: T`A fixed number.` },
                { symbol: "x", meaning: T`The variable.` },
                { symbol: "-(x-a)", meaning: T`The opposite of $x-a$. The minus sign changes both terms: $-(x-a)=-x+a$.` },
              ],
              use: T`Use it to cancel or to find a common denominator when you see $(a-x)$ next to $(x-a)$.`,
              example: T`With $a=5$ and $x=2$: $\dfrac{5-2}{2-5}=\dfrac{3}{-3}=-1$.`,
            },
            {
              type: "try",
              prompt: T`Add $\dfrac{1}{x}+\dfrac{1}{x+2}$ and state the restrictions.`,
              hint: T`The LCD is $x(x+2)$.`,
              answer: T`$\dfrac{(x+2)+x}{x(x+2)}=\dfrac{2x+2}{x(x+2)}=\dfrac{2(x+1)}{x(x+2)}$, with $x\neq 0,\,-2$.`,
            },
          ],
        },
        {
          id: "task-solve",
          title: "Task 4: solve an equation",
          blocks: [
            {
              type: "text",
              text: T`A rational equation has an $=$ sign. To solve it, clear the fractions: multiply **every** term on both sides by the LCD. Each denominator cancels, and you are left with an ordinary equation. Then check every answer against the restrictions.

Steps:

1. Write the restrictions from the original denominators.
2. Multiply every term by the LCD.
3. Solve the resulting equation. If it has an $x^2$ in it (a **quadratic** equation), move everything to one side so the other side is $0$, then factor.
4. Throw out any answer that is a restricted value, and check the rest in the original.`,
            },
            {
              type: "equation",
              name: "Cross-multiplication",
              formulaId: "u6.cross-multiply",
              latex: T`\frac{a}{b}=\frac{c}{d}\ \Longrightarrow\ ad=bc`,
              inWords: T`If one fraction equals another fraction, then top of the first times bottom of the second equals bottom of the first times top of the second.`,
              symbols: [
                { symbol: "a,\\ c", meaning: T`The numerators.` },
                { symbol: "b,\\ d", meaning: T`The denominators. Neither is $0$.` },
                { symbol: "\\Longrightarrow", meaning: T`"Leads to" or "implies".` },
              ],
              use: T`Use it only when each side is **exactly one fraction**. With two or more fractions on a side, use the LCD method.`,
              example: T`$\dfrac{3}{x}=\dfrac{6}{x+2}$ gives $3(x+2)=6x$, so $3x+6=6x$, so $6=3x$ and $x=2$. Check: $\dfrac{3}{2}$ and $\dfrac{6}{4}$ are both $1.5$.`,
            },
            {
              type: "example",
              title: "Solve with an equals sign",
              problem: T`Solve $\dfrac{2}{x-1}+\dfrac{3}{x+1}=1$.`,
              steps: [
                { text: T`There is an equals sign, so we solve. Write the restrictions first.`, math: T`x\neq 1,\ x\neq -1` },
                { text: T`Multiply every term, including the $1$ on the right, by the LCD $(x-1)(x+1)$. Each denominator cancels.`, math: T`2(x+1)+3(x-1)=(x-1)(x+1)` },
                { text: T`Expand both sides. The left is $2x+2+3x-3=5x-1$. The right is $x^2-1$.`, math: T`5x-1=x^2-1` },
                { text: T`Move everything to one side so one side is $0$: subtract $5x$ and add $1$.`, math: T`0=x^2-5x` },
                { text: T`Factor out $x$. A product is $0$ only when one factor is $0$.`, math: T`x(x-5)=0\ \Rightarrow\ x=0\ \text{or}\ x=5` },
                { text: T`Neither $0$ nor $5$ is a restricted value. Check in the original. For $x=5$: $\dfrac{2}{4}+\dfrac{3}{6}=\dfrac{1}{2}+\dfrac{1}{2}=1$. For $x=0$: $\dfrac{2}{-1}+\dfrac{3}{1}=-2+3=1$.`, math: T`x=0,\ x=5` },
              ],
              answer: T`$x=0$ or $x=5$.`,
            },
            {
              type: "example",
              title: "Solve and reject an extraneous solution",
              problem: T`Solve $\dfrac{x^2}{x-2}=\dfrac{4}{x-2}$.`,
              steps: [
                { text: T`Restriction from the denominators: $x-2=0$ gives $x=2$.`, math: T`x\neq 2` },
                { text: T`Multiply both sides by $(x-2)$. The denominators cancel.`, math: T`x^2=4` },
                { text: T`Take the square root. Both $2$ and $-2$ square to $4$, so there are two candidates.`, math: T`x=2\ \text{or}\ x=-2` },
                { text: T`$x=2$ is a restricted value, so it is **extraneous**. It makes both denominators $0$, so it cannot be an answer.`, math: T`x=2\ \text{rejected}` },
                { text: T`Check $x=-2$ in the original. The left is $\dfrac{4}{-4}=-1$. The right is $\dfrac{4}{-4}=-1$.`, math: T`-1=-1` },
              ],
              answer: T`$x=-2$ only.`,
            },
            {
              type: "try",
              prompt: T`Solve $\dfrac{x}{x-3}=\dfrac{3}{x-3}$.`,
              hint: T`Multiply both sides by $x-3$, then compare your answer with the restriction.`,
              answer: T`Multiplying by $(x-3)$ gives $x=3$. But $x=3$ is a restricted value (it makes the denominator $0$), so it is extraneous. There is **no solution**.`,
            },
          ],
        },
        {
          id: "task-complex",
          title: "Task 5 (bonus): complex fractions",
          blocks: [
            {
              type: "text",
              text: T`A complex fraction has fractions stacked inside it. The long fraction bar means **divide**. Combine the top into one fraction, combine the bottom into one fraction, then flip the bottom and multiply.`,
            },
            {
              type: "equation",
              name: "Complex fractions",
              formulaId: "u6.complex-fraction",
              latex: T`\frac{\ \frac{A}{B}\ }{\frac{C}{D}}=\frac{A}{B}\cdot\frac{D}{C}=\frac{AD}{BC}`,
              inWords: T`A fraction on top of a fraction means "top divided by bottom", so flip the bottom fraction and multiply.`,
              symbols: [
                { symbol: "A,\\ B", meaning: T`The numerator and denominator of the **top** small fraction.` },
                { symbol: "C,\\ D", meaning: T`The numerator and denominator of the **bottom** small fraction. $C$ is not $0$.` },
                { symbol: "AD,\\ BC", meaning: T`$A$ times $D$, and $B$ times $C$.` },
              ],
              use: T`Use it when fractions are inside a fraction. Restrictions come from every small denominator and from the bottom expression being $0$.`,
              example: T`$\dfrac{\frac{1}{2}}{\frac{3}{4}}=\dfrac{1}{2}\cdot\dfrac{4}{3}=\dfrac{4}{6}=\dfrac{2}{3}$.`,
            },
            {
              type: "example",
              title: "A complex fraction",
              problem: T`Simplify $\dfrac{1-\frac{4}{x^2}}{1-\frac{2}{x}}$.`,
              steps: [
                { text: T`Restrictions: the small denominators $x^2$ and $x$ give $x\neq 0$. The whole bottom cannot be $0$: $1-\dfrac{2}{x}=0$ means $x=2$.`, math: T`x\neq 0,\ x\neq 2` },
                { text: T`Combine the top over its own LCD $x^2$. Write $1=\dfrac{x^2}{x^2}$, so $1-\dfrac{4}{x^2}=\dfrac{x^2-4}{x^2}$.`, math: T`\text{top}=\frac{x^2-4}{x^2}` },
                { text: T`Combine the bottom over its LCD $x$: $1-\dfrac{2}{x}=\dfrac{x-2}{x}$.`, math: T`\text{bottom}=\frac{x-2}{x}` },
                { text: T`The long bar means divide. Flip the bottom fraction and multiply.`, math: T`\frac{x^2-4}{x^2}\cdot\frac{x}{x-2}` },
                { text: T`Factor the difference of squares $x^2-4=(x-2)(x+2)$ and cancel $(x-2)$ and one $x$.`, math: T`\frac{(x-2)(x+2)}{x^2}\cdot\frac{x}{x-2}=\frac{x+2}{x}` },
                { text: T`Check with $x=4$. The original is $\dfrac{1-\frac{4}{16}}{1-\frac{2}{4}}=\dfrac{0.75}{0.5}=1.5$. The answer is $\dfrac{6}{4}=1.5$.`, math: T`1.5=1.5` },
              ],
              answer: T`$\dfrac{x+2}{x}$, with $x\neq 0,\,2$.`,
            },
            {
              type: "try",
              prompt: T`Simplify $\dfrac{1+\frac{1}{x}}{1-\frac{1}{x^2}}$ and state the restrictions.`,
              hint: T`Top: $\dfrac{x+1}{x}$. Bottom: $\dfrac{x^2-1}{x^2}$.`,
              answer: T`$\dfrac{x+1}{x}\cdot\dfrac{x^2}{(x-1)(x+1)}=\dfrac{x}{x-1}$, with $x\neq 0,\,1,\,-1$. (The bottom is $0$ at $x=\pm1$.)`,
            },
          ],
        },
      ],
    },
    {
      id: "choose-method",
      title: "Choosing the method: side by side",
      blocks: [
        {
          type: "table",
          headers: ["Task", "Common denominator?", "Flip a fraction?", "Where restrictions come from", "Answer"],
          rows: [
            ["Simplify", "No", "No", "Original denominator", "Expression"],
            ["Multiply", "No", "No", "All original denominators", "Expression"],
            ["Divide", "No", "Yes, only the second", T`All denominators and the divisor's numerator`, "Expression"],
            ["Add or subtract", "Yes, keep it", "No", "All original denominators", "Expression"],
            ["Solve ($=$)", "Yes, multiply by it", "No", "All original denominators", T`Values of $x$, minus extraneous ones`],
            ["Complex fraction", "Sometimes inside", "Yes, the bottom fraction", "Every small denominator and the whole bottom", "Expression"],
          ],
          caption: T`Only add, subtract and solve need an LCD. Only divide and complex fractions flip.`,
        },
        {
          type: "callout",
          tone: "tip",
          text: T`**Check your own work.** Pick a number that is not excluded, such as $x=2$, and plug it into the original problem and into your answer. They should match. For an equation, plug each answer into the ORIGINAL equation, not the simplified one.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            [T`Solving an expression: setting $\dfrac{2}{x-1}+\dfrac{3}{x+1}$ equal to $0$`, "With no equals sign there is nothing to solve for", "Circle the equals sign. None means the answer is an expression"],
            ["Finding a common denominator for a multiplication", "Only addition and subtraction need matching pieces", "Read the operation symbol first"],
            ["Listing restrictions from the simplified answer", "A cancelled factor still excludes its zero", "Factor all original denominators first"],
            [T`Dropping a negative: $3(x+4)-2(x-2)=3x+12-2x-4$`, T`The minus reaches both terms: $-2(x-2)=-2x+4$`, "Put the second numerator in parentheses and distribute"],
            [T`Cancelling terms: $\dfrac{x+5}{x}=5$`, "Only factors cancel", "Factor, then cancel"],
            ["Keeping an extraneous answer", "A restricted value makes a denominator $0$", "Compare every answer to the restrictions"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: T`**Mistake:** flipping the first fraction in a division, or flipping both. **Fix:** only the fraction after the $\div$ is flipped, and the $\div$ becomes $\cdot$.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            T`The Day 4 sheet is mixed on purpose. The first job on every problem is to name the operation.`,
            T`Mr. Gloade wants **restricted values listed for every problem**, rational answers left in **factored form**, and equation answers written as $x=\dots$.`,
            T`The hints page gives **final answers only**, so show all of your work.`,
            T`On the EOC, expect questions like "which value is excluded" or "which step in this solution is valid", along with solving and simplifying.`,
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to do", "Watch for"],
    rows: [
      [T`**Name the task**`, T`Read the operation or the $=$ sign and use that method`, T`Only solve if there is an equals sign`],
      [T`**Restrictions**`, T`Factor each original denominator, set each factor to $0$, list $x\neq\dots$`, T`In a division, include the divisor's numerator`],
      [T`**Simplify**`, T`Factor, then cancel common factors`, T`Cancel factors, never terms`],
      [T`**Multiply or divide**`, T`Factor, flip only the second fraction if dividing, cancel across`, T`No common denominator is needed`],
      [T`**Add or subtract**`, T`Find the LCD, rewrite each fraction, combine numerators`, T`Distribute the minus sign to every term`],
      [T`**Solve**`, T`Multiply every term by the LCD, solve, then check`, T`Reject answers that are restricted values`],
      [T`**Complex fraction**`, T`Combine top, combine bottom, flip the bottom and multiply`, T`The long bar means divide`],
    ],
    caption: T`Name the task, list the restrictions, use the matching method, then check with a number.`,
  },
  practice: [
    "u6.rational-domain.excluded",
    "u6.rational-domain.select",
    "u6.simplify-rational.cancel",
    "u6.simplify-rational.valid-step",
    "u6.multiply-divide-rational.multiply",
    "u6.multiply-divide-rational.divide",
    "u6.add-subtract-rational.combine",
    "u6.add-subtract-rational.lcd",
    "u6.complex-fractions.simplify",
    "u6.solve-rational.linear",
    "u6.solve-rational.quadratic",
    "u6.extraneous-rational.reject",
  ],
};
