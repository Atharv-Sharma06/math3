import type { TopicNotes } from "@/lib/content/notes-types";

const r = String.raw;

export const notes: TopicNotes = {
  id: "u1-d6-inverses-algebraic",
  unitId: "u1",
  title: "Finding Inverse Functions Algebraically",
  subtitle: "How to build the rule that undoes a function, and how to prove it works.",
  bigIdea: r`An **inverse function** is a function that undoes another function: if $f$ turns 2 into 1, the inverse turns 1 back into 2. To find the rule for it, you swap the letters $x$ and $y$ and solve for $y$. You then check the answer by feeding each function into the other and confirming that you get back the number you started with.`,
  before: ["f-variables-expressions", "f-solving-equations", "f-fractions", "f-exponents-roots", "f-quadratics", "f-functions", "u1-d5-graphing-inverses"],
  videos: [
    {
      youtubeId: "2zeYEx4eTdc",
      title: "How To Find The Inverse of a Function",
      seconds: 696,
      why: r`How to find the inverse of a function by working with its formula. Watch it with **The method: four steps** and **Worked examples**.`,
    },
    {
      youtubeId: "6QamgSPprjA",
      title: "Verifying Inverse Functions | Precalculus",
      seconds: 726,
      why: r`How to check whether two functions are inverses. Goes with **Proving two functions are inverses**.`,
    },
    {
      youtubeId: "ZFPkQkURSxk",
      title: "Composite Functions",
      seconds: 323,
      why: r`A short look at composite functions, where one function is put inside another. Goes with **Composition: one function inside another**.`,
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What an inverse is and why you care",
      blocks: [
        {
          type: "text",
          text: r`Many things in life can be undone. You can tie a shoe and untie it. You can add 5 to a number and then subtract 5. A math **function** is a rule that does something to a number, so it is natural to ask for the rule that undoes it.`,
        },
        {
          type: "term",
          term: "Function",
          meaning: r`A rule that takes one number in and gives exactly one number out. The number you put in is the **input** and the number you get back is the **output**.`,
          example: r`The rule "double the number, then add 1" turns the input 4 into the output $2\times4+1=9$.`,
        },
        {
          type: "term",
          term: "Inverse function",
          meaning: r`The function that undoes a given function. If $f$ sends an input to an output, the inverse sends that output back to the same input.`,
          example: r`If $f$ sends 4 to 9, then the inverse of $f$ sends 9 back to 4.`,
        },
        {
          type: "text",
          text: r`Why you care:

- Reversing a rule answers questions that run backward. If a taxi fare rule tells you the cost for a given number of miles, the inverse tells you how many miles you can ride for a given budget.
- Later in this course, **logarithms** are the inverses of exponential functions, and the same method is used.
- Inverses are on the unit test written by Mr. Gloade (the teacher whose course these notes follow) and on the End-of-Course (EOC) exam.`,
        },
      ],
    },
    {
      id: "the-words",
      title: "The words and symbols you need",
      blocks: [
        {
          type: "text",
          text: r`Learn these words first. The rest of the notes use them over and over.`,
        },
        {
          type: "term",
          term: "Function notation $f(x)$",
          meaning: r`$f(x)$ is read "f of x". The letter $f$ is the **name** of the function. The $x$ in the brackets is the **input**. It does not mean $f$ times $x$. The whole thing $f(x)$ stands for the output.`,
          example: r`If $f(x)=3x-5$, then $f(2)=3\times2-5=6-5=1$. The input is 2 and the output is 1.`,
        },
        {
          type: "term",
          term: "$y$",
          meaning: r`Another name for the output. Writing $y=3x-5$ says the same thing as $f(x)=3x-5$. You will often swap between the two names.`,
        },
        {
          type: "term",
          term: "Domain and range",
          meaning: r`The **domain** is the set of all inputs a function accepts. The **range** is the set of all outputs it can produce.`,
          example: r`The square root $\sqrt{x}$ only accepts $x\ge0$ (you cannot take the square root of a negative number yet), so its domain is $x\ge0$. Its outputs are also $0$ or more, so its range is $y\ge0$.`,
        },
        {
          type: "term",
          term: "Inverse notation $f^{-1}$",
          meaning: r`$f^{-1}$ is read "f inverse". The small raised $-1$ is **not** an exponent here. It does **not** mean $\dfrac{1}{f}$. It is only the name of the inverse function.`,
          example: r`If $f(2)=1$ then $f^{-1}(1)=2$.`,
        },
        {
          type: "term",
          term: "One-to-one function",
          meaning: r`A function where different inputs always give different outputs. Only a one-to-one function has an inverse that is also a function, because each output then points back to exactly one input.`,
          example: r`$f(x)=3x-5$ is one-to-one. $f(x)=x^2$ is not, because both $2$ and $-2$ give 4.`,
        },
        {
          type: "term",
          term: "Composition $f(g(x))$",
          meaning: r`Using one function's output as another function's input. You work from the inside out: first $g$, then $f$. It is also written $(f\circ g)(x)$, where the small circle $\circ$ means "composed with".`,
          example: r`If $g(x)=x+1$ and $f(x)=2x$, then $f(g(3))$: first $g(3)=4$, then $f(4)=8$.`,
        },
        {
          type: "term",
          term: "Relation",
          meaning: r`Any set of input and output pairs. A function is a relation where each input has exactly one output. A relation that gives two outputs for one input is **not** a function.`,
          example: r`The pairs $(4,2)$ and $(4,-2)$ are a relation but not a function, because the input 4 gives two outputs.`,
        },
        {
          type: "term",
          term: "Parabola and vertex",
          meaning: r`A **parabola** is the U-shaped graph of a squared function, such as $y=x^2$. Its **vertex** is the turning point, the lowest point of a U that opens up.`,
          example: r`The graph of $y=(x-3)^2-4$ is a U with its vertex at $(3,-4)$.`,
        },
        {
          type: "term",
          term: "Rational function",
          meaning: r`A function written as a fraction with $x$ in the bottom. The bottom can never be 0, because you cannot divide by 0.`,
          example: r`$f(x)=\dfrac{2x+1}{x-3}$ is rational, and $x=3$ is not allowed because it makes the bottom 0.`,
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: r`The reciprocal of a number is 1 divided by that number.`,
          example: r`The reciprocal of 4 is $\dfrac{1}{4}$.`,
        },
        {
          type: "term",
          term: "Identity function",
          meaning: r`The function $y=x$, which returns whatever you put in. When two functions truly undo each other, putting one inside the other gives this function.`,
        },
      ],
    },
    {
      id: "the-picture",
      title: "The picture: undo the steps in reverse order",
      blocks: [
        {
          type: "text",
          text: r`Look at a picture first. Think of $f(x)=3x-5$ as a short recipe. It does two things to the input $x$, in this order.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["Step", "What $f(x)=3x-5$ does", "What the inverse must do"],
              rows: [
                ["Start", "Take the input $x$", "Take the output of $f$"],
                ["First step of $f$", "Multiply by 3", "Done last: divide by 3"],
                ["Second step of $f$", "Subtract 5", "Done first: add 5"],
              ],
              caption: "The inverse undoes the steps in the opposite order, and each step is replaced by its opposite operation.",
            },
          },
        },
        {
          type: "list",
          items: [
            r`**Opposite operations:** addition and subtraction undo each other. Multiplication and division undo each other. Squaring and square roots undo each other (with care, see below). Cubing and cube roots undo each other.`,
            r`**Reverse order:** you put on socks and then shoes. To undo that, you take off shoes first and then socks. The last step of $f$ is the first step of the inverse.`,
          ],
        },
        {
          type: "text",
          text: r`Now the second picture. Swapping inputs and outputs is the whole idea. Here are four pairs of $f$ and the matching pairs of $f^{-1}$.`,
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: [r`$f$: input $x$`, "$-1$", "$0$", "$2$", "$3$"],
              rows: [
                [r`$f$: output $f(x)=3x-5$`, "$-8$", "$-5$", "$1$", "$4$"],
                [r`$f^{-1}$: input`, "$-8$", "$-5$", "$1$", "$4$"],
                [r`$f^{-1}$: output`, "$-1$", "$0$", "$2$", "$3$"],
              ],
              caption: "The last two rows are the first two rows with inputs and outputs traded. For example, 3(2) - 5 = 1, so f(2) = 1 and f^-1(1) = 2.",
            },
          },
        },
        {
          type: "text",
          text: r`On a graph, swapping $x$ and $y$ in every point flips the picture over the dashed line $y=x$, like a mirror. The point $(2,1)$ on $f$ becomes $(1,2)$ on $f^{-1}$. Use this to check any inverse you find.`,
        },
        {
          type: "visual",
          visual: {
            kind: "inverse-visualizer",
            props: { preset: "linear" },
            caption: "Move along the original graph and watch the mirror point on the inverse.",
          },
        },
        {
          type: "callout",
          tone: "why",
          text: r`**Why swapping $x$ and $y$ works.** In $y=f(x)$, $x$ is the input and $y$ is the output. The inverse reverses the roles: its input is the old output and its output is the old input. If you swap the letters first, the new $x$ is the input of the inverse and the new $y$ is its output. Solving for $y$ then gives the rule that takes the new input to the new output.`,
        },
      ],
    },
    {
      id: "the-equations",
      title: "The equations, one at a time",
      blocks: [
        {
          type: "text",
          text: r`Three main equations are used on this page. Then come a few special versions that you need for squares and linear functions.`,
        },
      ],
      subsections: [
        {
          id: "eq-inverse-steps",
          title: "Finding the inverse",
          blocks: [
            {
              type: "equation",
              name: "Finding an inverse algebraically",
              latex: r`y = f(x) \;\to\; x = f(y) \;\to\; \text{solve for } y \;\to\; f^{-1}(x)`,
              inWords: r`Write the function with $y$. Swap $x$ and $y$. Solve the new equation for $y$. The answer is the inverse, written $f^{-1}(x)$.`,
              symbols: [
                { symbol: "y", meaning: r`The output. It stands in for $f(x)$ at the start and for $f^{-1}(x)$ at the end.` },
                { symbol: "x", meaning: r`The input. After the swap it is the input of the inverse, which is an output of $f$.` },
                { symbol: "f(x)", meaning: r`The original function, read "f of x". The output you get when you put $x$ into $f$.` },
                { symbol: r`\to`, meaning: "An arrow meaning 'then do the next step'. It is not a math operation." },
                { symbol: r`f^{-1}(x)`, meaning: r`The inverse function, read "f inverse of x". The $-1$ is a name tag, not an exponent and not a reciprocal.` },
              ],
              use: r`Use it for any one-to-one function that is given by a formula. Undo the operations in reverse order. If a square or a root is involved, state a domain restriction. The domain of $f^{-1}$ is the range of $f$.`,
              example: r`For $f(x)=2x$: $y=2x$, swap to $x=2y$, divide both sides by 2 to get $y=\dfrac{x}{2}$. So $f^{-1}(x)=\dfrac{x}{2}$.`,
              formulaId: "u1.inverse-steps",
            },
            {
              type: "equation",
              name: "Inverse of a linear function",
              latex: r`f(x) = mx + b \quad\Longrightarrow\quad f^{-1}(x) = \frac{x - b}{m}`,
              inWords: r`If a line has slope $m$ and starts at $b$, its inverse subtracts $b$ and then divides by $m$.`,
              symbols: [
                { symbol: "m", meaning: r`The slope of the line. It is the number multiplying $x$. It must not be 0.` },
                { symbol: "b", meaning: r`The $y$-intercept, the number added at the end.` },
                { symbol: r`\Longrightarrow`, meaning: "'Leads to'. The right side follows from the left side." },
                { symbol: r`\dfrac{x-b}{m}`, meaning: r`A fraction. The top is $x-b$ and the whole top is divided by $m$.` },
              ],
              use: r`A shortcut for any line that is not horizontal ($m\ne0$). It comes from applying the four steps to $y=mx+b$. A horizontal line is not one-to-one, so it has no inverse function.`,
              example: r`For $f(x)=3x-5$, $m=3$ and $b=-5$. Then $f^{-1}(x)=\dfrac{x-(-5)}{3}=\dfrac{x+5}{3}$.`,
            },
          ],
        },
        {
          id: "eq-undo-square",
          title: "Undoing a square",
          blocks: [
            {
              type: "text",
              text: r`Squaring is not undone by one number. Both $3^2=9$ and $(-3)^2=9$. So when you undo a square, two answers appear. This is why the square is the place where most domain restrictions come from.`,
            },
            {
              type: "equation",
              name: "Undoing a square",
              latex: r`y^2 = c \quad\Longrightarrow\quad y = \pm\sqrt{c}\;\;(c \ge 0)`,
              inWords: r`If a number squared equals $c$, the number is either the positive square root of $c$ or the negative square root of $c$.`,
              symbols: [
                { symbol: "y", meaning: "The unknown number that was squared." },
                { symbol: "c", meaning: r`A number or an expression. It must be 0 or more, because a square is never negative.` },
                { symbol: r`\sqrt{c}`, meaning: r`The square root of $c$: the non-negative number whose square is $c$.` },
                { symbol: r`\pm`, meaning: r`Read "plus or minus". It means you get two answers: $+\sqrt{c}$ and $-\sqrt{c}$.` },
                { symbol: r`\ge`, meaning: "Greater than or equal to." },
              ],
              use: r`Use it when the swapped equation has the unknown inside a square, such as $x=(y-3)^2-4$. Then use the original function's domain to choose one sign.`,
              example: r`$y^2=25$ gives $y=\pm\sqrt{25}=\pm5$, so $y=5$ or $y=-5$. Check: $5^2=25$ and $(-5)^2=25$.`,
            },
            {
              type: "equation",
              name: "Inverse of a restricted squared binomial",
              latex: r`f(x) = (x-h)^2 + k,\; x \ge h \quad\Longrightarrow\quad f^{-1}(x) = h + \sqrt{x-k},\; x \ge k`,
              inWords: r`If you keep only the right half of a parabola that has its turning point at $(h,k)$, the inverse is $h$ plus the square root of ($x$ minus $k$). It is defined for $x$ at least $k$.`,
              symbols: [
                { symbol: "h", meaning: r`The $x$-coordinate of the vertex (the turning point of the parabola).` },
                { symbol: "k", meaning: r`The $y$-coordinate of the vertex. It is also the lowest output, so the range of $f$ is $y\ge k$.` },
                { symbol: r`(x-h)^2`, meaning: r`The quantity $x-h$ multiplied by itself.` },
                { symbol: r`x\ge h`, meaning: "The restriction that keeps only the right half of the parabola, so the function is one-to-one." },
                { symbol: r`x\ge k`, meaning: r`The domain of the inverse. It equals the range of $f$.` },
              ],
              use: r`Use it when the function is a squared binomial plus a number and its domain is restricted to $x\ge h$. If the restriction is $x\le h$, use $h-\sqrt{x-k}$ instead (the minus branch).`,
              example: r`For $f(x)=(x-3)^2-4$ with $x\ge3$: $h=3$ and $k=-4$, so $f^{-1}(x)=3+\sqrt{x-(-4)}=3+\sqrt{x+4}$ for $x\ge-4$.`,
            },
          ],
        },
        {
          id: "eq-composition",
          title: "Composition: one function inside another",
          blocks: [
            {
              type: "equation",
              name: "Composition of functions",
              latex: r`(f \circ g)(x) = f\big(g(x)\big)`,
              inWords: r`$f$ composed with $g$ of $x$ means: put $x$ into $g$ first, then put the result into $f$.`,
              symbols: [
                { symbol: r`\circ`, meaning: r`The composition symbol, a small circle. Read "composed with" or "after".` },
                { symbol: "g(x)", meaning: "The inner function. It is evaluated first." },
                { symbol: "f", meaning: r`The outer function. It is applied to the output $g(x)$.` },
                { symbol: r`\big(\ \big)`, meaning: "Large brackets that keep the inside together. They are only brackets." },
              ],
              use: r`Use it whenever the output of one function feeds another. Replace every $x$ in $f$ with the whole rule for $g$, in brackets, and then simplify. The order matters: $f(g(x))$ and $g(f(x))$ are usually different. The inputs allowed are those $x$ that $g$ accepts and whose output $g(x)$ is also accepted by $f$. For example, with $f(x)=\sqrt{x}$ and $g(x)=x-4$, $f(g(x))=\sqrt{x-4}$ needs $x\ge4$.`,
              example: r`$f(x)=2x+3$ and $g(x)=x^2-1$. $g(2)=4-1=3$. Then $f(3)=2\times3+3=9$. So $f(g(2))=9$.`,
              formulaId: "u1.composition",
            },
          ],
        },
        {
          id: "eq-undo-each-other",
          title: "Inverses undo each other",
          blocks: [
            {
              type: "equation",
              name: "Inverse functions undo each other",
              latex: r`f\big(f^{-1}(x)\big) = x \quad\text{and}\quad f^{-1}\big(f(x)\big) = x`,
              inWords: r`Put the inverse inside $f$ and you get $x$ back. Put $f$ inside the inverse and you also get $x$ back.`,
              symbols: [
                { symbol: "f", meaning: "The original one-to-one function." },
                { symbol: r`f^{-1}`, meaning: "Its inverse function." },
                { symbol: "x", meaning: r`Any allowed input. The right side is the identity function $y=x$.` },
                { symbol: r`\text{and}`, meaning: "Both equalities must be true. One is not enough." },
              ],
              use: r`Use it to prove two functions are inverses: compute **both** compositions and check that each simplifies to $x$. If restricted domains are involved, the equalities only have to hold on those domains.`,
              example: r`$f(x)=2x$ and $g(x)=\dfrac{x}{2}$. $f(g(x))=2\times\dfrac{x}{2}=x$. $g(f(x))=\dfrac{2x}{2}=x$. Both are $x$, so they are inverses.`,
              formulaId: "u1.inverse-composition",
            },
            {
              type: "equation",
              name: "Domain and range swap",
              latex: r`\text{domain of } f^{-1} = \text{range of } f, \qquad \text{range of } f^{-1} = \text{domain of } f`,
              inWords: r`The inputs the inverse accepts are exactly the outputs of the original, and the outputs of the inverse are the inputs of the original.`,
              symbols: [
                { symbol: r`f^{-1}`, meaning: "The inverse function." },
                { symbol: r`\text{domain}`, meaning: "The set of allowed inputs." },
                { symbol: r`\text{range}`, meaning: "The set of possible outputs." },
              ],
              use: r`Use it to write the restriction that goes next to an inverse. Find the range of $f$ first (from a vertex or from the fact that a root is never negative), and that is your domain for $f^{-1}$.`,
              example: r`$f(x)=\sqrt{x-5}+8$ has range $y\ge8$ (a root is at least 0, and then 8 is added). So $f^{-1}$ has domain $x\ge8$.`,
            },
          ],
        },
      ],
    },
    {
      id: "the-method",
      title: "The method: four steps",
      blocks: [
        {
          type: "text",
          text: r`This is the method Mr. Gloade teaches. Follow it in this order every time.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Replace** $f(x)$ with $y$. This only changes the name of the output.`,
            r`**Switch** $x$ and $y$ everywhere. This reverses the roles of input and output.`,
            r`**Solve** for $y$. Undo the operations in the reverse order of how they were applied, and do each undo to **both whole sides** of the equation.`,
            r`**Replace** $y$ with $f^{-1}(x)$. This names the answer, and you then add any domain restriction.`,
          ],
        },
        {
          type: "text",
          text: r`Step 3 is where you do the algebra. The table shows which operation undoes which.`,
        },
        {
          type: "table",
          headers: ["If the equation has", "Undo it by", "Watch for"],
          rows: [
            [r`$+\,a$`, r`Subtract $a$ from both sides`, "Do it to the whole side"],
            [r`$-\,a$`, r`Add $a$ to both sides`, "Do it to the whole side"],
            [r`Multiplied by $a$`, r`Divide **every term** on the other side by $a$`, r`$\dfrac{x+5}{3}$ is not $x+\dfrac{5}{3}$`],
            [r`Divided by $a$`, r`Multiply both sides by $a$`, "Multiply every term"],
            [r`A square root $\sqrt{\ }$`, "Square both sides", r`Isolate the root first. The range of $f$ gives a restriction`],
            [r`A square $(\ )^2$`, r`Take $\pm\sqrt{\ }$ of both sides`, "Pick one sign using the original domain"],
            [r`A cube $(\ )^3$`, r`Take the cube root of both sides`, "Only one answer, so no $\pm$ and no restriction"],
            [r`$y$ in several places`, r`Gather the $y$ terms on one side and factor $y$ out`, "Used for rational functions"],
          ],
          caption: "Always undo the last operation of f first.",
        },
        {
          type: "callout",
          tone: "tip",
          text: r`**Check with one point.** Pick an easy input, find $f$ of it, and put the output into your inverse. You should get your input back. If you do not, there is an error.`,
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, from easy to hard",
      blocks: [
        {
          type: "example",
          title: "Example 1: A linear function",
          problem: r`Find the inverse of $f(x)=3x-5$.`,
          steps: [
            { text: r`Replace $f(x)$ with $y$ and switch $x$ and $y$. The new $x$ is the input of the inverse.`, math: r`y=3x-5 \;\to\; x=3y-5` },
            { text: r`The last operation done to $y$ was subtracting 5. Undo it by adding 5 to **both** sides.`, math: r`x+5=3y-5+5 \;\Rightarrow\; x+5=3y` },
            { text: r`Now $y$ is multiplied by 3. Undo it by dividing **both** sides by 3. The whole left side $x+5$ is divided by 3.`, math: r`y=\frac{x+5}{3}` },
            { text: r`Rename $y$ as $f^{-1}(x)$.`, math: r`f^{-1}(x)=\frac{x+5}{3}` },
            { text: r`Check with one point. $f(2)=3\times2-5=1$, so the inverse of 1 should be 2. $f^{-1}(1)=\dfrac{1+5}{3}=\dfrac{6}{3}=2$.`, math: r`f^{-1}(1)=2\;\checkmark` },
          ],
          answer: r`$f^{-1}(x)=\dfrac{x+5}{3}$.`,
        },
        {
          type: "example",
          title: "Example 2: A square root with a restriction",
          problem: r`Find the inverse of $f(x)=\sqrt{x+2}-3$ and state its domain.`,
          steps: [
            { text: r`Switch $x$ and $y$.`, math: r`x=\sqrt{y+2}-3` },
            { text: r`Get the root alone. The last thing done to it was subtracting 3, so add 3 to both sides.`, math: r`x+3=\sqrt{y+2}` },
            { text: r`Undo the square root by squaring both sides. The square of a square root gives back what was inside. The left side $(x+3)$ is squared as a whole.`, math: r`(x+3)^2=y+2` },
            { text: r`Subtract 2 from both sides to get $y$ alone.`, math: r`y=(x+3)^2-2` },
            { text: r`State the domain. A square root is never negative, so $\sqrt{x+2}\ge0$ and $f(x)\ge-3$. The range of $f$ is $y\ge-3$, which becomes the domain of $f^{-1}$.`, math: r`x\ge-3` },
            { text: r`Check with one point. $f(7)=\sqrt{9}-3=3-3=0$. Then $f^{-1}(0)=(0+3)^2-2=9-2=7$.`, math: r`f^{-1}(0)=7\;\checkmark` },
          ],
          answer: r`$f^{-1}(x)=(x+3)^2-2$, for $x\ge-3$.`,
        },
        {
          type: "example",
          title: "Example 3: A cube root",
          problem: r`Find the inverse of $f(x)=\sqrt[3]{x-1}+2$.`,
          steps: [
            { text: r`Switch $x$ and $y$. The symbol $\sqrt[3]{\ }$ is the cube root, the number that multiplied by itself three times gives the number inside.`, math: r`x=\sqrt[3]{y-1}+2` },
            { text: r`Subtract 2 from both sides to isolate the cube root.`, math: r`x-2=\sqrt[3]{y-1}` },
            { text: r`Undo the cube root by cubing both sides (raising to the power 3).`, math: r`(x-2)^3=y-1` },
            { text: r`Add 1 to both sides.`, math: r`y=(x-2)^3+1` },
            { text: r`Check with one point. $f(9)=\sqrt[3]{8}+2=2+2=4$. Then $f^{-1}(4)=(4-2)^3+1=8+1=9$. A cube root accepts every real number and gives every real number, so no restriction is needed.`, math: r`f^{-1}(4)=9\;\checkmark` },
          ],
          answer: r`$f^{-1}(x)=(x-2)^3+1$, with no restriction.`,
        },
        {
          type: "example",
          title: "Example 4: A quadratic that needs completing the square",
          problem: r`Find the inverse of $f(x)=x^2-12x+32$ for $x\ge6$. State the domain of $f^{-1}$.`,
          steps: [
            { text: r`Complete the square. Take half of the middle number, $-12$, which is $-6$. Square it: $(-6)^2=36$. Add 36 and subtract 36 so the value does not change.`, math: r`x^2-12x+36-36+32` },
            { text: r`The first three terms are a perfect square, $(x-6)^2$. Combine $-36+32=-4$.`, math: r`f(x)=(x-6)^2-4` },
            { text: r`Switch $x$ and $y$.`, math: r`x=(y-6)^2-4` },
            { text: r`Add 4 to both sides, then undo the square with $\pm\sqrt{\ }$.`, math: r`x+4=(y-6)^2 \;\Rightarrow\; y-6=\pm\sqrt{x+4}` },
            { text: r`Add 6 to both sides. This gives two branches, $6+\sqrt{x+4}$ and $6-\sqrt{x+4}$.`, math: r`y=6\pm\sqrt{x+4}` },
            { text: r`The original had $x\ge6$, so the outputs of the inverse must be $y\ge6$. Only the **plus** branch gives outputs of 6 or more.`, math: r`f^{-1}(x)=6+\sqrt{x+4}` },
            { text: r`The vertex is $(6,-4)$, so the range of $f$ is $y\ge-4$. This is the domain of $f^{-1}$. Check: $f(8)=64-96+32=0$, and $f^{-1}(0)=6+\sqrt{4}=6+2=8$.`, math: r`x\ge-4,\quad f^{-1}(0)=8\;\checkmark` },
          ],
          answer: r`$f^{-1}(x)=6+\sqrt{x+4}$, domain $x\ge-4$. Without the restriction $x\ge6$, the inverse $y=6\pm\sqrt{x+4}$ would be a relation but **not** a function.`,
        },
        {
          type: "example",
          title: "Example 5: A rational function (Honors)",
          problem: r`Find the inverse of $f(x)=\dfrac{2x+1}{x-3}$.`,
          steps: [
            { text: r`Switch $x$ and $y$.`, math: r`x=\frac{2y+1}{y-3}` },
            { text: r`$y$ is in the top and the bottom. Clear the fraction by multiplying both sides by $(y-3)$. This is allowed when $y\ne3$.`, math: r`x(y-3)=2y+1` },
            { text: r`Distribute $x$ over the bracket: $x\times y=xy$ and $x\times(-3)=-3x$.`, math: r`xy-3x=2y+1` },
            { text: r`Gather every $y$ term on the left. Subtract $2y$ from both sides and add $3x$ to both sides.`, math: r`xy-2y=3x+1` },
            { text: r`Factor $y$ out of the left side. $y$ is a common factor of $xy$ and $-2y$.`, math: r`y(x-2)=3x+1` },
            { text: r`Divide both sides by $(x-2)$. This is allowed when $x\ne2$.`, math: r`y=\frac{3x+1}{x-2}` },
            { text: r`Check with one point. $f(4)=\dfrac{9}{1}=9$. Then $f^{-1}(9)=\dfrac{27+1}{9-2}=\dfrac{28}{7}=4$.`, math: r`f^{-1}(9)=4\;\checkmark` },
          ],
          answer: r`$f^{-1}(x)=\dfrac{3x+1}{x-2}$, with $x\ne2$. The original had $x\ne3$, and the inverse's outputs never equal 3.`,
        },
        {
          type: "example",
          title: "Example 6: Prove two functions are inverses",
          problem: r`Are $f(x)=3x-5$ and $g(x)=\dfrac{x+5}{3}$ inverses? What about $f$ and $h(x)=\dfrac{x-5}{3}$?`,
          steps: [
            { text: r`Compute $f(g(x))$. Replace the $x$ in $f$ with the whole rule for $g$, in brackets.`, math: r`f(g(x))=3\left(\frac{x+5}{3}\right)-5` },
            { text: r`The 3 on the outside cancels the 3 in the denominator. Then $+5-5=0$.`, math: r`=x+5-5=x` },
            { text: r`Compute $g(f(x))$. Replace the $x$ in $g$ with the whole rule for $f$.`, math: r`g(f(x))=\frac{(3x-5)+5}{3}=\frac{3x}{3}=x` },
            { text: r`Both compositions equal $x$, so $f$ and $g$ are inverses.` },
            { text: r`Now try $h$. Compute $f(h(x))$.`, math: r`f(h(x))=3\left(\frac{x-5}{3}\right)-5=x-5-5=x-10` },
            { text: r`$x-10$ is not $x$, so $f$ and $h$ are **not** inverses.`, math: r`x-10\ne x` },
          ],
          answer: r`$f$ and $g$ are inverses. $f$ and $h$ are not, because $f(h(x))=x-10$.`,
        },
      ],
    },
    {
      id: "from-graphs",
      title: "Domain and range of a graph and its inverse",
      blocks: [
        {
          type: "text",
          text: r`Mr. Gloade is the teacher whose course these notes follow. His homework begins with graphs. Here is how to read the domain and range from a graph, and then write them for the inverse.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`**Domain:** look left to right. Find the smallest and the largest $x$ the graph reaches. A graph that goes on forever to the right has no largest value.`,
            r`**Range:** look up and down. Find the lowest and the highest $y$ the graph reaches.`,
            r`**Swap them for the inverse.** The domain of $f^{-1}$ is the range of $f$. The range of $f^{-1}$ is the domain of $f$.`,
          ],
        },
        {
          type: "example",
          title: "Example: Reading a graph",
          problem: r`The graph of $f(x)=\sqrt{x+2}-3$ starts at the point $(-2,-3)$ and rises to the right forever. Give the domain and range of $f$ and of $f^{-1}$.`,
          steps: [
            { text: r`Domain of $f$: the graph starts at $x=-2$ and goes right forever.`, math: r`x\ge-2` },
            { text: r`Range of $f$: the graph starts at $y=-3$ and goes up forever.`, math: r`y\ge-3` },
            { text: r`Swap for the inverse. Its domain is the old range, and its range is the old domain.`, math: r`\text{domain of } f^{-1}: x\ge-3,\quad \text{range of } f^{-1}: y\ge-2` },
          ],
          answer: r`$f$ has domain $x\ge-2$ and range $y\ge-3$. $f^{-1}$ has domain $x\ge-3$ and range $y\ge-2$.`,
        },
      ],
    },
    {
      id: "restrictions",
      title: "Does the inverse exist? Domain restrictions",
      blocks: [
        {
          type: "text",
          text: r`Every function has an inverse **relation** (swap every pair). The inverse is a **function** only when the original is one-to-one, which you can see with the **horizontal line test**: if every horizontal line hits the graph at most once, the function is one-to-one.`,
        },
        {
          type: "table",
          headers: ["Original", "One-to-one?", "Inverse"],
          rows: [
            [r`$f(x)=3x-5$`, "Yes", r`$\dfrac{x+5}{3}$, a function`],
            [r`$f(x)=x^2$`, r`No (both $2$ and $-2$ give 4)`, r`$\pm\sqrt{x}$, a relation but not a function`],
            [r`$f(x)=x^2$ for $x\ge0$`, "Yes (the restriction keeps one half)", r`$\sqrt{x}$ for $x\ge0$, a function`],
            [r`$f(x)=\sqrt{x-5}+8$`, "Yes", r`$(x-8)^2+5$ for $x\ge8$`],
            [r`$f(x)=x^3$`, "Yes", r`$\sqrt[3]{x}$, a function`],
          ],
          caption: "A restriction on the original, such as x >= 6, is what makes a squared function one-to-one.",
        },
        {
          type: "visual",
          visual: {
            kind: "inverse-visualizer",
            props: { preset: "sqrt" },
            caption: "The inverse of the square root is half a parabola. Its domain starts where the root's range starts.",
          },
        },
        {
          type: "callout",
          tone: "warning",
          text: r`**Do not leave out the restriction.** The inverse of $f(x)=\sqrt{x-5}+8$ is $(x-8)^2+5$, but only for $x\ge8$. The full parabola also has a left half that the root could never have made. For example, at $x=0$ the rule gives $(0-8)^2+5=69$, but no input of $f$ gives the output 0, because $f$ never goes below 8. Write the condition $x\ge8$ next to the rule. Check: $f(9)=2+8=10$ and $f^{-1}(10)=2^2+5=9$.`,
        },
      ],
    },
    {
      id: "proving",
      title: "Proving two functions are inverses",
      blocks: [
        {
          type: "text",
          text: r`To prove that $f$ and $g$ are inverses, show that **both** compositions give $x$.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Compute $f(g(x))$ by replacing every $x$ in $f$ with the whole rule for $g$. Simplify.`,
            r`Compute $g(f(x))$ the same way, with the roles swapped. Simplify.`,
            r`If both results are exactly $x$, the functions are inverses. If either is not, they are not.`,
          ],
        },
        {
          type: "text",
          text: r`Mr. Gloade's example is $f(x)=4x$. Its inverse is $f^{-1}(x)=\dfrac{x}{4}$. Then $f\big(f^{-1}(x)\big)=4\times\dfrac{x}{4}=x$ and $f^{-1}\big(f(x)\big)=\dfrac{4x}{4}=x$. Both equal the identity $x$.`,
        },
        {
          type: "callout",
          tone: "warning",
          text: r`**Check both compositions, not one.** With $f(x)=x^2$ and $g(x)=\sqrt{x}$: $f(g(x))=(\sqrt{x})^2=x$ for $x\ge0$, but $g(f(x))=\sqrt{x^2}=|x|$. For $x=-3$ this gives 3, not $-3$. These are inverses only when $f$ is limited to $x\ge0$. The vertical bars $|\ |$ mean absolute value, the distance from 0.`,
        },
        {
          type: "table",
          headers: ["Skill", "What you compute", "A good result"],
          rows: [
            ["Find an inverse", r`Swap $x,y$ then solve for $y$`, r`An expression in $x$`],
            ["Verify an inverse", r`$f(g(x))$ and $g(f(x))$`, "Both simplify to $x$"],
            ["Evaluate $f^{-1}(a)$", r`Solve $f(x)=a$`, "The input that gives $a$"],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`**Evaluating an inverse at a number.** To find $f^{-1}(7)$ for $f(x)=4x-1$, you do not need the formula. Ask which input gives output 7: solve $4x-1=7$, so $4x=8$ and $x=2$. Check with the formula $f^{-1}(x)=\dfrac{x+1}{4}$: $\dfrac{7+1}{4}=2$.`,
        },
      ],
    },
    {
      id: "try-it",
      title: "Try it yourself",
      blocks: [
        {
          type: "try",
          prompt: r`If $f(x)=4x-1$, find $f^{-1}(7)$.`,
          answer: r`$f^{-1}(7)$ is the input that $f$ sends to 7. Solve $4x-1=7$: add 1 to get $4x=8$, divide by 4 to get $x=2$. So $f^{-1}(7)=2$.`,
          hint: r`Ask which input of $f$ gives the output 7.`,
        },
        {
          type: "try",
          prompt: r`Find the inverse of $f(x)=5-2x$.`,
          answer: r`Switch: $x=5-2y$. Subtract 5: $x-5=-2y$. Divide by $-2$: $y=\dfrac{x-5}{-2}=\dfrac{5-x}{2}$. So $f^{-1}(x)=\dfrac{5-x}{2}$. Check: $f(1)=3$ and $\dfrac{5-3}{2}=1$.`,
          hint: r`Undo the subtraction first, then divide by the number multiplying $y$ (it is negative).`,
        },
        {
          type: "try",
          prompt: r`Find the inverse of $f(x)=x^3+4$.`,
          answer: r`Switch: $x=y^3+4$. Subtract 4: $x-4=y^3$. Take the cube root: $y=\sqrt[3]{x-4}$. Check: $f(2)=12$ and $\sqrt[3]{12-4}=\sqrt[3]{8}=2$.`,
          hint: r`Undo the $+4$ first, then undo the cube.`,
        },
        {
          type: "try",
          prompt: r`Find the inverse of $f(x)=\sqrt{x-5}+8$ and state its domain.`,
          answer: r`Switch: $x=\sqrt{y-5}+8$. Subtract 8: $x-8=\sqrt{y-5}$. Square: $(x-8)^2=y-5$. Add 5: $y=(x-8)^2+5$. The range of $f$ is $y\ge8$, so the domain is $x\ge8$. Check: $f(9)=10$ and $f^{-1}(10)=4+5=9$.`,
          hint: r`Isolate the square root before squaring. The range of $f$ is $y\ge8$.`,
        },
        {
          type: "try",
          prompt: r`Find the inverse of $f(x)=x^2-6x+5$ for $x\ge3$.`,
          answer: r`Complete the square: $f(x)=(x-3)^2-4$. Switch: $x=(y-3)^2-4$. Add 4: $x+4=(y-3)^2$. Square root: $y-3=\pm\sqrt{x+4}$. Since $x\ge3$ in the original, keep the plus: $f^{-1}(x)=3+\sqrt{x+4}$, domain $x\ge-4$. Check: $f(5)=0$ and $3+\sqrt{4}=5$.`,
          hint: r`Half of $-6$ is $-3$. Add and subtract $(-3)^2=9$.`,
        },
        {
          type: "try",
          prompt: r`Are $f(x)=2x+6$ and $g(x)=\dfrac{x-6}{2}$ inverses?`,
          answer: r`$f(g(x))=2\times\dfrac{x-6}{2}+6=x-6+6=x$. $g(f(x))=\dfrac{(2x+6)-6}{2}=\dfrac{2x}{2}=x$. Both are $x$, so yes.`,
          hint: r`Compute both compositions.`,
        },
        {
          type: "try",
          prompt: r`If $f(x)=x+1$ and $g(x)=x^2$, find $f(g(3))$ and $g(f(3))$.`,
          answer: r`$g(3)=9$, so $f(g(3))=9+1=10$. $f(3)=4$, so $g(f(3))=4^2=16$. They are different, so the order matters.`,
          hint: r`Work from the inside out.`,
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
            [r`Writing $f^{-1}(x)=\dfrac{1}{f(x)}$`, r`The $-1$ names the inverse. It is not a reciprocal.`, "Swap $x$ and $y$ and solve for $y$."],
            [r`Dividing only one term: $x+5=3y$ becomes $y=x+\dfrac{5}{3}$`, "Every term on that side must be divided by 3.", r`$y=\dfrac{x+5}{3}$ or $y=\dfrac{x}{3}+\dfrac{5}{3}$`],
            [r`Evaluating $f(7)$ when asked for $f^{-1}(7)$`, "The inverse asks which input gives 7.", r`Solve $f(x)=7$.`],
            [r`Dropping the $\pm$ when undoing a square, or keeping it with no restriction`, "Two branches exist, and only one is a function.", "Use the original domain to pick a sign."],
            [r`Leaving $(x-8)^2+5$ with no restriction`, r`The range of $f$ must be the domain of $f^{-1}$.`, r`Write $x\ge8$.`],
            [r`Checking only $f(g(x))$`, "One composition is not enough, especially with restrictions.", "Compute both."],
            [r`Multiplying the rules to get $f(g(x))$`, "Composition means substitute, not multiply.", r`Replace $x$ in $f$ with the rule for $g$, in brackets.`],
          ],
        },
      ],
    },
    {
      id: "on-tests",
      title: "How it shows up on tests",
      blocks: [
        {
          type: "list",
          items: [
            r`**Mr. Gloade's homework (Mr. Gloade is the course teacher):** original and inverse domain and range from graphs, then inverses of five functions: a rational function, a linear function, a quadratic that needs completing the square, a square root with a stated restriction, and a squared binomial plus a constant. Honors does the rational one too.`,
            r`**Unit 1 test:** you may be asked for the inverse and also whether the inverse is a function. For $y=x^2-12x+32$ the inverse is $y=6\pm\sqrt{x+4}$. It is a relation that is **not** a function. With the restriction $x\ge6$ it becomes the function $y=6+\sqrt{x+4}$.`,
            r`**Verification questions:** "Show that $f$ and $g$ are inverses" means compute both $f(g(x))$ and $g(f(x))$.`,
            r`**EOC:** multiple-choice questions give four formulas and ask which is the inverse. Check each by testing one point, or by putting it inside $f$.`,
          ],
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Write the restriction next to the inverse every time a square, a square root or an even root is involved. Use the original function's range as the domain of the inverse.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "What to do", "Example"],
    rows: [
      [r`**Inverse**`, r`The function that undoes $f$. Swaps inputs and outputs.`, r`$f(2)=1$ means $f^{-1}(1)=2$`],
      [r`**Four steps**`, r`Replace $f(x)$ with $y$; switch $x$ and $y$; solve for $y$; write $f^{-1}(x)$`, r`$y=3x-5\to x=3y-5\to y=\dfrac{x+5}{3}$`],
      [r`**Undo in reverse order**`, "Undo the last operation first, on both whole sides", r`Add 5, then divide everything by 3`],
      [r`**Squares and roots**`, r`Square undoes a root; $\pm\sqrt{\ }$ undoes a square; a cube root undoes a cube`, r`$\sqrt{x+2}-3\to(x+3)^2-2$, $x\ge-3$`],
      [r`**Domain and range**`, r`Domain of $f^{-1}$ is the range of $f$, and the reverse`, r`$f$ range $y\ge-3$ gives $f^{-1}$ domain $x\ge-3$`],
      [r`**Quadratics**`, r`Complete the square, undo with $\pm\sqrt{\ }$, keep the sign that matches the original domain`, r`$x^2-12x+32$, $x\ge6\to6+\sqrt{x+4}$`],
      [r`**Rational**`, r`Clear the fraction, gather $y$ terms, factor out $y$`, r`$\dfrac{2x+1}{x-3}\to\dfrac{3x+1}{x-2}$`],
      [r`**Composition**`, r`Replace $x$ in the outer function with the whole inner rule`, r`$f(g(2))=f(3)=9$`],
      [r`**Verify inverses**`, r`Both $f(g(x))$ and $g(f(x))$ must equal $x$`, r`$3\left(\dfrac{x+5}{3}\right)-5=x$`],
      [r`**Graphs**`, r`Read domain and range from the graph, then swap them for the inverse`, r`$f$: $x\ge-2$, $y\ge-3$ gives $f^{-1}$: $x\ge-3$, $y\ge-2$`],
      [r`**One-to-one**`, "Horizontal line test. Only then is the inverse a function", r`$x^2$ fails; $x^2$ with $x\ge0$ passes`],
    ],
    caption: "Use this table to review the whole page.",
  },
  practice: [
    "u1.composition.operations",
    "u1.inverse-algebraic.linear",
    "u1.inverse-algebraic.evaluate-inverse",
    "u1.inverse-algebraic.radical-power",
    "u1.inverse-algebraic.rational",
    "u1.composition.evaluate",
    "u1.composition.expression",
    "u1.inverse-verify.choose-inverse",
    "u1.inverse-verify.compose-both",
  ],
};
