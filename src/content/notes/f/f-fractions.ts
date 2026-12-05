import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "f-fractions",
  unitId: "f",
  title: "Fractions, Decimals, Percents and Ratios",
  subtitle: "Four ways to write parts of a whole, and how to calculate with each.",
  bigIdea:
    "A **fraction**, a **decimal** and a **percent** are three ways to write the same amount, and a **ratio** compares two amounts. Once you can add, multiply and divide fractions and move between the forms, most word problems become short calculations. You need this in Math 3 for rational expressions, interest rates, growth and decay factors, and trigonometric ratios.",
  before: [],
  videos: [
    {
      youtubeId: "GvLIEiqxS6s",
      title: "Fractions Basic Introduction - Adding, Subtracting, Multiplying & Dividing Fractions",
      seconds: 737,
      why: "A basic introduction to adding, subtracting, multiplying and dividing fractions. It goes with the sections **Calculating with fractions** and **Mixed numbers and improper fractions**.",
    },
    {
      youtubeId: "MujIULGHuAQ",
      title: "How to Calculate Percentages Using the Percent Formula",
      seconds: 235,
      why: "A short video on calculating percentages with the percent formula. It goes with the section **Decimals and percents**.",
    },
    {
      youtubeId: "s0RBRkehzwo",
      title: "Unit Rates, Ratios & Proportions - Word Problems",
      seconds: 628,
      why: "A video on unit rates, ratios and proportions in word problems. It goes with the section **Ratios, rates and proportions**.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a fraction is and why you care",
      blocks: [
        {
          type: "text",
          text: "Most things in life do not come in whole numbers. You eat half a pizza, a store takes 20% off, a recipe uses three quarters of a cup. A **fraction** is how you write a part of a whole. This page covers fractions first, then the two other ways to write the same amounts (decimals and percents), then ratios, which compare two amounts.",
        },
        {
          type: "list",
          items: [
            "A **fraction** says how many equal pieces you have out of how many equal pieces make the whole.",
            "A **decimal** writes the same amount using place value, with a dot.",
            "A **percent** writes the same amount out of 100.",
            "A **ratio** compares two amounts, such as 3 red marbles for every 5 blue ones.",
          ],
        },
        {
          type: "text",
          text: "In Math 3 you will meet fractions inside rational expressions, percents in interest rates ($5\\%$ interest becomes a multiplier of $1.05$), and ratios in trigonometry and similar figures. Every one of those uses the skills on this page.",
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        {
          type: "term",
          term: "Fraction",
          meaning: "A number written as one whole number over another, such as $\\dfrac{3}{4}$. It means 3 of 4 equal pieces.",
          example: "$\\dfrac{3}{4}$ of a pizza cut into 4 equal slices is 3 slices.",
        },
        {
          type: "term",
          term: "Numerator",
          meaning: "The top number of a fraction. It counts how many pieces you have.",
          example: "In $\\dfrac{3}{4}$ the numerator is $3$.",
        },
        {
          type: "term",
          term: "Denominator",
          meaning: "The bottom number of a fraction. It tells how many equal pieces make one whole. It can never be 0.",
          example: "In $\\dfrac{3}{4}$ the denominator is $4$.",
        },
        {
          type: "term",
          term: "Equivalent fractions",
          meaning: "Different fractions that name the same amount.",
          example: "$\\dfrac{1}{2}$ and $\\dfrac{2}{4}$ are equivalent. Half of a pizza is the same as 2 of 4 slices.",
        },
        {
          type: "term",
          term: "Lowest terms",
          meaning: "A fraction is in lowest terms when the top and bottom have no common factor except 1. A **whole number** is a counting number such as 0, 1, 2, 3. A **factor** of a number is a whole number that divides it evenly, with nothing left over.",
          example: "$\\dfrac{3}{4}$ is in lowest terms. $\\dfrac{6}{8}$ is not, because 2 divides both 6 and 8.",
        },
        {
          type: "term",
          term: "Reciprocal",
          meaning: "The fraction turned upside down. A number times its reciprocal is 1.",
          example: "The reciprocal of $\\dfrac{2}{5}$ is $\\dfrac{5}{2}$, and $\\dfrac{2}{5}\\cdot\\dfrac{5}{2}=\\dfrac{10}{10}=1$.",
        },
        {
          type: "term",
          term: "Greatest common factor (GCF)",
          meaning: "The largest whole number that divides two numbers evenly. You use it to put a fraction in lowest terms in one step.",
          example: "The GCF of $18$ and $24$ is $6$, since $18=6\\cdot3$ and $24=6\\cdot4$, and no larger number divides both.",
        },
        {
          type: "term",
          term: "Common denominator",
          meaning: "A number that every denominator in the problem divides into evenly (a **multiple** of each one: you reach it by counting in steps of that denominator). You need one to add or subtract fractions. The smallest one is the **least common denominator**.",
          example: "For $\\dfrac{1}{3}$ and $\\dfrac{1}{4}$, a common denominator is $12$, because $3\\cdot4=12$ and $4\\cdot3=12$.",
        },
      ],
      subsections: [
        {
          id: "picture-fraction",
          title: "Picture: a fraction is shaded pieces",
          blocks: [
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "geometry",
                  width: 280,
                  height: 80,
                  elements: [
                    { kind: "polygon", points: [[20, 20], [80, 20], [80, 60], [20, 60]], tone: "accent", fill: true },
                    { kind: "polygon", points: [[80, 20], [140, 20], [140, 60], [80, 60]], tone: "accent", fill: true },
                    { kind: "polygon", points: [[140, 20], [200, 20], [200, 60], [140, 60]], tone: "accent", fill: true },
                    { kind: "polygon", points: [[200, 20], [260, 20], [260, 60], [200, 60]], tone: "muted", fill: false },
                  ],
                },
                caption: "One whole bar cut into 4 equal pieces. 3 pieces are shaded, so $\\dfrac{3}{4}$ of the bar is shaded. The bottom number (4) counts all the equal pieces. The top number (3) counts the shaded ones.",
              },
            },
            {
              type: "text",
              text: "The pieces must be **equal**. If the bar were cut into one big piece and three small ones, the pieces would not each be one quarter.",
            },
          ],
        },
        {
          id: "fraction-as-division",
          title: "A fraction is a division",
          blocks: [
            {
              type: "text",
              text: "Share 3 pizzas equally among 4 people. Each person gets $3\\div4$ of a pizza. That is the same as $\\dfrac{3}{4}$ of a pizza. The fraction bar means \"divided by\".",
            },
            {
              type: "equation",
              name: "A fraction is a division",
              latex: "\\dfrac{a}{b}=a\\div b\\quad (b\\neq0)",
              inWords: "The fraction a over b means a divided by b.",
              symbols: [
                { symbol: "a", meaning: "The numerator: the number being divided (the amount you have)." },
                { symbol: "b", meaning: "The denominator: the number you divide by (how many equal parts)." },
                { symbol: "\\neq", meaning: "\"Is not equal to\". The denominator cannot be 0, because dividing by 0 has no answer." },
                { symbol: "\\div", meaning: "The division sign. The fraction bar does the same job." },
              ],
              use: "Use it to turn a fraction into a decimal: divide the top by the bottom. Also use it to read $\\dfrac{a}{b}$ as \"a shared among b\".",
              example: "$\\dfrac{3}{4}=3\\div4=0.75$. Check: $4\\cdot0.75=3$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why can the bottom not be 0? Division asks \"how many groups of the bottom fit in the top\". Groups of size 0 never add up to anything, so $5\\div0$ has no answer. The top can be 0: $\\dfrac{0}{4}=0$.",
            },
          ],
        },
      ],
    },
    {
      id: "equivalent",
      title: "Equivalent fractions and lowest terms",
      blocks: [
        {
          type: "text",
          text: "Cut each piece of the bar into 2 smaller pieces. The bar now has twice as many pieces, and the shaded part has twice as many pieces, but the shaded **amount** has not changed. This is why $\\dfrac{3}{4}=\\dfrac{6}{8}$. Multiplying the top and bottom by the same number changes how the amount is written, not the amount.",
        },
        {
          type: "equation",
          name: "Equivalent fractions",
          latex: "\\dfrac{a}{b}=\\dfrac{a\\cdot k}{b\\cdot k}\\quad (b\\neq0,\\ k\\neq0)",
          inWords: "Multiply the top and the bottom by the same non-zero number, or divide both by the same non-zero number, and the fraction keeps its value.",
          symbols: [
            { symbol: "a", meaning: "The numerator." },
            { symbol: "b", meaning: "The denominator, not 0." },
            { symbol: "k", meaning: "Any non-zero number you multiply (or divide) both parts by." },
            { symbol: "\\cdot", meaning: "A dot between numbers means multiply." },
          ],
          use: "Use it two ways. Going to a bigger denominator (multiply) lets you add fractions. Going to a smaller one (divide by the GCF) puts a fraction in lowest terms.",
          example: "$\\dfrac{3}{4}=\\dfrac{3\\cdot2}{4\\cdot2}=\\dfrac{6}{8}$. Both equal $0.75$.",
        },
        {
          type: "callout",
          tone: "why",
          text: "Multiplying top and bottom by $k$ is the same as multiplying the fraction by $\\dfrac{k}{k}$. Any number over itself is 1, and multiplying by 1 never changes a value.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Find the GCF of the numerator and the denominator. List factors of each, or divide both by any common factor again and again.",
            "Divide the top and the bottom by the GCF.",
            "Check that the new top and bottom have no common factor other than 1.",
          ],
        },
        {
          type: "example",
          title: "Put $\\dfrac{18}{24}$ in lowest terms",
          problem: "Write $\\dfrac{18}{24}$ in lowest terms.",
          steps: [
            { text: "List the factors of each number to find the GCF. Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. The largest number in both lists is 6.", math: "\\text{GCF}(18,24)=6" },
            { text: "Divide the top by 6: $18\\div6=3$. Divide the bottom by 6: $24\\div6=4$. Dividing both by the same number keeps the value.", math: "\\dfrac{18}{24}=\\dfrac{18\\div6}{24\\div6}=\\dfrac{3}{4}" },
            { text: "Check that 3 and 4 share no factor except 1. They do not, so the fraction is in lowest terms.", math: "\\dfrac{3}{4}" },
          ],
          answer: "$\\dfrac{18}{24}=\\dfrac{3}{4}$. Check with decimals: $18\\div24=0.75$ and $3\\div4=0.75$.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "You do not have to find the GCF at once. If you only see that both numbers are even, divide both by 2 and look again. Repeat until nothing common is left. You reach the same answer.",
        },
      ],
    },
    {
      id: "calculating",
      title: "Calculating with fractions",
      blocks: [
        {
          type: "text",
          text: "There are four operations. Multiplying and dividing are easier than adding and subtracting, because adding needs a common denominator and multiplying does not. Learn them in this order.",
        },
      ],
      subsections: [
        {
          id: "multiply",
          title: "Multiplying fractions",
          blocks: [
            {
              type: "text",
              text: "\"Half of a third\" is a small piece. Cut a third into 2 equal parts and each part is $\\dfrac{1}{6}$ of the whole, since the whole now has $3\\cdot2=6$ equal parts. So $\\dfrac{1}{2}\\cdot\\dfrac{1}{3}=\\dfrac{1\\cdot1}{2\\cdot3}=\\dfrac{1}{6}$. Multiply the tops, multiply the bottoms.",
            },
            {
              type: "equation",
              name: "Multiplying fractions",
              latex: "\\dfrac{a}{b}\\cdot\\dfrac{c}{d}=\\dfrac{a\\cdot c}{b\\cdot d}\\quad (b\\neq0,\\ d\\neq0)",
              inWords: "To multiply fractions, multiply the numerators to get the new numerator, and multiply the denominators to get the new denominator.",
              symbols: [
                { symbol: "a,\\ c", meaning: "The two numerators (tops)." },
                { symbol: "b,\\ d", meaning: "The two denominators (bottoms), neither 0." },
                { symbol: "a\\cdot c", meaning: "The new numerator: the product of the tops." },
                { symbol: "b\\cdot d", meaning: "The new denominator: the product of the bottoms." },
              ],
              use: "Use it any time two fractions are multiplied. \"Of\" in a word problem usually means multiply: $\\dfrac{2}{3}$ of $\\dfrac{3}{4}$ means $\\dfrac{2}{3}\\cdot\\dfrac{3}{4}$. To keep numbers small, cancel a common factor between a top and a bottom before multiplying.",
              example: "$\\dfrac{2}{3}\\cdot\\dfrac{3}{4}=\\dfrac{2\\cdot3}{3\\cdot4}=\\dfrac{6}{12}=\\dfrac{1}{2}$. Dividing top and bottom by 6 gives lowest terms.",
            },
            {
              type: "text",
              text: "A whole number is a fraction over 1. So $5$ is $\\dfrac{5}{1}$, and $5\\cdot\\dfrac{2}{3}=\\dfrac{5}{1}\\cdot\\dfrac{2}{3}=\\dfrac{10}{3}$.",
            },
          ],
        },
        {
          id: "divide",
          title: "Dividing fractions",
          blocks: [
            {
              type: "text",
              text: "Ask how many halves fit in 3. Each whole holds 2 halves, so 3 wholes hold $3\\cdot2=6$ halves. So $3\\div\\dfrac{1}{2}=3\\cdot\\dfrac{2}{1}=6$. Dividing by $\\dfrac{1}{2}$ is the same as multiplying by its reciprocal, 2. This works for every fraction.",
            },
            {
              type: "equation",
              name: "Dividing fractions",
              latex: "\\dfrac{a}{b}\\div\\dfrac{c}{d}=\\dfrac{a}{b}\\cdot\\dfrac{d}{c}\\quad (b\\neq0,\\ c\\neq0,\\ d\\neq0)",
              inWords: "To divide by a fraction, multiply by its reciprocal: keep the first fraction, change division to multiplication, and flip the second fraction.",
              symbols: [
                { symbol: "\\dfrac{a}{b}", meaning: "The first fraction, which you keep the same." },
                { symbol: "\\dfrac{c}{d}", meaning: "The fraction you divide by. It cannot equal 0, so $c\\neq0$." },
                { symbol: "\\dfrac{d}{c}", meaning: "The reciprocal of $\\dfrac{c}{d}$: the same fraction upside down." },
              ],
              use: "Use it every time you divide by a fraction. Flip only the second fraction (the one you divide by).",
              example: "$\\dfrac{3}{4}\\div\\dfrac{2}{5}=\\dfrac{3}{4}\\cdot\\dfrac{5}{2}=\\dfrac{15}{8}$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does flipping work? Dividing by $\\dfrac{c}{d}$ asks how many pieces of size $\\dfrac{c}{d}$ fit in a number. One whole holds $\\dfrac{d}{c}$ of them (as 1 whole holds 2 halves, and $\\dfrac{2}{1}$ is the flip of $\\dfrac{1}{2}$). So you scale by $\\dfrac{d}{c}$.",
            },
          ],
        },
        {
          id: "add-subtract",
          title: "Adding and subtracting fractions",
          blocks: [
            {
              type: "text",
              text: "Adding $\\dfrac{2}{7}+\\dfrac{3}{7}$ is easy: 2 sevenths plus 3 sevenths is 5 sevenths, so $\\dfrac{5}{7}$. The pieces are the same size, so you add the counts and keep the size. If the sizes differ, as in $\\dfrac{1}{3}+\\dfrac{1}{4}$, you first have to cut both into pieces of one common size. That is the job of the **common denominator**.",
            },
            {
              type: "equation",
              name: "Adding and subtracting fractions",
              latex: "\\dfrac{a}{b}\\pm\\dfrac{c}{b}=\\dfrac{a\\pm c}{b}\\quad (b\\neq0)",
              inWords: "When two fractions have the same denominator, add or subtract the numerators and keep the denominator.",
              symbols: [
                { symbol: "a,\\ c", meaning: "The numerators: how many pieces each fraction has." },
                { symbol: "b", meaning: "The shared denominator: the size of the pieces. It stays the same and is not 0." },
                { symbol: "\\pm", meaning: "\"Plus or minus\". The rule is the same for both operations." },
              ],
              use: "Use it only after the denominators match. If they do not, first rewrite each fraction with a common denominator (method below).",
              example: "$\\dfrac{7}{9}-\\dfrac{4}{9}=\\dfrac{7-4}{9}=\\dfrac{3}{9}=\\dfrac{1}{3}$.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                "Find a common denominator. A safe choice is the product (the result of multiplying) of the two denominators. The least common denominator keeps numbers smaller.",
                "Rewrite each fraction as an equivalent fraction with that denominator: multiply its top and bottom by the same number.",
                "Add or subtract the numerators. Keep the denominator.",
                "Put the result in lowest terms.",
              ],
            },
            {
              type: "example",
              title: "Add $\\dfrac{1}{3}+\\dfrac{1}{4}$",
              problem: "Find $\\dfrac{1}{3}+\\dfrac{1}{4}$.",
              steps: [
                { text: "The denominators 3 and 4 differ, so find a common denominator. $3\\cdot4=12$ works.", math: "\\text{common denominator}=12" },
                { text: "Rewrite $\\dfrac{1}{3}$ with denominator 12. Multiply top and bottom by 4, since $3\\cdot4=12$.", math: "\\dfrac{1}{3}=\\dfrac{1\\cdot4}{3\\cdot4}=\\dfrac{4}{12}" },
                { text: "Rewrite $\\dfrac{1}{4}$ with denominator 12. Multiply top and bottom by 3, since $4\\cdot3=12$.", math: "\\dfrac{1}{4}=\\dfrac{1\\cdot3}{4\\cdot3}=\\dfrac{3}{12}" },
                { text: "The pieces are now the same size, so add the numerators and keep the denominator.", math: "\\dfrac{4}{12}+\\dfrac{3}{12}=\\dfrac{7}{12}" },
                { text: "7 and 12 share no factor except 1, so it is already in lowest terms.", math: "\\dfrac{7}{12}" },
              ],
              answer: "$\\dfrac{7}{12}$. Check with decimals: $0.3333+0.25=0.5833$, and $7\\div12=0.5833$.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Do **not** add the tops and the bottoms: $\\dfrac{1}{2}+\\dfrac{1}{3}\\neq\\dfrac{2}{5}$. The sum of a half and a third must be more than a half, and $\\dfrac{2}{5}$ is less than a half. The correct sum is $\\dfrac{3}{6}+\\dfrac{2}{6}=\\dfrac{5}{6}$. The denominator names the size of the pieces, so it is not added.",
            },
          ],
        },
      ],
    },
    {
      id: "mixed",
      title: "Mixed numbers and improper fractions",
      blocks: [
        {
          type: "term",
          term: "Mixed number",
          meaning: "A whole number and a fraction written together. It means the whole number **plus** the fraction.",
          example: "$2\\dfrac{1}{3}$ means $2+\\dfrac{1}{3}$.",
        },
        {
          type: "term",
          term: "Improper fraction",
          meaning: "A fraction whose numerator is at least as large as its denominator. It is worth 1 or more. \"Improper\" is only a name. It is a perfectly good number.",
          example: "$\\dfrac{7}{3}$ is improper. It is worth $2\\dfrac{1}{3}$.",
        },
        {
          type: "text",
          text: "Mixed numbers are easy to read, but you cannot multiply or divide them directly. For calculating, change them to improper fractions. For the final answer, change back if you are asked for a mixed number.",
        },
        {
          type: "equation",
          name: "Mixed number to improper fraction",
          latex: "w\\dfrac{n}{d}=\\dfrac{w\\cdot d+n}{d}\\quad (d\\neq0)",
          inWords: "Multiply the whole number by the denominator, add the numerator, and put the result over the same denominator.",
          symbols: [
            { symbol: "w", meaning: "The whole-number part." },
            { symbol: "n", meaning: "The numerator of the fraction part." },
            { symbol: "d", meaning: "The denominator of the fraction part. It stays the same." },
            { symbol: "w\\cdot d", meaning: "The number of pieces in the $w$ whole units, since each whole has $d$ pieces." },
          ],
          use: "Use it before multiplying, dividing, adding or subtracting mixed numbers.",
          example: "$2\\dfrac{1}{3}=\\dfrac{2\\cdot3+1}{3}=\\dfrac{7}{3}$. Two wholes are $6$ thirds, plus $1$ more third.",
        },
        {
          type: "text",
          text: "To go back, divide the top by the bottom. The whole number of times it fits is the whole part, and the remainder is the new numerator. For $\\dfrac{7}{3}$: 3 goes into 7 two times ($3\\cdot2=6$) with $7-6=1$ left over, so $\\dfrac{7}{3}=2\\dfrac{1}{3}$.",
        },
        {
          type: "example",
          title: "Add $2\\dfrac{1}{3}+1\\dfrac{3}{4}$",
          problem: "Find $2\\dfrac{1}{3}+1\\dfrac{3}{4}$.",
          steps: [
            { text: "Change each mixed number to an improper fraction. Multiply whole by denominator and add the numerator: $2\\cdot3+1=7$ and $1\\cdot4+3=7$.", math: "2\\dfrac{1}{3}=\\dfrac{7}{3},\\quad 1\\dfrac{3}{4}=\\dfrac{7}{4}" },
            { text: "The denominators differ, so use the common denominator $3\\cdot4=12$. Multiply the first by $\\dfrac{4}{4}$ and the second by $\\dfrac{3}{3}$.", math: "\\dfrac{7\\cdot4}{3\\cdot4}+\\dfrac{7\\cdot3}{4\\cdot3}=\\dfrac{28}{12}+\\dfrac{21}{12}" },
            { text: "Add the numerators and keep the denominator.", math: "\\dfrac{28+21}{12}=\\dfrac{49}{12}" },
            { text: "Change back to a mixed number. 12 goes into 49 four times ($12\\cdot4=48$) with 1 left over.", math: "\\dfrac{49}{12}=4\\dfrac{1}{12}" },
          ],
          answer: "$4\\dfrac{1}{12}$. Check: $2.3333+1.75=4.0833$, and $4\\tfrac{1}{12}=4.0833$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not multiply mixed numbers by multiplying the whole parts and the fraction parts separately. $2\\dfrac{1}{2}\\cdot3$ is $\\dfrac{5}{2}\\cdot3=\\dfrac{15}{2}=7\\dfrac{1}{2}$, not $6\\dfrac{1}{2}$.",
        },
      ],
    },
    {
      id: "decimals-percents",
      title: "Decimals and percents",
      blocks: [
        {
          type: "text",
          text: "A fraction, a decimal and a percent can all name the same amount. Which one you use depends on the job. Fractions are exact. Decimals are easy on a calculator. Percents are easy to compare because they are all out of 100.",
        },
        {
          type: "term",
          term: "Decimal",
          meaning: "A number written with a decimal point. Each place after the point is a power of ten smaller: tenths, hundredths, thousandths.",
          example: "$0.375$ is 3 tenths, 7 hundredths and 5 thousandths. It is $\\dfrac{375}{1000}$.",
        },
        {
          type: "term",
          term: "Percent",
          meaning: "\"Per hundred\". The symbol % means \"out of 100\". So $35\\%$ means $\\dfrac{35}{100}$.",
          example: "$35\\%=\\dfrac{35}{100}=0.35$.",
        },
      ],
      subsections: [
        {
          id: "convert",
          title: "Converting between the three forms",
          blocks: [
            {
              type: "table",
              headers: ["From", "To", "How", "Example"],
              rows: [
                ["Fraction", "Decimal", "Divide the top by the bottom", "$\\dfrac{3}{8}=3\\div8=0.375$"],
                ["Decimal", "Percent", "Multiply by 100 (move the point 2 places right)", "$0.375\\cdot100=37.5\\%$"],
                ["Percent", "Decimal", "Divide by 100 (move the point 2 places left)", "$4.5\\%=4.5\\div100=0.045$"],
                ["Decimal", "Fraction", "Write over 10, 100, 1000, then reduce", "$0.35=\\dfrac{35}{100}=\\dfrac{7}{20}$"],
                ["Percent", "Fraction", "Write over 100, then reduce", "$60\\%=\\dfrac{60}{100}=\\dfrac{3}{5}$"],
              ],
              caption: "Every row can be run backward. A percent is just a decimal times 100, with the % sign added.",
            },
            {
              type: "table",
              headers: ["Fraction", "Decimal", "Percent"],
              rows: [
                ["$\\dfrac{1}{2}$", "$0.5$", "$50\\%$"],
                ["$\\dfrac{1}{4}$", "$0.25$", "$25\\%$"],
                ["$\\dfrac{3}{4}$", "$0.75$", "$75\\%$"],
                ["$\\dfrac{1}{5}$", "$0.2$", "$20\\%$"],
                ["$\\dfrac{1}{10}$", "$0.1$", "$10\\%$"],
                ["$\\dfrac{1}{3}$", "$0.3333\\ldots$ (repeats)", "$33.33\\ldots\\%$"],
              ],
              caption: "Common matches worth knowing. A decimal such as $0.3333\\ldots$, where the three dots mean the 3s repeat forever, is called a repeating decimal. Round it when you need a number to type in.",
            },
            {
              type: "equation",
              name: "Percent to decimal",
              latex: "p\\%=\\dfrac{p}{100}",
              inWords: "A percent p means p out of 100, so divide p by 100 to get the decimal or fraction.",
              symbols: [
                { symbol: "p", meaning: "The number in front of the percent sign. It can be larger than 100 or have a decimal part." },
                { symbol: "\\%", meaning: "The percent sign: it stands for \"divided by 100\"." },
              ],
              use: "Use it before you calculate with a percent. A percent is never typed into a calculation as $35$. You use $0.35$.",
              example: "$35\\%=\\dfrac{35}{100}=0.35$ and $150\\%=\\dfrac{150}{100}=1.5$.",
            },
          ],
        },
        {
          id: "percent-of",
          title: "Finding a percent of a number",
          blocks: [
            {
              type: "text",
              text: "\"Of\" means multiply, as in the fraction rule. To find $35\\%$ of $240$, change $35\\%$ to $0.35$ and multiply.",
            },
            {
              type: "equation",
              name: "Percent of a number",
              latex: "\\text{part}=\\dfrac{p}{100}\\cdot\\text{whole}",
              inWords: "The part equals the percent (as a decimal) times the whole.",
              symbols: [
                { symbol: "\\text{part}", meaning: "The amount you are looking for: a piece of the whole." },
                { symbol: "p", meaning: "The percent number, such as 35 for $35\\%$." },
                { symbol: "\\dfrac{p}{100}", meaning: "The percent written as a decimal (35 becomes 0.35)." },
                { symbol: "\\text{whole}", meaning: "The total amount the percent is taken from." },
              ],
              use: "Use it for discounts, tips, tax and any \"p percent of something\" question. Solve it backward for the percent: $p=\\dfrac{\\text{part}}{\\text{whole}}\\cdot100$.",
              example: "$35\\%$ of $240=0.35\\cdot240=84$.",
            },
            {
              type: "equation",
              name: "What percent is the part?",
              latex: "p=\\dfrac{\\text{part}}{\\text{whole}}\\cdot100",
              inWords: "To find what percent a part is of a whole, divide the part by the whole, then multiply by 100.",
              symbols: [
                { symbol: "p", meaning: "The percent you are finding." },
                { symbol: "\\text{part}", meaning: "The smaller amount that you compare." },
                { symbol: "\\text{whole}", meaning: "The total. It must not be 0." },
                { symbol: "100", meaning: "Multiplying by 100 turns the decimal into a percent." },
              ],
              use: "Use it for test scores and shares: \"what percent is 18 of 24?\"",
              example: "$18$ of $24$: $\\dfrac{18}{24}=0.75$, and $0.75\\cdot100=75\\%$.",
            },
          ],
        },
        {
          id: "percent-change",
          title: "Percent change",
          blocks: [
            {
              type: "text",
              text: "A price goes from $40$ to $52$. By how much did it grow, compared with where it started? The change is $52-40=12$. (The sign $-$ means subtract.) Compare it to the **starting** amount: $12\\div40=0.30$, which is $30\\%$. Always divide by the original, not the new, amount.",
            },
            {
              type: "equation",
              name: "Percent change",
              latex: "\\text{percent change}=\\dfrac{\\text{new}-\\text{old}}{\\text{old}}\\cdot100\\%",
              inWords: "Subtract the old value from the new value, divide by the old value, then multiply by 100 to make it a percent.",
              symbols: [
                { symbol: "\\text{new}", meaning: "The value after the change." },
                { symbol: "\\text{old}", meaning: "The starting value. It must not be 0." },
                { symbol: "\\text{new}-\\text{old}", meaning: "The change. A **negative number** is a number below zero, written with a minus sign, such as $-20$. The change is positive for an increase and negative for a decrease." },
                { symbol: "100\\%", meaning: "Turns the decimal into a percent." },
              ],
              use: "A positive answer is a percent increase. A negative answer is a percent decrease. Always divide by the old value.",
              example: "From $80$ to $60$: $\\dfrac{60-80}{80}\\cdot100=\\dfrac{-20}{80}\\cdot100=-0.25\\cdot100=-25\\%$, a $25\\%$ decrease.",
            },
            {
              type: "equation",
              name: "Growth and decay multiplier",
              latex: "\\text{new}=\\text{old}\\cdot(1+r)",
              inWords: "The new value equals the old value times one plus the rate, where the rate is written as a decimal. Do the bracket first.",
              symbols: [
                { symbol: "\\text{new}", meaning: "The value after the change." },
                { symbol: "\\text{old}", meaning: "The starting value." },
                { symbol: "r", meaning: "The percent change as a decimal. It is positive for an increase, negative for a decrease." },
                { symbol: "1+r", meaning: "The multiplier: the number you multiply by. For $r=0.05$ it is $1.05$. For $r=-0.25$ it is $0.75$." },
              ],
              use: "Use it to apply a percent increase or decrease in one multiplication. This is the idea behind compound interest and exponential growth in Math 3.",
              example: "A \\$200 item with a $15\\%$ increase: $200\\cdot(1+0.15)=200\\cdot1.15=230$, so \\$230.",
            },
            {
              type: "callout",
              tone: "warning",
              text: "Percent changes do not cancel. A $25\\%$ decrease followed by a $25\\%$ increase does not return to the start. From $80$: $80\\cdot0.75=60$, then $60\\cdot1.25=75$, not $80$. The second percent is taken of a different (smaller) amount.",
            },
          ],
        },
      ],
    },
    {
      id: "ratios",
      title: "Ratios, rates and proportions",
      blocks: [
        {
          type: "term",
          term: "Ratio",
          meaning: "A comparison of two amounts by division. It can be written $a:b$, \"a to b\", or as the fraction $\\dfrac{a}{b}$.",
          example: "3 red marbles and 5 blue marbles: the ratio of red to blue is $3:5=\\dfrac{3}{5}$.",
        },
        {
          type: "term",
          term: "Rate",
          meaning: "A ratio that compares amounts with different units, such as miles and hours.",
          example: "150 miles in 3 hours is the rate $\\dfrac{150\\text{ miles}}{3\\text{ hours}}$.",
        },
        {
          type: "term",
          term: "Unit rate",
          meaning: "A rate with a bottom of 1. You get it by dividing the top by the bottom.",
          example: "$150\\div3=50$, so the unit rate is $50$ miles per hour.",
        },
        {
          type: "term",
          term: "Proportion",
          meaning: "An equation that says two ratios are equal.",
          example: "$\\dfrac{3}{5}=\\dfrac{12}{20}$ is a proportion, since both fractions equal $0.6$.",
        },
        {
          type: "text",
          text: "A ratio can be simplified like a fraction: $6:10=\\dfrac{6}{10}=\\dfrac{3}{5}=3:5$. The order matters. \"Red to blue\" is $3:5$, but \"blue to red\" is $5:3$. Write the amounts in the order the question names them, and keep the same order on both sides of a proportion.",
        },
      ],
      subsections: [
        {
          id: "cross-multiply",
          title: "Solving a proportion by cross-multiplying",
          blocks: [
            {
              type: "text",
              text: "Say $\\dfrac{3}{5}=\\dfrac{x}{20}$. The letter $x$ stands for the missing number. To get $x$ alone, undo the division by 20 by multiplying both sides by 20: $x=\\dfrac{3}{5}\\cdot20=12$. Doing the same to both sides of any proportion gives a shortcut called **cross-multiplying**.",
            },
            {
              type: "equation",
              name: "Cross-multiplying a proportion",
              latex: "\\dfrac{a}{b}=\\dfrac{c}{d}\\ \\Longrightarrow\\ a\\cdot d=b\\cdot c\\quad (b\\neq0,\\ d\\neq0)",
              inWords: "If two fractions are equal, then the top of each times the bottom of the other are equal.",
              symbols: [
                { symbol: "a,\\ c", meaning: "The numerators of the two ratios." },
                { symbol: "b,\\ d", meaning: "The denominators of the two ratios, neither 0." },
                { symbol: "\\Longrightarrow", meaning: "\"Which means\" or \"it follows that\"." },
                { symbol: "a\\cdot d,\\ b\\cdot c", meaning: "The two cross products: multiply along each diagonal." },
              ],
              use: "Use it when one number in a proportion is unknown. After cross-multiplying, divide both sides by the number in front of the unknown.",
              example: "$\\dfrac{3}{5}=\\dfrac{x}{20}$ gives $3\\cdot20=5\\cdot x$, so $60=5x$ and $x=60\\div5=12$.",
            },
            {
              type: "callout",
              tone: "why",
              text: "Why does it work? Multiply both sides of $\\dfrac{a}{b}=\\dfrac{c}{d}$ by $b\\cdot d$. On the left, $b$ cancels with the $b$ underneath and $d$ stays on top, leaving $a\\cdot d$. On the right, $d$ cancels and $b$ stays, leaving $b\\cdot c$. So $a\\cdot d=b\\cdot c$. Cross-multiplying is just this step done quickly.",
            },
          ],
        },
        {
          id: "ratio-example",
          title: "A ratio problem step by step",
          blocks: [
            {
              type: "example",
              title: "Scale a recipe",
              problem: "A recipe uses 2 cups of flour for 6 people. How many cups are needed for 15 people?",
              steps: [
                { text: "Write the ratio of cups to people for the recipe. Keep \"cups on top, people on the bottom\" on both sides.", math: "\\dfrac{2\\text{ cups}}{6\\text{ people}}=\\dfrac{x\\text{ cups}}{15\\text{ people}}" },
                { text: "Cross-multiply: the top of the first times the bottom of the second equals the bottom of the first times the top of the second.", math: "2\\cdot15=6\\cdot x" },
                { text: "Compute the left side: $2\\cdot15=30$.", math: "30=6x" },
                { text: "Divide both sides by 6 to get $x$ alone.", math: "x=\\dfrac{30}{6}=5" },
              ],
              answer: "5 cups. Check with the unit rate: $2\\div6=\\tfrac13$ cup per person, and $15\\cdot\\tfrac13=5$.",
            },
          ],
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples, easy to hard",
      blocks: [
        {
          type: "example",
          title: "Easy: convert and compare",
          problem: "Write $\\dfrac{7}{20}$ as a decimal and as a percent.",
          steps: [
            { text: "A fraction is a division, so divide the top by the bottom. $7\\div20=0.35$.", math: "\\dfrac{7}{20}=0.35" },
            { text: "To make a percent, multiply the decimal by 100, which moves the point two places right.", math: "0.35\\cdot100=35\\%" },
          ],
          answer: "$\\dfrac{7}{20}=0.35=35\\%$. Check: $35\\%=\\dfrac{35}{100}=\\dfrac{7}{20}$.",
        },
        {
          type: "example",
          title: "Medium: divide fractions",
          problem: "Find $\\dfrac{3}{4}\\div\\dfrac{2}{5}$.",
          steps: [
            { text: "Keep the first fraction. Change division to multiplication and flip the second fraction (the one you divide by).", math: "\\dfrac{3}{4}\\cdot\\dfrac{5}{2}" },
            { text: "Multiply the numerators and multiply the denominators.", math: "\\dfrac{3\\cdot5}{4\\cdot2}=\\dfrac{15}{8}" },
            { text: "15 and 8 share no factor except 1. It is bigger than 1, so write it as a mixed number: 8 goes into 15 once with 7 left over.", math: "\\dfrac{15}{8}=1\\dfrac{7}{8}" },
          ],
          answer: "$\\dfrac{15}{8}=1\\dfrac{7}{8}$. Check: $0.75\\div0.4=1.875$, and $1\\tfrac78=1.875$.",
        },
        {
          type: "example",
          title: "Medium: percent change",
          problem: "A jacket costs \\$40 in spring and \\$52 in fall. What is the percent change in the price?",
          steps: [
            { text: "Find the change: new minus old.", math: "52-40=12" },
            { text: "Divide the change by the **old** (starting) price. The old price is the base the change is measured against.", math: "\\dfrac{12}{40}=0.30" },
            { text: "Multiply by 100 to write it as a percent.", math: "0.30\\cdot100=30\\%" },
          ],
          answer: "A $30\\%$ increase. Check: $40\\cdot1.30=52$.",
        },
        {
          type: "example",
          title: "Hard: a discount, then tax",
          problem: "A \\$80 jacket is on sale for $25\\%$ off. Sales tax is $8\\%$ and is added to the sale price. What is the total?",
          steps: [
            { text: "A $25\\%$ discount means you pay $100\\%-25\\%=75\\%$. The multiplier is $1-0.25=0.75$.", math: "80\\cdot0.75=60" },
            { text: "The sale price is \\$60. Tax of $8\\%$ is added to it, so the multiplier is $1+0.08=1.08$.", math: "60\\cdot1.08" },
            { text: "Multiply: $60\\cdot1=60$ and $60\\cdot0.08=4.80$. Add them.", math: "60+4.80=64.80" },
          ],
          answer: "\\$64.80. Check: $80\\cdot0.75\\cdot1.08=64.80$, the discount and the tax in one line.",
        },
        {
          type: "try",
          prompt: "Find $\\dfrac{5}{6}-\\dfrac{1}{4}$.",
          hint: "A common denominator is 12. Rewrite each fraction, then subtract the tops.",
          answer: "$\\dfrac{5}{6}=\\dfrac{10}{12}$ and $\\dfrac{1}{4}=\\dfrac{3}{12}$. So $\\dfrac{10}{12}-\\dfrac{3}{12}=\\dfrac{7}{12}$.",
        },
        {
          type: "try",
          prompt: "Find $\\dfrac{2}{3}\\div4$ and write the answer in lowest terms.",
          hint: "Write 4 as $\\dfrac{4}{1}$, then multiply by its reciprocal.",
          answer: "$\\dfrac{2}{3}\\cdot\\dfrac{1}{4}=\\dfrac{2}{12}=\\dfrac{1}{6}$.",
        },
        {
          type: "try",
          prompt: "What is $35\\%$ of $240$, and what percent change is a drop from $60$ to $45$?",
          hint: "For the first, use $0.35\\cdot240$. For the second, divide the change by the old value $60$.",
          answer: "$0.35\\cdot240=84$. The change is $45-60=-15$, and $\\dfrac{-15}{60}=-0.25$, so it is a $25\\%$ decrease.",
        },
        {
          type: "try",
          prompt: "Solve $\\dfrac{4}{7}=\\dfrac{x}{21}$, and change $3\\dfrac{2}{5}$ into an improper fraction.",
          hint: "Cross-multiply for the first. For the second, whole times denominator plus numerator.",
          answer: "$4\\cdot21=7x$, so $84=7x$ and $x=12$. And $3\\dfrac{2}{5}=\\dfrac{3\\cdot5+2}{5}=\\dfrac{17}{5}$.",
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Correct"],
          rows: [
            ["$\\dfrac{1}{2}+\\dfrac{1}{3}=\\dfrac{2}{5}$", "You cannot add pieces of different sizes. Denominators are not added.", "$\\dfrac{3}{6}+\\dfrac{2}{6}=\\dfrac{5}{6}$"],
            ["$\\dfrac{2}{3}\\cdot\\dfrac{3}{4}$ with a common denominator first", "Multiplying does not need a common denominator.", "$\\dfrac{2\\cdot3}{3\\cdot4}=\\dfrac{1}{2}$"],
            ["Flipping the wrong fraction when dividing", "Only the fraction you divide **by** is flipped.", "$\\dfrac{3}{4}\\div\\dfrac{2}{5}=\\dfrac{3}{4}\\cdot\\dfrac{5}{2}$"],
            ["$2\\dfrac{1}{2}\\cdot3=6\\dfrac{1}{2}$", "Mixed numbers must become improper fractions first.", "$\\dfrac{5}{2}\\cdot3=\\dfrac{15}{2}=7\\dfrac{1}{2}$"],
            ["$35\\%$ of $240=35\\cdot240$", "A percent is out of 100. Divide by 100 first.", "$0.35\\cdot240=84$"],
            ["Percent change divided by the new value", "The change is measured against where you started.", "$\\dfrac{52-40}{40}=30\\%$, not $\\dfrac{12}{52}$"],
            ["$25\\%$ off then $25\\%$ on returns to the start", "The second 25% is of a smaller number.", "$80\\cdot0.75\\cdot1.25=75$"],
            ["Mixing the order in a proportion", "Both sides must put the same quantity on top.", "$\\dfrac{\\text{cups}}{\\text{people}}=\\dfrac{\\text{cups}}{\\text{people}}$"],
          ],
        },
      ],
    },
    {
      id: "in-math-3",
      title: "Where this shows up in Math 3",
      blocks: [
        {
          type: "list",
          items: [
            "**Rational expressions:** you add, multiply, divide and simplify fractions that have letters in them. The rules are exactly the ones on this page: common denominator to add, flip to divide, cancel common factors to simplify.",
            "**Compound interest and exponential growth:** the multiplier $1+r$ turns a rate of $5\\%$ into $1.05$. Repeating it $t$ times gives a power, $(1.05)^t$.",
            "**Trigonometry and similar figures:** a ratio of two side lengths, such as $\\dfrac{\\text{opposite}}{\\text{hypotenuse}}$, is a fraction. Similar figures give proportions you solve by cross-multiplying.",
            "**Statistics and probability:** a probability is a fraction, and results are often reported as percents.",
            "**Solving equations with fractions:** multiplying both sides by a common denominator clears the fractions.",
          ],
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "Example"],
    rows: [
      ["Fraction", "Top counts the pieces you have, bottom counts the equal pieces in a whole. It is a division, $\\dfrac{a}{b}=a\\div b$ ($b\\neq0$).", "$\\dfrac{3}{4}=0.75$"],
      ["Equivalent fractions and lowest terms", "Multiply or divide top and bottom by the same non-zero number. Divide by the GCF for lowest terms.", "$\\dfrac{18}{24}=\\dfrac{3}{4}$"],
      ["Multiply", "Multiply tops, multiply bottoms", "$\\dfrac{2}{3}\\cdot\\dfrac{3}{4}=\\dfrac{1}{2}$"],
      ["Divide", "Keep, change to multiply, flip the second fraction", "$\\dfrac{3}{4}\\div\\dfrac{2}{5}=\\dfrac{15}{8}$"],
      ["Add and subtract", "Common denominator first, then add or subtract the tops and keep the bottom", "$\\dfrac{1}{3}+\\dfrac{1}{4}=\\dfrac{7}{12}$"],
      ["Mixed and improper", "$w\\dfrac{n}{d}=\\dfrac{wd+n}{d}$. Divide top by bottom to go back.", "$2\\dfrac{1}{3}=\\dfrac{7}{3}$"],
      ["Decimal and percent", "Fraction to decimal: divide. Decimal to percent: times 100. Percent to decimal: divide by 100.", "$\\dfrac{3}{8}=0.375=37.5\\%$"],
      ["Percent of a number", "part $=\\dfrac{p}{100}\\cdot$ whole", "$35\\%$ of $240=84$"],
      ["Percent change", "$\\dfrac{\\text{new}-\\text{old}}{\\text{old}}\\cdot100\\%$. Or new $=$ old $\\cdot(1+r)$.", "$40\\to52$ is $+30\\%$"],
      ["Ratio, rate, proportion", "A ratio compares two amounts. A proportion sets two ratios equal. Cross-multiply: $\\dfrac{a}{b}=\\dfrac{c}{d}$ gives $ad=bc$.", "$\\dfrac{3}{5}=\\dfrac{x}{20}$ gives $x=12$"],
    ],
    caption: "Denominators can never be 0. Percent change always divides by the old value.",
  },
  practice: ["f.fractions.add-subtract", "f.fractions.multiply-divide", "f.fractions.mixed-numbers-in-context"],
};
