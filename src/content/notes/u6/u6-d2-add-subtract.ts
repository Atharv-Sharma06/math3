import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u6-d2-add-subtract",
  unitId: "u6",
  title: "Adding and Subtracting Rational Expressions",
  subtitle: "Add fractions that have algebra in them by first giving them the same bottom.",
  bigIdea:
    "A **rational expression** is a fraction whose top and bottom are algebra expressions. You can only add or subtract fractions whose bottoms (denominators) match, so you first rewrite each fraction over a **least common denominator**, found by factoring. Then you combine the tops, simplify, and keep track of the numbers the variable is not allowed to be. The same skill lets you tidy up complex fractions (fractions stacked inside fractions).",
  before: ["f-fractions", "f-variables-expressions", "f-polynomials", "f-factoring", "u6-d1-simplify-multiply-divide"],
  videos: [
    {
      youtubeId: "1KGVwaUhR-s",
      title: "Adding and Subtracting Rational Expressions With Unlike Denominators",
      seconds: 794,
      why: "Adding and subtracting rational expressions whose denominators are different, which is the main skill on this page. Watch it with **Method: five steps** and **Worked examples**.",
    },
    {
      youtubeId: "WWwG2uh4OUE",
      title: "Adding and Subtracting Rational Expressions With The Same Denominators",
      seconds: 192,
      why: "A short lesson on the easiest case, where the denominators already match. Goes with **The rules, one at a time**.",
    },
    {
      youtubeId: "ifDEetTq8bM",
      title: "Simplifying Complex Rational Expressions",
      seconds: 766,
      why: "Simplifying complex rational expressions, which are fractions with fractions inside them. Goes with **Complex fractions**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What it is and why you care",
      blocks: [
        {
          type: "text",
          text: "You already know how to add $\\frac{1}{4}+\\frac{1}{6}$. This topic does the same thing, but with letters in the fractions, such as $\\frac{1}{x}+\\frac{1}{x+1}$. The method does not change. Only the pieces you work with look bigger.\n\nYou need it because later topics, such as solving rational equations, rate and work problems and graphing rational functions, all start by combining fractions.",
        },
        {
          type: "term",
          term: "Fraction",
          meaning: "A number written as one number over another, such as $\\frac{3}{4}$. It means \"3 equal pieces, where 4 pieces make a whole\".",
        },
        {
          type: "term",
          term: "Numerator and denominator",
          meaning: "The **numerator** is the top of a fraction. It counts the pieces you have. The **denominator** is the bottom. It tells the size of each piece.",
          example: "In $\\frac{3}{4}$ the numerator is 3 and the denominator is 4.",
        },
        {
          type: "term",
          term: "Variable",
          meaning: "A letter, such as $x$, that stands for a number that can change.",
          example: "If $x=5$, then $x+1=6$.",
        },
        {
          type: "term",
          term: "Polynomial",
          meaning: "An expression made of numbers and variables that are added, subtracted and multiplied, with whole-number exponents. Examples: $5$, $x+4$, $x^2-x-6$.",
        },
        {
          type: "term",
          term: "Rational expression",
          meaning: "A fraction whose numerator and denominator are both polynomials.",
          example: "$\\frac{x+4}{x-3}$ is a rational expression.",
        },
        {
          type: "term",
          term: "Excluded value",
          meaning: "A number the variable is **not allowed** to be, because it would make a denominator equal to 0. You cannot divide by 0, so the expression has no meaning there.",
          example: "In $\\frac{1}{x-3}$, putting $x=3$ gives $\\frac{1}{0}$. So $x\\neq3$. The sign $\\neq$ means \"is not equal to\".",
        },
        {
          type: "callout",
          tone: "remember",
          text: "Multiplying and dividing fractions never needs matching denominators. **Adding and subtracting does.** That is the whole reason for this topic.",
        },
      ],
    },
    {
      id: "the-words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Term and coefficient",
          meaning: "A **term** is one piece of an expression that is added or subtracted. A **coefficient** is the plain number multiplied onto a variable in a term.",
          example: "In $3x+12$ the terms are $3x$ and $12$. The coefficient of $3x$ is 3.",
        },
        {
          type: "term",
          term: "Like terms",
          meaning: "Terms with the same variable part. You can combine them by adding or subtracting their coefficients.",
          example: "$3x-2x=x$ because both terms are \"some number of $x$\". But $x$ and $16$ are not like terms, so $x+16$ stays as it is.",
        },
        {
          type: "term",
          term: "Product and common factor",
          meaning: "A **product** is the answer to a multiplication. A **common factor** is a factor that two or more things share. The **greatest common factor (GCF)** is the biggest one.",
          example: "$3x+9$ has GCF 3, because $3x+9=3(x+3)$.",
        },
        {
          type: "term",
          term: "Cancel",
          meaning: "To remove a factor that appears on both the top and the bottom of a fraction. This works because a factor divided by itself is 1.",
          example: "$\\frac{3(x+3)}{(x-4)(x+3)}=\\frac{3}{x-4}$. Only factors (things multiplied) can cancel, never terms (things added).",
        },
        {
          type: "term",
          term: "Trinomial and difference of squares",
          meaning: "A **trinomial** is an expression with three terms, such as $x^2+2x-1$. A **difference of squares** is one square minus another square, and it always factors as $a^2-b^2=(a-b)(a+b)$.",
          example: "$x^2-4=x^2-2^2=(x-2)(x+2)$.",
        },
        {
          type: "term",
          term: "Factor (verb)",
          meaning: "To write an expression as a product of smaller pieces. Each piece is called a **factor**.",
          example: "$x^2-x-6=(x-3)(x+2)$. The factors are $(x-3)$ and $(x+2)$. You learned how in the factoring notes.",
        },
        {
          type: "term",
          term: "Least common denominator (LCD)",
          meaning: "The simplest expression that every denominator divides into evenly. You build it from the factors of the denominators.",
          example: "For $\\frac{1}{4}$ and $\\frac{1}{6}$ the LCD is 12, because both 4 and 6 divide into 12 and no smaller number works for both.",
        },
        {
          type: "term",
          term: "Equivalent fractions",
          meaning: "Fractions that look different but have the same value. You make one by multiplying the top **and** the bottom by the same nonzero number or expression. This works because that multiplier is really $\\frac{\\text{same}}{\\text{same}}=1$, and multiplying by 1 changes nothing.",
          example: "$\\frac{1}{4}=\\frac{1\\cdot3}{4\\cdot3}=\\frac{3}{12}$.",
        },
        {
          type: "term",
          term: "Distribute",
          meaning: "To multiply a number or sign across every term inside parentheses.",
          example: "$-(x-3)=-x+3$. The minus sign multiplies both $x$ and $-3$.",
        },
        {
          type: "term",
          term: "Opposite binomials",
          meaning: "A **binomial** is an expression with two terms, such as $x-3$. Two binomials are **opposites** when one is the other with all signs flipped, such as $(x-3)$ and $(3-x)$.",
        },
        {
          type: "term",
          term: "Complex fraction",
          meaning: "A fraction that has fractions in its numerator, its denominator, or both. The long fraction bar means \"divide\".",
          example: "$\\dfrac{\\frac{1}{x}-\\frac{1}{3}}{x-3}$ is a complex fraction.",
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: "A fraction flipped upside down. Dividing by a fraction is the same as multiplying by its reciprocal.",
          example: "The reciprocal of $\\frac{2}{5}$ is $\\frac{5}{2}$.",
        },
      ],
    },
    {
      id: "the-picture",
      title: "The picture: pieces must be the same size",
      blocks: [
        {
          type: "text",
          text: "A denominator tells you the **size of the pieces**. A piece of size $\\frac{1}{4}$ is bigger than a piece of size $\\frac{1}{6}$. You cannot count them together as one kind of piece, just as you cannot say \"1 dollar plus 1 dime is 2 of something\".\n\nSo you first cut both into smaller pieces of one common size. Here that size is $\\frac{1}{12}$. Then you can count.",
        },
        {
          type: "visual",
          visual: {
            kind: "diagram",
            diagram: {
              type: "table",
              headers: ["", "Numbers", "Algebra"],
              rows: [
                ["Different denominators", "$\\frac{1}{4}+\\frac{1}{6}$", "$\\frac{1}{x}+\\frac{1}{x+1}$"],
                ["Rewrite over the LCD", "$\\frac{3}{12}+\\frac{2}{12}$", "$\\frac{x+1}{x(x+1)}+\\frac{x}{x(x+1)}$"],
                ["Combine numerators", "$\\frac{5}{12}$", "$\\frac{2x+1}{x(x+1)}$"],
              ],
            },
            caption: "The same three moves work for numbers and for algebra: rewrite over the LCD, then combine the tops.",
          },
        },
        {
          type: "text",
          text: "Check the number column with arithmetic. $\\frac{1}{4}=\\frac{1\\cdot3}{4\\cdot3}=\\frac{3}{12}$ and $\\frac{1}{6}=\\frac{1\\cdot2}{6\\cdot2}=\\frac{2}{12}$. Then $3+2=5$, so the sum is $\\frac{5}{12}$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Why not add the tops and the bottoms? Test it: $\\frac{1}{2}+\\frac{1}{2}$ is one half plus one half, which is a whole, $1$. Adding straight across gives $\\frac{1+1}{2+2}=\\frac{2}{4}=\\frac{1}{2}$, which is wrong. The pieces keep their size when you add, so the bottom must **stay the same**: $\\frac{1+1}{2}=\\frac{2}{2}=1$.",
        },
      ],
      subsections: [
        {
          id: "finding-a-numeric-lcd",
          title: "Finding an LCD from factors",
          blocks: [
            {
              type: "text",
              text: "The same factor method works for numbers, and it is the method you will use for algebra.\n\n1. Write each denominator as a product of smaller factors: $4=2\\cdot2$ and $6=2\\cdot3$.\n2. List each different factor. Use it as many times as it appears **in the denominator that has the most copies of it**.\n3. Multiply them.\n\nHere: $2$ appears twice in $4$ and once in $6$, so use it twice. $3$ appears once. The LCD is $2\\cdot2\\cdot3=12$.",
            },
          ],
        },
      ],
    },
    {
      id: "the-rules",
      title: "The rules, one at a time",
      blocks: [
        {
          type: "text",
          text: "There are five short rules. The first is the idea, the next two build it up, and the last two handle special cases.",
        },
      ],
      subsections: [
        {
          id: "same-denominator",
          title: "Rule 1: same denominator",
          blocks: [
            {
              type: "equation",
              name: "Adding or subtracting with the same denominator",
              latex: "\\frac{A}{D}\\pm\\frac{C}{D}=\\frac{A\\pm C}{D}",
              inWords: "When the bottoms match, add or subtract the tops and keep the bottom the same.",
              symbols: [
                { symbol: "A", meaning: "The numerator of the first fraction. It can be a number or a polynomial." },
                { symbol: "C", meaning: "The numerator of the second fraction." },
                { symbol: "D", meaning: "The shared denominator. It cannot equal 0." },
                { symbol: "\\pm", meaning: "\"Plus or minus\". Read the equation twice: once with $+$ in both places and once with $-$ in both places." },
              ],
              use: "Use it whenever the denominators are already identical. If they are not, rewrite them first (Rules 2 and 3).",
              example: "$\\frac{7}{x}-\\frac{2}{x}=\\frac{7-2}{x}=\\frac{5}{x}$, with $x\\neq0$.",
            },
          ],
        },
        {
          id: "equivalent-fraction",
          title: "Rule 2: make an equivalent fraction",
          blocks: [
            {
              type: "equation",
              name: "Multiply top and bottom by the same thing",
              latex: "\\frac{A}{B}=\\frac{A\\cdot M}{B\\cdot M}\\qquad (M\\neq0)",
              inWords: "A fraction keeps its value if you multiply its top and its bottom by the same nonzero thing.",
              symbols: [
                { symbol: "A", meaning: "The numerator." },
                { symbol: "B", meaning: "The denominator, not 0." },
                { symbol: "M", meaning: "The multiplier. It is whatever factor the denominator is **missing** from the LCD. It cannot be 0." },
                { symbol: "\\cdot", meaning: "A dot between two things means multiply." },
              ],
              use: "Use it to rewrite each fraction so its denominator becomes the LCD.",
              example: "To change $\\frac{3}{x-2}$ so it is over $(x-2)(x+4)$, the missing factor is $M=(x+4)$. So $\\frac{3}{x-2}=\\frac{3(x+4)}{(x-2)(x+4)}$.",
            },
          ],
        },
        {
          id: "lcd-rule",
          title: "Rule 3: build the LCD, then add",
          blocks: [
            {
              type: "equation",
              name: "Building the LCD",
              latex: "\\text{LCD}=\\prod(\\text{each distinct factor})^{\\text{highest power}}",
              inWords: "Multiply together every different factor, each one raised to the biggest power it has in any one denominator.",
              symbols: [
                { symbol: "\\text{LCD}", meaning: "The least common denominator. You leave it in factored form." },
                { symbol: "\\prod", meaning: "The capital Greek letter pi used as a symbol means \"multiply all of these together\"." },
                { symbol: "\\text{distinct factor}", meaning: "A factor counted once, even if it shows up in several denominators. $(x+2)$ in both $(x-3)(x+2)$ and $(x+2)(x-1)$ is one distinct factor." },
                { symbol: "\\text{highest power}", meaning: "A **power** is the small raised number, as in $(x-2)^2=(x-2)(x-2)$. If $(x-2)$ is squared in one denominator and appears once in another, use the square." },
              ],
              use: "Use it before every add or subtract with different denominators. Factor each denominator completely first.",
              formulaId: "u6.lcd-build",
              example: "$x^2-x-6=(x-3)(x+2)$ and $x^2+x-2=(x+2)(x-1)$. The distinct factors are $(x-3)$, $(x+2)$ and $(x-1)$, each to the power 1. So the LCD is $(x-3)(x+2)(x-1)$.",
            },
            {
              type: "equation",
              name: "Adding and subtracting over the LCD",
              latex: "\\frac{A}{B}\\pm\\frac{C}{D}=\\frac{A\\cdot\\frac{L}{B}\\ \\pm\\ C\\cdot\\frac{L}{D}}{L}",
              inWords: "Take the LCD. Multiply each top by what its bottom is missing from the LCD. Add or subtract those new tops over the LCD.",
              symbols: [
                { symbol: "A,\\ C", meaning: "The numerators of the two fractions." },
                { symbol: "B,\\ D", meaning: "The denominators of the two fractions. Neither can be 0." },
                { symbol: "L", meaning: "The LCD of $B$ and $D$." },
                { symbol: "\\frac{L}{B}", meaning: "What $B$ is missing. It is the factor you multiply the first fraction's top and bottom by. $\\frac{L}{D}$ is the same idea for the second fraction." },
              ],
              use: "Use it to add or subtract any two rational expressions. When subtracting, the minus sign applies to the **whole** second numerator, so put it in parentheses. Excluded values come from the original denominators.",
              formulaId: "u6.add-rational",
              example: "$\\frac{3}{x-2}-\\frac{2}{x+4}$ has $L=(x-2)(x+4)$. Then $\\frac{L}{B}=x+4$ and $\\frac{L}{D}=x-2$, giving $\\frac{3(x+4)-2(x-2)}{(x-2)(x+4)}$.",
            },
          ],
        },
        {
          id: "opposite-rule",
          title: "Rule 4: opposite binomials",
          blocks: [
            {
              type: "text",
              text: "Sometimes one denominator is $(x-3)$ and another is $(3-x)$. They look like two different factors, but they are not. They are opposites: every sign is flipped. You can turn one into the other by factoring out $-1$.",
            },
            {
              type: "equation",
              name: "Opposite binomials",
              latex: "a-x=-(x-a),\\qquad \\frac{a-x}{x-a}=-1\\quad(x\\neq a)",
              inWords: "A reversed binomial equals the negative of the usual one. Dividing one by the other gives negative one.",
              symbols: [
                { symbol: "a", meaning: "Any fixed number, such as 3." },
                { symbol: "x", meaning: "The variable." },
                { symbol: "-(x-a)", meaning: "The negative of the whole binomial. Distribute the minus: $-(x-a)=-x+a=a-x$." },
                { symbol: "x\\neq a", meaning: "If $x=a$ the bottom would be 0, so that value is not allowed." },
              ],
              use: "Use it when a denominator is a reversed copy of another. Rewrite $(3-x)$ as $-(x-3)$ and move the negative sign to the numerator, so both fractions share the same denominator.",
              formulaId: "u6.opposite-binomials",
              example: "With $a=3$ and $x=5$: $a-x=3-5=-2$, and $-(x-a)=-(5-3)=-2$. They match.",
            },
          ],
        },
        {
          id: "complex-rule",
          title: "Rule 5: complex fractions",
          blocks: [
            {
              type: "equation",
              name: "Dividing by a fraction",
              latex: "\\frac{\\ \\frac{A}{B}\\ }{\\frac{C}{D}}=\\frac{A}{B}\\cdot\\frac{D}{C}=\\frac{AD}{BC}",
              inWords: "A fraction over a fraction means divide. Flip the bottom fraction and multiply.",
              symbols: [
                { symbol: "A,\\ B", meaning: "The numerator and denominator of the top fraction. $B\\neq0$." },
                { symbol: "C,\\ D", meaning: "The numerator and denominator of the bottom fraction. $D\\neq0$, and $C\\neq0$ because the bottom fraction cannot equal 0." },
                { symbol: "\\frac{D}{C}", meaning: "The reciprocal of $\\frac{C}{D}$." },
              ],
              use: "Use it after you have combined the top into one fraction and the bottom into one fraction. Excluded values come from every denominator, including the small ones inside, and from the bottom expression being 0.",
              formulaId: "u6.complex-fraction",
              example: "$\\dfrac{\\frac{1}{2}}{\\frac{3}{5}}=\\frac{1}{2}\\cdot\\frac{5}{3}=\\frac{1\\cdot5}{2\\cdot3}=\\frac{5}{6}$.",
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: five steps",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade writes an add or subtract problem as a vertical set of steps. Follow them in this order.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Factor** every denominator completely. Write the excluded values: set each original factor equal to 0 and solve.",
            "**Build the LCD** from the factors. Leave it in factored form.",
            "**Rewrite** each fraction over the LCD by multiplying its top and bottom by the factor it is missing. Mr. Gloade writes this multiplier above each fraction.",
            "**Combine** the numerators. Put the second numerator in parentheses when subtracting, then distribute the minus.",
            "**Simplify**: collect like terms, factor the new numerator, cancel any factor that also appears in the denominator, and reduce number coefficients. Leave the denominator factored. Only the numerator is multiplied out.",
          ],
        },
        {
          type: "table",
          headers: ["Situation", "What you do"],
          rows: [
            ["Denominators already match", "Skip to step 4"],
            ["Denominators share no factors", "The LCD is their product"],
            ["Denominators share a factor", "Use that factor once (at its highest power)"],
            ["A denominator is a reversed binomial", "Rewrite it with $-1$ and flip the sign of its numerator"],
            ["A whole number or a letter alone is added", "Write it as a fraction over 1, then give it the missing factor"],
          ],
          caption: "Which move to use for which case.",
        },
        {
          type: "visual",
          visual: {
            kind: "graphing-calculator",
            props: { initial: ["1/x+1/(x+1)", "(2*x+1)/(x*(x+1))"] },
            caption: "A check you can use on any problem. Graph the original sum and your answer. If they trace the same curve, your algebra is right.",
          },
        },
        {
          type: "callout",
          tone: "tip",
          text: "Write the excluded values in step 1, from the **original** denominators. If you wait until after you cancel, a factor can disappear and you will forget it.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Same denominator",
          problem: "Add and simplify $\\dfrac{x+5}{x^2-x-12}+\\dfrac{2x+4}{x^2-x-12}$. State the excluded values.",
          steps: [
            { text: "The denominators match, so skip the LCD. Factor the denominator to find the excluded values. You need two numbers that multiply to $-12$ and add to $-1$. They are $-4$ and $3$.", math: "x^2-x-12=(x-4)(x+3)\\quad\\Rightarrow\\quad x\\neq4,\\ x\\neq-3" },
            { text: "Add the numerators and keep the common denominator (Rule 1). Remove the parentheses: $x+5+2x+4$.", math: "\\frac{(x+5)+(2x+4)}{(x-4)(x+3)}=\\frac{3x+9}{(x-4)(x+3)}" },
            { text: "Factor the numerator by pulling out the greatest common factor, 3, so a matching factor can show itself.", math: "3x+9=3(x+3)" },
            { text: "Cancel the factor $(x+3)$, which is now on the top and the bottom. Dividing a factor by itself gives 1.", math: "\\frac{3(x+3)}{(x-4)(x+3)}=\\frac{3}{x-4}" },
          ],
          answer: "$\\dfrac{3}{x-4}$, with $x\\neq4,\\,-3$. The value $-3$ stays excluded even though $(x+3)$ cancelled.",
        },
        {
          type: "example",
          title: "Two different linear denominators",
          problem: "Subtract: $\\dfrac{3}{x-2}-\\dfrac{2}{x+4}$.",
          steps: [
            { text: "The denominators are already factored and share no factor. Excluded values: $x-2=0$ gives $x=2$, and $x+4=0$ gives $x=-4$. The LCD is their product.", math: "\\text{LCD}=(x-2)(x+4),\\quad x\\neq2,\\ x\\neq-4" },
            { text: "The first fraction is missing $(x+4)$. The second is missing $(x-2)$. Multiply each top and bottom by its missing factor.", math: "\\frac{3(x+4)}{(x-2)(x+4)}-\\frac{2(x-2)}{(x-2)(x+4)}" },
            { text: "Combine over the one denominator. Put the second numerator in parentheses so the minus reaches both of its terms.", math: "\\frac{3(x+4)-2(x-2)}{(x-2)(x+4)}" },
            { text: "Distribute: $3\\cdot x=3x$, $3\\cdot4=12$, $-2\\cdot x=-2x$, and $-2\\cdot(-2)=+4$.", math: "\\frac{3x+12-2x+4}{(x-2)(x+4)}" },
            { text: "Collect like terms: $3x-2x=x$ and $12+4=16$. The numerator $x+16$ does not factor and shares nothing with the denominator, so you are done.", math: "\\frac{x+16}{(x-2)(x+4)}" },
          ],
          answer: "$\\dfrac{x+16}{(x-2)(x+4)}$, with $x\\neq2,\\,-4$.",
        },
        {
          type: "example",
          title: "One denominator is a multiple of the other",
          problem: "Add: $\\dfrac{5}{3x+6}+\\dfrac{1}{x+2}$.",
          steps: [
            { text: "Factor the first denominator by pulling out 3. The factor $(x+2)$ now matches the second denominator. Excluded value: $x+2=0$ gives $x=-2$.", math: "3x+6=3(x+2)\\quad\\Rightarrow\\quad x\\neq-2" },
            { text: "The LCD is $3(x+2)$. The first fraction has it already. The second is missing the factor 3.", math: "\\text{LCD}=3(x+2)" },
            { text: "Multiply the second fraction's top and bottom by 3.", math: "\\frac{5}{3(x+2)}+\\frac{1\\cdot3}{(x+2)\\cdot3}=\\frac{5}{3(x+2)}+\\frac{3}{3(x+2)}" },
            { text: "Add the numerators: $5+3=8$.", math: "\\frac{8}{3(x+2)}" },
          ],
          answer: "$\\dfrac{8}{3(x+2)}$, with $x\\neq-2$.",
        },
        {
          type: "example",
          title: "Denominators that are single terms",
          problem: "Add: $\\dfrac{1}{2x}+\\dfrac{1}{3x^2}$.",
          steps: [
            { text: "Each denominator is already a product. $2x=2\\cdot x$ and $3x^2=3\\cdot x\\cdot x$. Excluded value: $x\\neq0$.", math: "x\\neq0" },
            { text: "Take each distinct factor at its highest power: the number part needs $2\\cdot3=6$, and $x$ appears twice in $3x^2$. So the LCD is $6x^2$.", math: "\\text{LCD}=6x^2" },
            { text: "The first fraction is missing $3x$, since $2x\\cdot3x=6x^2$. The second is missing 2, since $3x^2\\cdot2=6x^2$. Multiply each top and bottom by its missing piece.", math: "\\frac{1\\cdot3x}{2x\\cdot3x}+\\frac{1\\cdot2}{3x^2\\cdot2}=\\frac{3x}{6x^2}+\\frac{2}{6x^2}" },
            { text: "Add the numerators. $3x+2$ has no common factor with $6x^2$, so you are done.", math: "\\frac{3x+2}{6x^2}" },
          ],
          answer: "$\\dfrac{3x+2}{6x^2}$, with $x\\neq0$.",
        },
        {
          type: "example",
          title: "An LCD with three different factors",
          problem: "Add: $\\dfrac{1}{x+1}+\\dfrac{2}{x-2}+\\dfrac{3}{x+3}$.",
          steps: [
            { text: "The three denominators share no factor, so the LCD is all three multiplied. Excluded values: $x\\neq-1$, $x\\neq2$, $x\\neq-3$.", math: "\\text{LCD}=(x+1)(x-2)(x+3)" },
            { text: "Each fraction is missing the other two factors. Multiply each top by those two.", math: "\\frac{1(x-2)(x+3)+2(x+1)(x+3)+3(x+1)(x-2)}{(x+1)(x-2)(x+3)}" },
            { text: "Multiply out each part of the top. $(x-2)(x+3)=x^2+x-6$, $2(x+1)(x+3)=2x^2+8x+6$, and $3(x+1)(x-2)=3x^2-3x-6$.", math: "(x^2+x-6)+(2x^2+8x+6)+(3x^2-3x-6)" },
            { text: "Collect like terms: $x^2$ terms give $6x^2$, $x$ terms give $6x$, numbers give $-6$. Factor out 6. The trinomial $x^2+x-1$ has no integer factors, so nothing cancels.", math: "\\frac{6x^2+6x-6}{(x+1)(x-2)(x+3)}=\\frac{6(x^2+x-1)}{(x+1)(x-2)(x+3)}" },
          ],
          answer: "$\\dfrac{6(x^2+x-1)}{(x+1)(x-2)(x+3)}$, with $x\\neq-1,\\,2,\\,-3$.",
        },
        {
          type: "example",
          title: "A linear denominator and a quadratic that contains it",
          problem: "Subtract: $\\dfrac{2}{x-3}-\\dfrac{x+7}{x^2-x-6}$.",
          steps: [
            { text: "Factor the quadratic. You need numbers that multiply to $-6$ and add to $-1$: $-3$ and $2$. Excluded values are $3$ and $-2$.", math: "x^2-x-6=(x-3)(x+2)\\quad\\Rightarrow\\quad x\\neq3,\\ x\\neq-2" },
            { text: "The LCD is $(x-3)(x+2)$. Only the first fraction is missing a factor, $(x+2)$. The second already has the LCD, so leave it.", math: "\\frac{2(x+2)}{(x-3)(x+2)}-\\frac{x+7}{(x-3)(x+2)}" },
            { text: "Combine the numerators and put the second in parentheses.", math: "\\frac{2(x+2)-(x+7)}{(x-3)(x+2)}" },
            { text: "Distribute: $2(x+2)=2x+4$, and $-(x+7)=-x-7$. Then collect: $2x-x=x$ and $4-7=-3$.", math: "\\frac{2x+4-x-7}{(x-3)(x+2)}=\\frac{x-3}{(x-3)(x+2)}" },
            { text: "The numerator is now a copy of a denominator factor. Cancel $(x-3)$. What is left on top is 1, because a factor over itself is 1.", math: "\\frac{1}{x+2}" },
          ],
          answer: "$\\dfrac{1}{x+2}$, with $x\\neq3,\\,-2$.",
        },
        {
          type: "example",
          title: "A repeated factor",
          problem: "Add: $\\dfrac{1}{(x-2)^2}+\\dfrac{1}{x^2-4}$.",
          steps: [
            { text: "Factor $x^2-4$ as a difference of squares: $x^2-4=(x-2)(x+2)$. The first denominator is $(x-2)$ times itself. Excluded values: $2$ and $-2$.", math: "(x-2)^2=(x-2)(x-2),\\quad x^2-4=(x-2)(x+2)" },
            { text: "Take each distinct factor at its highest power. $(x-2)$ appears twice in the first denominator, so use the square. $(x+2)$ appears once.", math: "\\text{LCD}=(x-2)^2(x+2)" },
            { text: "The first fraction is missing $(x+2)$. The second is missing one more $(x-2)$.", math: "\\frac{1\\cdot(x+2)}{(x-2)^2(x+2)}+\\frac{1\\cdot(x-2)}{(x-2)^2(x+2)}" },
            { text: "Add the numerators: $x+2+x-2=2x$.", math: "\\frac{(x+2)+(x-2)}{(x-2)^2(x+2)}=\\frac{2x}{(x-2)^2(x+2)}" },
          ],
          answer: "$\\dfrac{2x}{(x-2)^2(x+2)}$, with $x\\neq2,\\,-2$.",
        },
        {
          type: "example",
          title: "Three terms with a whole-number term",
          problem: "Combine: $\\dfrac{2}{x}+\\dfrac{4}{x+3}-6$.",
          steps: [
            { text: "A whole number is a fraction over 1: $6=\\frac{6}{1}$. Excluded values: $x\\neq0$ and $x\\neq-3$. The LCD is $x(x+3)$.", math: "\\text{LCD}=x(x+3)" },
            { text: "Give each term the missing factors. $\\frac{2}{x}$ is missing $(x+3)$. $\\frac{4}{x+3}$ is missing $x$. The 6 is missing both $x$ and $(x+3)$.", math: "\\frac{2(x+3)}{x(x+3)}+\\frac{4x}{x(x+3)}-\\frac{6x(x+3)}{x(x+3)}" },
            { text: "Put it over one denominator. Multiply out each piece of the top: $2(x+3)=2x+6$, $4x$ stays, and $6x(x+3)=6x^2+18x$.", math: "\\frac{2x+6+4x-(6x^2+18x)}{x(x+3)}" },
            { text: "Distribute the minus: $-6x^2-18x$. Collect like terms: $2x+4x-18x=-12x$.", math: "\\frac{-6x^2-12x+6}{x(x+3)}" },
            { text: "Factor out the GCF $-6$ from the top. The trinomial $x^2+2x-1$ has no integer factors, so nothing cancels.", math: "\\frac{-6(x^2+2x-1)}{x(x+3)}" },
          ],
          answer: "$\\dfrac{-6x^2-12x+6}{x(x+3)}=\\dfrac{-6(x^2+2x-1)}{x(x+3)}$, with $x\\neq0,\\,-3$.",
        },
      ],
    },
    {
      id: "opposites-and-complex",
      title: "Opposite denominators and complex fractions",
      blocks: [
        {
          type: "text",
          text: "These two cases need one extra idea each. Study the examples, then try the problems.",
        },
      ],
      subsections: [
        {
          id: "opposites",
          title: "Opposite denominators",
          blocks: [
            {
              type: "text",
              text: "If you treat $(x-3)$ and $(3-x)$ as different factors, the LCD becomes long and the work gets harder. Instead, rewrite $(3-x)$ as $-(x-3)$ and move the negative sign onto the numerator. Mr. Gloade writes \"rewrite!\" at this step.",
            },
            {
              type: "example",
              title: "Opposite denominators",
              problem: "Simplify $\\dfrac{3}{x-6}+\\dfrac{5}{6-x}$.",
              steps: [
                { text: "Notice that $6-x$ is the opposite of $x-6$. Excluded value: $x\\neq6$.", math: "6-x=-(x-6)" },
                { text: "Replace the second denominator, and move the minus sign off the bottom and up to the numerator.", math: "\\frac{5}{6-x}=\\frac{5}{-(x-6)}=\\frac{-5}{x-6}" },
                { text: "Now both fractions share the denominator $x-6$. Add the numerators: $3+(-5)=-2$.", math: "\\frac{3}{x-6}+\\frac{-5}{x-6}=\\frac{-2}{x-6}" },
              ],
              answer: "$\\dfrac{-2}{x-6}$, with $x\\neq6$.",
            },
          ],
        },
        {
          id: "complex-fractions",
          title: "Complex fractions",
          blocks: [
            {
              type: "text",
              text: "Treat the long bar as a division sign. First combine the small fractions on top into one fraction. Then do the same on the bottom. Then flip the bottom fraction and multiply.",
            },
            {
              type: "example",
              title: "A complex fraction",
              problem: "Simplify $\\dfrac{\\frac{1}{x}-\\frac{1}{3}}{x-3}$.",
              steps: [
                { text: "Excluded values come from the original: $x\\neq0$ (small fraction) and $x\\neq3$ (the big bottom is 0 there).", math: "x\\neq0,\\ x\\neq3" },
                { text: "Combine the top over the LCD $3x$. Multiply $\\frac{1}{x}$ by $\\frac{3}{3}$ and $\\frac{1}{3}$ by $\\frac{x}{x}$.", math: "\\frac{1}{x}-\\frac{1}{3}=\\frac{3}{3x}-\\frac{x}{3x}=\\frac{3-x}{3x}" },
                { text: "The long bar means divide. Write $x-3$ as $\\frac{x-3}{1}$, then flip it and multiply.", math: "\\frac{3-x}{3x}\\div\\frac{x-3}{1}=\\frac{3-x}{3x}\\cdot\\frac{1}{x-3}" },
                { text: "$(3-x)$ and $(x-3)$ are opposites, so replace $3-x$ with $-(x-3)$.", math: "\\frac{-(x-3)}{3x(x-3)}" },
                { text: "Cancel $(x-3)$.", math: "-\\frac{1}{3x}" },
              ],
              answer: "$-\\dfrac{1}{3x}$, with $x\\neq0,\\,3$.",
            },
            {
              type: "example",
              title: "Two different denominators on top and bottom",
              problem: "Simplify $\\dfrac{\\frac{1}{x+2}+\\frac{1}{x-2}}{\\frac{1}{x+2}-\\frac{1}{x-2}}$.",
              steps: [
                { text: "Both small fractions use the LCD $(x+2)(x-2)$. Excluded values: $x\\neq2$ and $x\\neq-2$.", math: "\\text{LCD}=(x+2)(x-2)" },
                { text: "Combine the top. $\\frac{1}{x+2}$ is missing $(x-2)$, and $\\frac{1}{x-2}$ is missing $(x+2)$. Then $(x-2)+(x+2)=2x$.", math: "\\frac{(x-2)+(x+2)}{(x+2)(x-2)}=\\frac{2x}{(x+2)(x-2)}" },
                { text: "Combine the bottom. Distribute the minus: $(x-2)-(x+2)=x-2-x-2=-4$.", math: "\\frac{(x-2)-(x+2)}{(x+2)(x-2)}=\\frac{-4}{(x+2)(x-2)}" },
                { text: "Divide: flip the bottom fraction and multiply.", math: "\\frac{2x}{(x+2)(x-2)}\\cdot\\frac{(x+2)(x-2)}{-4}" },
                { text: "Cancel $(x+2)(x-2)$, then reduce $\\frac{2x}{-4}$ by dividing top and bottom by 2.", math: "\\frac{2x}{-4}=-\\frac{x}{2}" },
              ],
              answer: "$-\\dfrac{x}{2}$, with $x\\neq2,\\,-2$.",
            },
            {
              type: "callout",
              tone: "tip",
              text: "A shortcut for complex fractions: multiply the top and bottom of the whole thing by the LCD of all the small fractions. Every small fraction clears at once. In the last example, multiplying top and bottom by $(x+2)(x-2)$ gives $\\frac{(x-2)+(x+2)}{(x-2)-(x+2)}=\\frac{2x}{-4}$, the same answer.",
            },
          ],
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
            ["$\\frac{a}{b}+\\frac{c}{d}=\\frac{a+c}{b+d}$", "Different-sized pieces cannot be counted together. $\\frac{1}{2}+\\frac{1}{2}=1$, but straight across gives $\\frac{1}{2}$.", "Rewrite over a common denominator. Add only the numerators."],
            ["Writing $(x+4)-(x-3)$ as $x+4-x-3$", "The minus applies to the whole second numerator, so $-(x-3)=-x+3$.", "Put the second numerator in parentheses and distribute the minus."],
            ["Using the product of denominators when they share a factor", "The product counts the shared factor twice. The answer is correct but not as simple as it can be.", "Take each distinct factor once, at its highest power."],
            ["Treating $(x-3)$ and $(3-x)$ as unrelated", "They are opposites, so one copy is enough once you factor out $-1$.", "Rewrite $3-x$ as $-(x-3)$ and flip the sign of that numerator."],
            ["Leaving a whole number alone, as in $\\frac{2}{x}+5$", "A whole number is a fraction over 1 and needs the missing factor too: $5=\\frac{5x}{x}$.", "Write $5$ as $\\frac{5}{1}$ and multiply top and bottom by what it is missing."],
            ["Cancelling terms: $\\frac{x+3}{x+5}=\\frac{3}{5}$", "Only a shared **factor** (something multiplied) can cancel, not a term that is added.", "Factor the top. If no factor matches the bottom, stop."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not cancel parts of a sum. In $\\frac{x+3}{x+5}$, test $x=1$: $\\frac{1+3}{1+5}=\\frac{4}{6}=\\frac{2}{3}$, but $\\frac{3}{5}$ is not $\\frac{2}{3}$. Cancelling the $x$'s changed the value. Factor first, then cancel only whole factors.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not drop excluded values. After cancelling, an answer such as $\\frac{3}{x-4}$ looks as if only $x=4$ is a problem, but the original denominator also had $(x+3)$, so $x\\neq-3$ must still be stated.",
        },
        {
          type: "try",
          prompt: "Find the mistake: a student writes $\\dfrac{x+4}{x-2}-\\dfrac{x-3}{x-2}=\\dfrac{x+4-x-3}{x-2}=\\dfrac{1}{x-2}$. What is the correct answer?",
          answer: "The minus was not distributed. $(x+4)-(x-3)=x+4-x+3=7$. The correct answer is $\\dfrac{7}{x-2}$, with $x\\neq2$.",
          hint: "Rewrite the top with parentheses around $x-3$ and distribute the minus.",
        },
      ],
    },
    {
      id: "practice-and-tests",
      title: "Practice and how it shows up on tests",
      blocks: [
        {
          type: "text",
          text: "On Mr. Gloade's work and on the EOC, expect four kinds of question. Do these self-checks before you move on.\n\n- Find an LCD (often multiple choice).\n- Add or subtract two or three rational expressions and give the answer in simplest form.\n- Spot an opposite binomial and handle the sign.\n- Simplify a complex fraction.\n\nMr. Gloade's slides list the excluded values next to the LCD, for example $x\\neq-1,\\,-3$. His answers leave the denominator in factored form.",
        },
        {
          type: "try",
          prompt: "Find the LCD of $\\dfrac{1}{6}$ and $\\dfrac{1}{15}$.",
          answer: "$6=2\\cdot3$ and $15=3\\cdot5$. The distinct factors are $2$, $3$ and $5$, each once. The LCD is $2\\cdot3\\cdot5=30$.",
          hint: "Factor each number and use each different factor once.",
        },
        {
          type: "try",
          prompt: "Subtract: $\\dfrac{5x+1}{x+2}-\\dfrac{2x-4}{x+2}$.",
          answer: "$\\dfrac{(5x+1)-(2x-4)}{x+2}=\\dfrac{5x+1-2x+4}{x+2}=\\dfrac{3x+5}{x+2}$, with $x\\neq-2$.",
          hint: "The denominators match. Distribute the minus over $2x-4$.",
        },
        {
          type: "try",
          prompt: "Subtract: $\\dfrac{4}{x+1}-\\dfrac{3}{x-2}$.",
          answer: "The LCD is $(x+1)(x-2)$. The numerator is $4(x-2)-3(x+1)=4x-8-3x-3=x-11$. The answer is $\\dfrac{x-11}{(x+1)(x-2)}$, with $x\\neq-1,\\,2$.",
          hint: "Multiply the first fraction by $(x-2)$ and the second by $(x+1)$.",
        },
        {
          type: "try",
          prompt: "Simplify $\\dfrac{7}{x-4}-\\dfrac{3}{4-x}$.",
          answer: "Rewrite $\\frac{3}{4-x}=\\frac{-3}{x-4}$. Then $\\frac{7}{x-4}-\\frac{-3}{x-4}=\\frac{7+3}{x-4}=\\dfrac{10}{x-4}$, with $x\\neq4$.",
          hint: "$4-x=-(x-4)$. Subtracting a negative adds.",
        },
        {
          type: "try",
          prompt: "Simplify $\\dfrac{\\frac{1}{x}+\\frac{1}{3}}{x+3}$.",
          answer: "The top is $\\frac{3}{3x}+\\frac{x}{3x}=\\frac{x+3}{3x}$. Divide by $x+3$: $\\frac{x+3}{3x}\\cdot\\frac{1}{x+3}=\\dfrac{1}{3x}$, with $x\\neq0,\\,-3$.",
          hint: "Combine the top over $3x$, then flip $x+3$ and multiply.",
        },
        {
          type: "try",
          prompt: "Write $\\dfrac{3}{x}+2$ as a single fraction.",
          answer: "$2=\\frac{2x}{x}$, so $\\frac{3}{x}+\\frac{2x}{x}=\\dfrac{3+2x}{x}$, with $x\\neq0$.",
          hint: "Give the 2 the missing factor $x$.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule", "Watch out for"],
    rows: [
      ["Why a common denominator", "Pieces must be the same size to add or subtract. Add only the numerators.", "Never add the denominators."],
      ["Build the LCD", "Factor each denominator. Take each distinct factor once at its highest power. Leave it factored.", "Do not use the plain product when factors are shared."],
      ["Rewrite", "Multiply each top and bottom by the factor missing from the LCD.", "Multiply the top too, not only the bottom."],
      ["Combine", "Add or subtract the numerators over the LCD. Put a subtracted numerator in parentheses.", "Distribute the minus to every term."],
      ["Simplify", "Collect like terms, factor the numerator, cancel shared factors, reduce coefficients.", "Cancel factors, never terms."],
      ["Opposite binomials", "$a-x=-(x-a)$. Flip the denominator's sign and the numerator's sign together.", "$\\frac{a-x}{x-a}=-1$, not $+1$."],
      ["Whole numbers", "Write the whole number over 1, then give it the missing factor.", "Do not leave it out of the common denominator."],
      ["Complex fractions", "Combine the top, combine the bottom, then flip the bottom and multiply. Or multiply by the LCD of the small fractions.", "Excluded values come from every denominator, including the small ones."],
      ["Excluded values", "Find them from the original denominators before cancelling.", "A cancelled factor still stays excluded."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u6.add-subtract-rational.combine",
    "u6.add-subtract-rational.lcd",
    "u6.complex-fractions.simplify",
    "u6.complex-fractions.nested",
    "u6.rational-domain.excluded",
    "u6.rational-domain.select",
  ],
};
