// GENERATED from research/units/*.json by the curriculum build script.
// Lesson order, titles, URLs and resource-inspection flags come straight from the
// research manifests (teacher site + Drive files). Do not hand-edit; regenerate.

export interface SourceDiscrepancy { unitId: string; location: string; issue: string; correction: string; severity: string }
export interface CoverageGap { unitId: string; gap: string }

export const SOURCE_DISCREPANCIES: SourceDiscrepancy[] = [
  {
    "unitId": "u1",
    "location": "Day 1-2 Linear and Quad Notes key.pdf, p.1 (Q1d)",
    "issue": "Explanation says \"the change in x doubles the change in g(x)\". The table has outputs changing by 2, 4, 6, 8, 10 while x changes by 1, 2, 3, 4, 5, so the change in g(x) is double the change in x.",
    "correction": "The change in g(x) is twice the change in x (constant slope 2), so the function is linear.",
    "severity": "error"
  },
  {
    "unitId": "u1",
    "location": "Day 3 Function or Not Notes Key.pdf, p.2 (table row {x|x=7}; Q4d)",
    "issue": "A single-value set/range is written [7] and [-4]. Interval notation needs two endpoints; a single value is a set, not an interval.",
    "correction": "Write {7} or [7, 7] and {-4}. Same notation appears in Day 9 keys: [-2], [1], [-4]U[3]U[5], [-3]U[3]U[7].",
    "severity": "typo"
  },
  {
    "unitId": "u1",
    "location": "Day 3 Function or Not Notes Key.pdf, p.2 (Q3 row 2)",
    "issue": "Set notation shown as {x | x <= 4 and x > 9}, which is the empty set, while the interval and graph show (-inf,4] U (9, inf).",
    "correction": "{x | x <= 4 or x > 9}.",
    "severity": "typo"
  },
  {
    "unitId": "u1",
    "location": "Day 7 Abs Value Equations Notes Key.pdf, p.1",
    "issue": "Width rule written as \"-1 < a < 1 = wide; a < 1 or a > 1 = narrow\". As written a < 1 includes large negative values and a = 0 is included in wide.",
    "correction": "Wider than |x| when 0 < |a| < 1; narrower when |a| > 1; a = 1 or -1 is the same width; a = 0 is not an absolute value function.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u1",
    "location": "Day 8 Abs Value Ineq. Notes Key.pdf, p.1 (steps)",
    "issue": "Step 2 says \"if it cannot happen then empty set\" but omits the case |expr| > (or >=) a negative number, which is always true (all real numbers). Problems 6 and 10 later give R, so it is covered only by example.",
    "correction": "State both cases: |A| < negative (or <= negative) has no solution; |A| > (or >=) negative is all reals.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u1",
    "location": "Day 8 Abs Value Ineq. Notes Key.pdf, p.1 (\"LESSTHAND\" box)",
    "issue": "\"Less than inequalities graphs will overlap btw the 2 values; if not, then no solution\" is imprecise: the solution is the intersection of the two inequalities, and the case where the intersection is empty occurs when the absolute value is < a nonpositive number.",
    "correction": "Say the solution is the intersection (AND); it is empty only when the right-hand side is negative (or zero for <).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u1",
    "location": "Day 9 Piecewise Practice Key.pdf, p.2 (#6)",
    "issue": "Range given as (-inf,-2) U [2] U (4,inf). The third piece is x + 2 for x > 3, which takes values greater than 5. The same function in the Unit 1 test key (13a) correctly shows (5, inf).",
    "correction": "Range = (-inf,-2) U {2} U (5, inf).",
    "severity": "error"
  },
  {
    "unitId": "u1",
    "location": "Day 9 Piecewise Practice.pdf, p.1-2 (evaluation lines)",
    "issue": "Prompts are written like \"a(x) = -3\", \"b(x) = -7\", but the key treats them as evaluate a(-3), b(-7). As written they would mean \"find x such that a(x) = -3\".",
    "correction": "Write a(-3), a(0), a(6) etc. (inputs), or state \"x = -3\".",
    "severity": "typo"
  },
  {
    "unitId": "u1",
    "location": "u1testkey.pdf, p.1 (#2c, standard form from graph with (-3,0), (1,0), (0,-2))",
    "issue": "Key gives y = -(2/3)x^2 + (8/3)x - 2 (also written 0.666x^2 + 2.666x - 2 above it). The parabola opens upward, so a is positive, and the formula fails at x = -3 (gives -16).",
    "correction": "y = (2/3)(x + 3)(x - 1) = (2/3)x^2 + (4/3)x - 2.",
    "severity": "error"
  },
  {
    "unitId": "u1",
    "location": "u1testkey.pdf, p.2 (#6d, y = x^2 - 12x + 32)",
    "issue": "Inverse y = +-sqrt(x+4) + 6 is labeled \"not a function (does not exist)\". The inverse relation exists; it just is not a function. Day 5 notes also say the inverse \"exists\" only if the original passes the horizontal line test.",
    "correction": "Say \"the inverse is a relation but not a function\" (or restrict the domain, e.g. x >= 6, to get y = sqrt(x+4) + 6).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u1",
    "location": "u1testkey.pdf, p.2 (#6b) and Day 5/6 notes",
    "issue": "The inverse y = (x-8)^2 + 5 is only the inverse of sqrt(x-5)+8 when restricted to x >= 8; teacher lists the domain [8, inf) but the formula alone does not show the restriction.",
    "correction": "Write f^-1(x) = (x-8)^2 + 5, x >= 8.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u1",
    "location": "Day 5 notes (docx) / Day 5-6 homework",
    "issue": "Notes define \"if the original function passes the horizontal line test then the inverse exists and is a function\" but the Day 5 homework key leaves \"Is the inverse a function?\" blank for y = x^2 and does not discuss restricting the domain to make it one-to-one.",
    "correction": "State explicitly: x^2 fails HLT, so its inverse is not a function unless x is restricted (x >= 0 or x <= 0).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u1",
    "location": "Site unit page (Unit 1 index table)",
    "issue": "Canvas code \"U2D4\" is listed for Day 4 Transformations and Day 3 is titled \"Functions and Set Notation\" while the page title is \"Functions and Interval Notation\".",
    "correction": "Use U1D4 and \"Functions and Interval Notation\".",
    "severity": "typo"
  },
  {
    "unitId": "u1",
    "location": "Day 7 Abs Value Equations Notes Key.pdf, p.1 (\"a is the slope\")",
    "issue": "The note says a is the slope of the absolute value function. The two branches have slopes a and -a, so a is the slope of the right-hand branch only (|a| is the steepness).",
    "correction": "Say the branches have slopes +a and -a (the right branch has slope a).",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u2",
    "location": "Day 9 Review Packet Key.pdf p1 item 1h (also Day 9 Review Packet hints.pdf p1)",
    "issue": "Item (3x^5 - 9) - (-2x^3 - 6) - (2x^3 + 3x^5) is keyed as -4x^3 - 3 (\"cubic binomial\").",
    "correction": "3x^5 - 9 + 2x^3 + 6 - 2x^3 - 3x^5 = -3, a constant monomial. The x^3 terms cancel (+2x^3 - 2x^3).",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 9 Review Packet Key.pdf p5 item 6 (conjugate table)",
    "issue": "The cube root of 11 is given the \"conjugate root\" -cuberoot(11).",
    "correction": "The radical conjugate pair applies to square roots (sqrt(a) and -sqrt(a)). A cube root is real, its sign change is not a conjugate, and f(x)=x^3-11 has roots cbrt(11) and two complex roots cbrt(11)(-1/2 +/- i sqrt3/2).",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 9 Review Packet Key.pdf p3 item 5b (y-intercept row)",
    "issue": "y-intercept of a(x)=(1/75)(x-3)^3(x+6)^2 is entered as (-6, 0).",
    "correction": "y-intercept is (0, f(0)) = (0, -972/75) = (0, -12.96); (-6, 0) is the bounce zero.",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 9 Review Packet Key.pdf p3 item 5a (local min row)",
    "issue": "Local min listed as (-1, 5.7).",
    "correction": "The local min is (-1, -5.69...) i.e. (-1, -5.7); the graph label on the same page has the negative sign.",
    "severity": "typo"
  },
  {
    "unitId": "u2",
    "location": "Day 9 Review Packet Key.pdf p4 item 5c",
    "issue": "Local max listed as (-1.5, 7.04) and (0.5, 0.2) (rounded x-values) and several interval endpoints are left blank (\"[ , inf)\", \"[0.5, ]\").",
    "correction": "Actual turning points are x = (-5 +/- sqrt105)/10, about (-1.525, 7.04) and (0.525, 0.16); local mins at (0,0) and (1,0). Increase: (-inf, -1.525] U [0, 0.525] U [1, inf); decrease: [-1.525, 0] U [0.525, 1]. The rest of the unit rounds to 3 decimals.",
    "severity": "typo"
  },
  {
    "unitId": "u2",
    "location": "Day 4 Quiz 3.1 Review WS Key.pdf p1 item 2",
    "issue": "(3x - 4y)^2 is expanded as 3x^2 - 12xy - 12xy + 16y^2 = 3x^2 - 24xy + 16y^2.",
    "correction": "(3x)(3x) = 9x^2, so the result is 9x^2 - 24xy + 16y^2 (the Hints sheet has the correct 9x^2).",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 10-11 Finding Zeroes Worksheet Hints.pdf p2 item 11",
    "issue": "Hint for x^3 + 3x^2 - 14x - 20 reads \"x = 0 - 5, 1 - 5i, 1 + 5i\".",
    "correction": "x^3+3x^2-14x-20 = (x+5)(x^2-2x-4), so the zeros are x = -5, 1 - sqrt5, 1 + sqrt5 (all real).",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 10-11 Finding Zeroes Worksheet Hints.pdf p1 item 10",
    "issue": "27x^3 - 64 zeros given as 4/3 and (-12 +/- 12i sqrt3)/3.",
    "correction": "9x^2+12x+16=0 gives (-12 +/- 12i sqrt3)/18 = (-2 +/- 2i sqrt3)/3 (|zero| = 4/3). Denominator should be 18, not 3.",
    "severity": "error"
  },
  {
    "unitId": "u2",
    "location": "Day 10-11 Finding Zeroes Worksheet Hints.pdf p1 items 7 and 8",
    "issue": "Complex zeros printed as \"4 + 4 sqrt3\" and \"-3 + 3 sqrt3\" with the i missing on one conjugate.",
    "correction": "They should be 4 +/- 4i sqrt3 and -3 +/- 3i sqrt3.",
    "severity": "typo"
  },
  {
    "unitId": "u2",
    "location": "Day 7 Building Polynomials Notes key.pdf p1 (\"Any root with a radical or i will have a conjugate root\"); Day 7 Writing.Building Poly homework.pdf items 5, 8, 9",
    "issue": "The conjugate-root rule is stated without its hypothesis. Complex conjugates are guaranteed only for polynomials with REAL coefficients; radical (irrational) conjugates only for RATIONAL coefficients and only for square-root type roots. Homework items like \"cubic with x-intercepts at 3 and -sqrt5\" or \"quadratic with roots at sqrt11\" rely on the unstated assumption that the coefficients are rational.",
    "correction": "State: if f has real (rational) coefficients and a + bi (a + b sqrt c) is a root, then a - bi (a - b sqrt c) is also a root. Without the assumption (-sqrt5 alone) one can write (x - 3)(x + sqrt5)(...) with irrational coefficients; also the item \"x-intercepts at 3 and -sqrt5\" would really have the three x-intercepts 3, -sqrt5, sqrt5.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u2",
    "location": "Day 4-5 Writing Polynomials Guided Notes.pdf p1 (Fundamental Theorem of Algebra box)",
    "issue": "Stated as \"Any polynomial raised to the nth power will have n roots (real or complex)\".",
    "correction": "A polynomial of degree n (nonconstant) has exactly n complex roots counting multiplicity. \"Raised to the nth power\" is a wording slip; the example boxes (quartic = 4 roots, cubic = 3 roots) show the correct idea.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u2",
    "location": "Day 10-11 Finding Zeroes Notes key.pdf p2 (answers to 8 and 9) and p1",
    "issue": "Complex zeros are written as ordered pairs, e.g. \"(-3 + 3i sqrt3)/4 , 0\" and \"(3i, 0), (-3i, 0)\"; also lists a repeated real zero as (1,0),(1,0).",
    "correction": "Complex zeros are not x-intercepts and are not points on the real graph; write them as x = 3i, -3i, etc. A repeated real zero can be written once with multiplicity 2.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u2",
    "location": "Day 8-9 Long and Synthetic Division Notes key.pdf p1 (box under \"Long division of polynomials\" and annotations \"x^2 - 3x + 1 not an x-int\")",
    "issue": "The note says that dividing by a factor tells whether \"the factor you divided\" is a zero, and annotates quadratic and 2x - 1 / 3x + 1 divisors with \"is / not an x-int\".",
    "correction": "A factor is not a zero: remainder 0 when dividing by (x - c) shows c is a zero. For a quadratic divisor, a zero remainder means the quadratic divides f, not that it is an \"x-int\"; for 2x - 1 the zero is x = 1/2.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u2",
    "location": "Day 2 Polynomials Features Guided Notes.docx / Notes key p3",
    "issue": "The end-behavior section lists three possible answers (+inf, -inf, \"specific value\") and the multiplicity summary says \"first power -> pass; even -> bounce; odd -> curve\", where \"first power\" is also odd. The key uses \"increasing/decreasing\" to describe the ends, which is easily confused with intervals of increase/decrease; the Day 2 homework key calls multiplicity 1 \"straight\" instead of \"pass\".",
    "correction": "For non-constant polynomials the ends always go to +/-inf; \"specific value\" applies only to other function families. Say \"odd multiplicity at least 3 -> curve (flat spot)\". Prefer \"y -> +inf / -inf\" rather than \"increasing/decreasing\" for end behavior.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u2",
    "location": "Day 1 Polynomial Operations Notes key.pdf p1",
    "issue": "Terms are defined as \"the number of expressions combined by addition or subtraction\" and a polynomial as \"an expression of a sum of terms\"; there is no condition that exponents be non-negative integers and variables not appear in denominators or radicals.",
    "correction": "A term is one of the expressions that are added; a polynomial has non-negative integer exponents on variables with no variables in denominators or under radicals.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u2",
    "location": "Day 3 Graphing Polynomials Notes key.pdf p2 item 4",
    "issue": "Intervals of decrease written \"(-2, -0.137] U [3.637, +inf)\" with an open bracket at -2, while increase is \"(-inf, -2]\" with a closed bracket.",
    "correction": "Use [-2, -0.137] U [3.637, +inf) so the turning point is consistently closed (as in items 1-3).",
    "severity": "typo"
  },
  {
    "unitId": "u2",
    "location": "Day 7 Writing.Building Poly homework.pdf items 1 and 4 (and hints)",
    "issue": "Item 1 \"cubic with one root at 6\" does not say the root is triple; item 4 \"two zeroes at -3 and -6\" gives no pass/bounce information though the hint (x^3/9 + 4x^2/3 + 5x + 6) assumes a double root at -3. Both have non-unique answers.",
    "correction": "Specify multiplicity (e.g. \"bounces at -3 and passes at -6\" or \"triple root at 6\"); otherwise accept any answer that satisfies the stated conditions.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u3",
    "location": "Day 5 Compound Interest Notes - Key.pdf, p.1, question 2",
    "issue": "Key gives A = $797.83 for $500 at 2.5% compounded quarterly for 15 years.",
    "correction": "500(1 + 0.025/4)^60 = about $726.65.",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "U2 Review Packet Key.pdf, p.3, problem 6c",
    "issue": "Key accepts x = -10 AND x = 1 for log_16(-9x+1) = log_16(x^2-9) and writes the check as log(-8) = log(-8).",
    "correction": "x = 1 makes both arguments -8 (negative), so it is extraneous; the only solution is x = -10.",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "Unit 2 Review Packet Hints.pdf, p.3, problem 6c",
    "issue": "Hint lists x = -10 and 1.",
    "correction": "Only x = -10 is valid (x = 1 gives log of -8).",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "Unit 2 Review Packet Hints.pdf, p.2, problem 4d",
    "issue": "Hint lists x = -6 and 9 for log_x(3x+54) = 2, but the packet key rejects x = -6.",
    "correction": "A base cannot be negative; only x = 9 is valid.",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "Unit 2 Review Packet Hints.pdf, p.4, problem 10b",
    "issue": "Hint gives the house value after 10 years as $3,462.01 while the key shows $34,362.01.",
    "correction": "250,000(0.82)^10 = about $34,362.01.",
    "severity": "typo"
  },
  {
    "unitId": "u3",
    "location": "u2d7noteskey.pdf (Day 7 Notes Key), p.3, problem 11",
    "issue": "Domain of log_3(x+12) - 5 is written (-inf, 12) after correctly solving x > -12.",
    "correction": "Domain is (-12, inf).",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "u2d7noteskey.pdf, p.3, problem 12",
    "issue": "Domain of log_3(12 - x) + 5 is written (12, inf) after solving x < 12.",
    "correction": "Domain is (-inf, 12).",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "u2d7noteskey.pdf (Day 7 Notes Key), p.3, problem 9",
    "issue": "Reflections of log_9 x are written g(x) = log(-x) and g(x) = -log(x) with the base 9 dropped (the HW key keeps log_9).",
    "correction": "Should be g(x) = log_9(-x) and g(x) = -log_9(x); without a subscript, log means base 10.",
    "severity": "typo"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Extra - Inverse Review WS Key.pdf, p.2, problem 19 (and worksheet header values)",
    "issue": "v(x) = sqrt(x-3) + 4 is given Range (-inf, inf) and the key states the inverse has Domain (-inf, inf).",
    "correction": "Range of v is [4, inf), so the inverse domain is [4, inf) (range of inverse [3, inf) is correct).",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Extra - Inverse Review WS (docx and key), problem 20",
    "issue": "w(x) = 2log(3x - 7) is listed with Domain (0, inf); key lists the inverse range as (0, inf).",
    "correction": "The domain is 3x - 7 > 0, i.e. (7/3, inf); the inverse range must be (7/3, inf).",
    "severity": "error"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Extra - Inverse Review WS Key.pdf, p.1 problem 3 and p.2 problem 15; U2 Review Packet Key.pdf p.1 problem 3b",
    "issue": "Inverses that come from squared expressions are written with a single branch (sqrt(x+19)-3, sqrt(3^(x/2)+4), sqrt((x+1)/2)+1) without +/- and without restricting the original domain; problem 3 even says \"is not a function\" next to a one-branch answer.",
    "correction": "The inverse relation is +/- sqrt(...) + constant and is not a function unless the original domain is restricted (e.g. x >= -3 gives +sqrt(x+19)-3).",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Exp and Log Notes key.pdf, p.2, problem 3 (w(x) = log_5(3x^2 - 6))",
    "issue": "Inverse is given as +/- sqrt((5^x+6)/3) without stating domain/range or that w is not one-to-one.",
    "correction": "w is not one-to-one on its natural domain (|x| > sqrt 2), so the inverse is a relation; restrict to x > sqrt 2 to get +sqrt((5^x+6)/3).",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Extra - Inverse Review WS Key.pdf, p.1 problem 5 and p.2 problem 12",
    "issue": "Inverses of 9*sqrt(3x-6) and sqrt(5^(2x)-3) are given with no domain restriction.",
    "correction": "The inverse is valid only for x >= 0 (range of a principal square root).",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u3",
    "location": "U2 Review Packet.pdf, p.1, problem 2 (operation/inverse table) and key",
    "issue": "Inverse of x^2 is listed as sqrt(x) (and of sqrt(x) as x^2).",
    "correction": "x^2 has inverse +/- sqrt(x) unless x >= 0 is specified; x^2 is the inverse of sqrt(x) only for x >= 0.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u3",
    "location": "Day 2 Solving Exp and Log Notes key.pdf, p.2, log problem 4 (log_x(2x+8) = 2)",
    "issue": "The line after x^2 = 2x + 8 is written x^2 - 2x + 8 = 0.",
    "correction": "Should be x^2 - 2x - 8 = 0 (the factoring (x-4)(x+2) shown is correct).",
    "severity": "typo"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Exp and Log Notes key.pdf, p.1 margin notes",
    "issue": "Notes say \"decimals = neg #s\" and \"fractions = neg #s\" for log answers.",
    "correction": "Only arguments between 0 and 1 (with base > 1) give negative logs; decimals greater than 1 give positive logs.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u3",
    "location": "Day 5 Compound Interest homework.pdf, problem 4 vs u2d5hwkey.pdf, p.2",
    "issue": "Problem says to solve \"graphically, not algebraically\", but the key solves algebraically with a log of base 1.000961538 (and no graphical work). Keys for problems 7-9 are not provided.",
    "correction": "Either allow algebraic solution or show the intersection graph; problems 7-9 need keys.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u3",
    "location": "Day 1 Extra - Inverse Review WS Key.pdf, p.1, problem 10 (k(x) = 2(5^(3x) - 7))",
    "issue": "After x/2 = 5^(3y) - 7 the key writes x/2 - 7 = 5^(3y) and gives k^-1(x) = log_5(x/2 - 7)/3.",
    "correction": "Add 7, not subtract: x/2 + 7 = 5^(3y), so k^-1(x) = log_5(x/2 + 7)/3.",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Day 1 Circles Notes key.pdf, page 2 (#8, #9)",
    "issue": "The printed problems in the scanned key read (x-5)^2+(y+3)^2 = √81 and (x+6)^2+(y+3)^2 = √12, while the guided-notes docx shows =81 and =12. Read literally, a right side of √81 would mean r^2=9 (r=3), yet the key gives r=9 and r=2√3, which treats the right side as r^2=81 and 12.",
    "correction": "Right side should be 81 and 12 (r^2). Treat the radical sign as a transcription artifact.",
    "severity": "typo"
  },
  {
    "unitId": "u4",
    "location": "Day 1 homework key.pdf, page 2 (#13)",
    "issue": "Expanding x^2+(y-9)^2=30 gives x^2+y^2-18y+51=0, but the second line of the key shows +18y.",
    "correction": "x^2+y^2-18y+51=0",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Day 1 homework key.pdf, page 2 (#14)",
    "issue": "(x+3/4)^2+(y-2/5)^2=12 expands to x^2+y^2+(3/2)x-(4/5)y-4511/400=0. The key writes 6/8 x then 3/4 x (should be 3/2 x) and its cleared-denominator version 400x^2+400y^2+300x+320y-4511=0 has wrong coefficients for x and the sign of y.",
    "correction": "400x^2+400y^2+600x-320y-4511=0",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Day 4 Geometry Formulas in Polynomials HW (key u4d5key.pdf page 1) #3",
    "issue": "The question asks for the classification/degree of the DIFFERENCE IN PERIMETER of the two squares (sides 7s and s^2+10s), but the key computes the difference in AREAS (s^4+20s^3+51s^2).",
    "correction": "Perimeter difference = 4(s^2+10s)-4(7s)=4s^2+12s, a quadratic binomial.",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Day 4 Geometry Formulas in Polynomials HW key, page 1 (#6)",
    "issue": "Rectangle with sides 10y+2 and 7y-9: perimeter is 2(10y+2)+2(7y-9)=34y-14, key says 28y-14. (Area 70y^2-76y-18 is correct.)",
    "correction": "P=34y-14",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Day 4 Geometry Formulas in Polynomials HW key, page 2 (#8)",
    "issue": "Volume of the box (s+4)(2s-1)(4s+3) is 8s^3+34s^2+5s-12; the key shows 35s^2.",
    "correction": "V=8s^3+34s^2+5s-12",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Day 4 Geometry Formulas in Polynomials HW key, page 2 (#9)",
    "issue": "Shaded area = ½(2s)(s+10) - ½(s)(s+1) = ½s^2 + (19/2)s. The key line before is right but the final answer has a minus sign on the s term.",
    "correction": "A = ½s^2 + (19/2)s",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Day 4 Geometry Formulas in Polynomials HW key, page 1 (#5)",
    "issue": "Two right triangles are drawn with legs and hypotenuse as unrelated linear expressions (e.g. 3x+1, 6x+2, 8x-2); these do not satisfy a^2+b^2=c^2 for all x, so they are not actually right triangles. Fine for formal P and A, but conflicts with the right-angle marks.",
    "correction": "Treat as formal expression practice or state the relation holds only for particular x.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u4",
    "location": "Day 3 Volume WS Key.pdf, page 1 (#4)",
    "issue": "Triangular prism with equilateral triangle base of side 3 ft, length 9 ft: base area is ½(3)(2.6)=3.9, V≈35.1 ft^3. The key multiplies (3×9)×2.6 = 70.15, omitting the ½ for the triangle (it matches a parallelogram base).",
    "correction": "V = ½·3·2.598·9 ≈ 35.1 ft^3",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Review Packet Key A.pdf, page 1 (#3b) and Unit 4 Review Packet Hints.pdf, page 1 (#3b)",
    "issue": "Diameter endpoints (3,1) and (3,7) give center (3,4), radius 3. Both the key and the Hints file write (x-3)^2+(y+4)^2=9, although the key's own graph is centered at (3,4).",
    "correction": "(x-3)^2+(y-4)^2=9",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 Review Packet Key A.pdf, page 4 (#10c)",
    "issue": "Volume of cube side x-6 is (x-6)^3 = x^3-18x^2+108x-216; the key ends with +216 (the Hints file has -216).",
    "correction": "x^3-18x^2+108x-216",
    "severity": "error"
  },
  {
    "unitId": "u4",
    "location": "Day 1 notes, Day 2 notes key, review key vs printed packet",
    "issue": "Form is called \"center-radius form\" in the printed packet/homework/guided notes but \"standard form\" in the Day 2 key and scanned review key. Many textbooks use \"standard form\" for center-radius form; \"general form\" is the expanded one.",
    "correction": "Use center-radius form (standard form) consistently; accept both names.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u4",
    "location": "Day 1 Circles guided notes (#10-#15, review #5)",
    "issue": "Missing qualification: completing the square only yields a circle if r^2=(c/2)^2+(d/2)^2-e > 0 (a point if 0, no real graph if negative). All provided problems satisfy this but it is never stated.",
    "correction": "Add: check r^2>0 before concluding the equation is a circle.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u4",
    "location": "Days 3-4 slides and review packet #8b",
    "issue": "L.A.=ph, L.A.=½pℓ and L.A.=πrℓ are for RIGHT prisms, REGULAR pyramids and RIGHT cones; the review packet pyramid (8b) is not stated to be regular (a slant height of 8.7 is given, which implies it). Slant height depends on the solid (cone: √(r²+h²); pyramid: from the apothem, not from half the lateral edge).",
    "correction": "State \"regular pyramid / right cone\" and which right triangle is used for ℓ.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u4",
    "location": "Unit 4 overview page vs site navigation",
    "issue": "The overview table lists Day 4 \"Density and Comparing Volumes\", Day 2 \"Volume of Spheres\", Day 6 \"Cross Sections and Rotations\" and Day 8 Unit 4 Test, but the navigation Day 4 page is \"Cones and Pyramids\", and no density, rotation or test files exist for this unit.",
    "correction": "Use navigation page titles; density appears in Unit 5 Day 9.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u4",
    "location": "Day 3 Surface Area WS Key.pdf, page 2 (#12)",
    "issue": "Sphere with surface area 11.19 ft^2: key solves r^2=0.89, r=0.94 correctly but labels the radius in yd^2 (a squared unit for a length, and yd instead of ft).",
    "correction": "r = 0.94 ft",
    "severity": "typo"
  },
  {
    "unitId": "u4",
    "location": "u4d5key.pdf, page 1 (#5, second triangle)",
    "issue": "The key's area ½(8x+2)(5x-4) uses the side labelled 8x+2 (the longest, apparently the hypotenuse) as a base, while the right-angle mark sits between 9x+3 and 5x-4. Together with the ambiguity already noted, the figure and key disagree on which sides are the legs.",
    "correction": "If 9x+3 and 5x-4 are the legs, A=½(9x+3)(5x-4)=(45x^2-21x-12)/2; otherwise treat as formal expression practice.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u5",
    "location": "Day 2 Angles in Circles Notes key.pdf, page 1",
    "issue": "Notes key writes 'minor arc (>180)' and 'major arc (<180)', the inequalities are reversed.",
    "correction": "Minor arc is less than 180 degrees; major arc is greater than 180 degrees; a semicircle is exactly 180 degrees (as the Day 2 slides state).",
    "severity": "error"
  },
  {
    "unitId": "u5",
    "location": "Day 3 Angles and Arcs.ppt (crude text extraction), inscribed/circumscribed slide",
    "issue": "Sentence reads 'If a circle is drawn around a polygon, it is circumscribed about the circle', swapping the roles of the polygon and the circle.",
    "correction": "The circle is circumscribed about the polygon (polygon inscribed in the circle); equivalently the polygon is circumscribed about a circle drawn inside it.",
    "severity": "typo"
  },
  {
    "unitId": "u5",
    "location": "Day 2 Chords and Arcs.ppt (crude text extraction), central vs inscribed slide",
    "issue": "Text says the angle formed by joining 'the endpoints of a circle' to the center is a central angle.",
    "correction": "Should read 'the endpoints of an arc'.",
    "severity": "typo"
  },
  {
    "unitId": "u5",
    "location": "Day 4 Segments in Cirlces Notes key.pdf, page 1 (secant-secant example 18(18+x) = 16(16+24))",
    "issue": "Right side is expanded as 254 + 384 (written with '638'); 16*16 is 256 and the sum is 640.",
    "correction": "324 + 18x = 256 + 384 = 640, so 18x = 316 and x = 17.5 repeating (the final answer written is correct).",
    "severity": "typo"
  },
  {
    "unitId": "u5",
    "location": "Unit 5 Review Packet Key.pdf, page 2 (item 2c; item 2a unclear) and Hints",
    "issue": "Item 2c (chord-chord, 72x^2 = 72) is boxed as x = -1, 1 with the negative left in; in 2a the -9 root of the tangent-secant quadratic is boxed with an unclear mark through it (it may be struck out). Item 2b (secant-secant) correctly strikes the -1. The hints file lists only x = 4, 1, 1 for 2a-2c.",
    "correction": "A segment length cannot be negative: 2c is x = 1 only (and 2a is x = 4 only). The teacher models this rejection on Day 4 and in 2b.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u5",
    "location": "Day 6 Summary_Sheet_2007.pdf, page 2 summary chart",
    "issue": "The chart lists Trapezoid and Isosceles Trapezoid diagonals as 'Never' perpendicular and Trapezoid as 'Never' bisecting angles, which is too strong: some trapezoids have perpendicular diagonals (and a diagonal can bisect an angle).",
    "correction": "Use 'Sometimes' for perpendicular diagonals in trapezoids and isosceles trapezoids, or state that the entry refers to a typical example.",
    "severity": "error"
  },
  {
    "unitId": "u5",
    "location": "Day 6 Summary_Sheet_2007.pdf, pages 1-2 (property comparison table)",
    "issue": "Inconsistent with the Always/Sometimes/Never chart and with the square being a rhombus and a rectangle: the table says 'Rhombus: diagonals NOT congruent', 'Rectangle: diagonals perpendicular No', 'Rectangle equilateral No', 'Rhombus equiangular No', while the chart on the same page says Sometimes for those.",
    "correction": "Rhombus diagonals are congruent only when the rhombus is a square; rectangle diagonals are perpendicular only when it is a square. State 'Sometimes (when it is a square)'.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u5",
    "location": "Day 5 Classifying Quadrilaterals Notes.ppt (crude extraction) vs Test 5 Review answer 39-41",
    "issue": "Trapezoid is defined with 'exactly one pair' of parallel sides, so a parallelogram is not a trapezoid in this course. The relationship diagram on the summary sheet draws the hierarchy but does not state this choice and many other courses use the inclusive definition (at least one pair).",
    "correction": "Keep the exclusive definition for Unit 5 questions, but note that the Common Core standards do not require a single definition; the app should state the course's convention.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u5",
    "location": "Day 1 Points of Concurrency Notes key.pdf, page 2 (Orthocenter 'Purpose')",
    "issue": "Purpose is written as 'find the shortest distance from a triangle to the opposite side', which is not a property of the orthocenter; it is the length of the altitude from a vertex that is the shortest distance to the opposite side line.",
    "correction": "The orthocenter is simply the intersection of the three altitude lines (the altitudes give vertex-to-opposite-side distances). The orthocenter has no equidistance property.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u5",
    "location": "Day 1 Points of Concurrency Notes key.pdf, page 1 (circumcenter location, right triangle)",
    "issue": "Says the circumcenter of a right triangle is 'on' the triangle without specifying where.",
    "correction": "It lies at the midpoint of the hypotenuse (so the hypotenuse is a diameter of the circumscribed circle).",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u5",
    "location": "Day 1 Practice2.pdf, questions 8-9",
    "issue": "'To inscribe a circle about a triangle' / 'circumscribe a circle about a triangle': the first phrase mixes inscribe with 'about'.",
    "correction": "A circle is inscribed IN a triangle (incenter) and circumscribed ABOUT a triangle (circumcenter).",
    "severity": "typo"
  },
  {
    "unitId": "u5",
    "location": "Day 6 Summary_Sheet_2007.pdf, page 2 summary chart (Kite row)",
    "issue": "The chart lists kite diagonals as 'Never' congruent. A kite can have congruent diagonals (the diagonals are perpendicular, only one is bisected, and their lengths are independent).",
    "correction": "Use 'Sometimes' for kite diagonals being congruent.",
    "severity": "error"
  },
  {
    "unitId": "u5",
    "location": "Day 2 Angles in Circles Notes key.pdf, page 1 ('circumscribed angle')",
    "issue": "Uses 'circumscribed angle' for the angle formed by two tangent lines; standard terminology is tangent-tangent angle (circumscribed refers to a polygon or circle). The formula (1/2)(major - minor) is correct.",
    "correction": "Treat 'circumscribed angle' as the teacher's name for the tangent-tangent angle.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u5",
    "location": "Day 3 notes (key and slides), 'major - minor' wording for outside angles",
    "issue": "The outside-angle rule is stated as major minus minor, but for two secants or a tangent and a secant the two intercepted arcs are generally both minor; the correct rule is far arc minus near arc (major/minor wording is only right for two tangents).",
    "correction": "Use (1/2)(far intercepted arc - near intercepted arc).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u6",
    "location": "Day 2 Rational Operations Notes.pdf, page 3 (complex fraction example 9, final answer)",
    "issue": "3x/(x^2-4)+5 is combined as (5x^2-3x-20)/((x-2)(x+2)); the middle term sign is wrong.",
    "correction": "3x+5(x^2-4)=5x^2+3x-20, so the answer is (5x^2+3x-20)/((x-2)(8x+27)).",
    "severity": "error"
  },
  {
    "unitId": "u6",
    "location": "Day 2 Rational Operations Notes.pdf, page 4 (example 10 final answer)",
    "issue": "Final answer written (6x^2-12x+6)/(x(x+3)) for 2/x+4/(x+3)-6; the subtracted term -6x(x+3)=-6x^2-18x flips the leading sign.",
    "correction": "2(x+3)+4x-6x(x+3)=-6x^2-12x+6, so (-6x^2-12x+6)/(x(x+3)) = -6(x^2+2x-1)/(x(x+3)).",
    "severity": "error"
  },
  {
    "unitId": "u6",
    "location": "Day 2 Rational Operations Notes.pdf, page 1 (example 5)",
    "issue": "Final answer written 2(2x+3) in x while the problem uses y (typo); factoring 4y+6 gives 2(2y+3).",
    "correction": "(y+2)(y+5) denominator with numerator 2(2y+3).",
    "severity": "typo"
  },
  {
    "unitId": "u6",
    "location": "Day 7 Graphing Rational FUnctions Investigation Part 2 Notes key.pdf, page 1 (HA box and problem 2)",
    "issue": "Box says degree N > degree D gives \"not HA, instead slant/oblique asymptote\", and problem 2 (degree 4 over degree 2) is answered \"None! Oblique!\". A slant asymptote exists only when deg N = deg D + 1; with a gap of 2 or more there is no HA and no slant asymptote, and the end behavior follows a polynomial (e.g. a parabola), not a line.",
    "correction": "State: deg N = deg D + 1 gives a slant asymptote (divide to find it); deg N >= deg D + 2 has no horizontal or slant asymptote, end behavior is polynomial-like.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u6",
    "location": "Unit 6 Review Packet Key.pdf, page 4 (Q9d)",
    "issue": "(2x^3+3)/(x-1) is labeled \"oblique\". Degree gap is 2, so there is no oblique/slant asymptote. Also \"slant\" and \"oblique\" are synonyms, yet the question presents them as separate answer choices.",
    "correction": "Answer: neither horizontal nor slant; end behavior like 2x^2 (curved, no linear asymptote). (2x^2+3)/(x-1) is the slant case.",
    "severity": "error"
  },
  {
    "unitId": "u6",
    "location": "Unit 6 Review Packet Hints.pdf, page 4 (Q8b hole)",
    "issue": "Hint lists the hole as (4,4); the key shows (4,-4).",
    "correction": "-2(x+2)/(x-1) at x=4 is -12/3 = -4, so the hole is (4,-4).",
    "severity": "error"
  },
  {
    "unitId": "u6",
    "location": "Day 8 Rational Work Problems Notes key.pdf (file named Day 8, page is Day 5), problem 10b",
    "issue": "The problem text itself says one of the two answers \"won't make sense\", but both t=2.5 and t=10 solve C=4, and C>=4 for 2.5<=t<=10 (so 2.5 h is when the drug becomes effective and 10 h is when it stops). Neither is extraneous; the question \"when do you take it again\" selects t=10.",
    "correction": "Both t=2.5 and t=10 are valid times with C=4; the \"take again\" answer is t=10 because the concentration falls below 4 afterwards.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u6",
    "location": "Day 6 Graphing Rational Functions Investigation Part 1 Notes key.pdf page 1 and Day 7 Graphing Rational FUnctions Investigation Part 2 Notes key.pdf page 1 (review box)",
    "issue": "Rules say a squared binomial gives a bounce / same-direction approach and an unsquared one passes / opposite directions. The correct rule depends on multiplicity: even multiplicity bounces/same direction, odd multiplicity crosses/opposite directions (a cubed factor still passes, flattening at the intercept). Also \"zeros are in the numerator\" is only true for numerator factors that do not cancel with the denominator.",
    "correction": "Use \"even multiplicity\" and \"odd multiplicity\" and note that cancelled factors give holes rather than intercepts/asymptotes.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u6",
    "location": "Day 1 Rational Operations Notes.pdf, pages 1-2 (simplify and multiply keys) and Unit 6 Day 1.pptx",
    "issue": "Slides require \"State any restrictions on the domain\" as step 1, but the handwritten examples cancel factors (e.g. multiply example 4 cancels four binomial factors down to 1) without listing excluded values. The final \"1\" equals the original product only for x not equal to the zeros of the original denominators.",
    "correction": "List excluded values from the original denominators (and from the divisor numerator in division) alongside the simplified answer.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u6",
    "location": "Handwritten notes pages in Day 1, 2, 3, 6-7 (headers say \"Unit 5\")",
    "issue": "Notes are headed \"Unit 5\" or \"Unit 5 Review Packet\" (old numbering) while the unit is Unit 6; file \"Day 8 Rational Work Problems Notes key\" belongs to Day 5.",
    "correction": "Treat as Unit 6; Day 5 = work problems.",
    "severity": "typo"
  },
  {
    "unitId": "u6",
    "location": "Day 8 Rational Work Problems Notes key.pdf, problem 10b (factoring step)",
    "issue": "Written 2(2t-25t+50)=0, dropping the square on the first t, after 4t^2-50t+100=0.",
    "correction": "4t^2-50t+100=2(2t^2-25t+50)=2(2t-5)(t-10).",
    "severity": "typo"
  },
  {
    "unitId": "u6",
    "location": "Day 7 Graphing Rational FUnctions Investigation Part 2 Notes key.pdf, page 1 (margin example beside the degree N > degree D row)",
    "issue": "The margin example for \"not HA, instead slant/oblique\" is x^3/x, a degree gap of 2, which has no slant asymptote.",
    "correction": "A matching example would be x^2/x (gap of exactly 1).",
    "severity": "error"
  },
  {
    "unitId": "u7",
    "location": "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.2 arc-length example 3",
    "issue": "Radius found as \"r = 30\" with a degree symbol written on the answer (r = 30 deg).",
    "correction": "A radius is a length (r = 30, in the figure units), not an angle in degrees.",
    "severity": "typo"
  },
  {
    "unitId": "u7",
    "location": "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.3 sector area example 7",
    "issue": "Work begins with \"S = theta r\" (arc-length formula) although the problem is a sector-area problem; the subsequent work correctly uses A = (1/2) theta r^2. The final conversion line appears to be written 900pi/180pi, which would equal 5, not 50 (it should be 900pi/18pi); the final answer 50 deg is correct.",
    "correction": "Start from A = (1/2) theta r^2: 5pi = 18 theta, theta = 5pi/18 rad = 50 deg.",
    "severity": "typo"
  },
  {
    "unitId": "u7",
    "location": "Day 1 Arc Measure.Length and Sector Area Notes key.pdf, p.2 comparison box",
    "issue": "States \"Arc measure is in degrees\", which is a convention rather than a rule: arc measure is the central angle and can be expressed in radians, which this same unit introduces.",
    "correction": "Say arc measure is an angle measure (usually degrees in geometry, radians here) and arc length is a distance.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u7",
    "location": "Day 3-4 Graphing Sine and Cosine Notes key.pdf, p.1 general form legend",
    "issue": "Legend says \"b = period\" and \"c = phase shift\". In y = a sin(b theta - c) + d, b is the angular frequency (period is 2 pi/|b|) and the phase shift is c/b. The later \"scaler = b/4\" lines reuse b for the period value (2pi/4, pi/2/4), clashing with b the coefficient.",
    "correction": "b controls the period: T = 2pi/|b|; phase shift = c/b; quarter-period spacing = T/4.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u7",
    "location": "Sinusoidal Graphs.pptx, slides 5, 10, 15, 18, 20",
    "issue": "Slides 5, 15 and 20 use y = A sin/cos(Bx - C) + D with phase shift C/B, but slide 18 writes y = A sin(Bx + C) + D, which has phase shift -C/B. Period stated as 2pi/B without absolute value although More Practice uses negative b (e.g. y = 2 sin(-4x)).",
    "correction": "Use one form, (Bx - C), consistently with phase shift C/B and period 2pi/|B|; for negative B use sin(-u) = -sin(u) to rewrite with a positive B.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u7",
    "location": "Day 4 Graphing Sin and Cos - More Practice.doc (problem 5) and Day 3-4 Notes key / Homework 2.docx",
    "issue": "More Practice problem 5 (y = 2 sin(-4x)) has a negative b, but the notes, the slides and the period formula as taught (2pi/b) never address negative b or the absolute value. Separately, the notes key never works a non-zero phase-shift example, although the homework asks for phase shift in every problem and More Practice 18 has a real shift (x - pi). (Homework problem 2, y = -2 sin 4 theta, has a negative a, not a negative b.)",
    "correction": "Period = 2pi/|b|; a negative b reflects the graph (sin(-bx) = -sin(bx)); phase-shift examples need c/b worked out.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u7",
    "location": "Day 2 Ferris Wheels Investiagtion Key.pdf, p.1 question 4",
    "issue": "Question asks \"how long would a person have been riding after they have reached the highest point the first time?\" The key answers 2 min, which is the time from boarding to the top (and is half a period).",
    "correction": "Reword as \"how long after boarding does the person first reach the highest point?\" (2 min for the 4-minute wheel).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u7",
    "location": "Day 2 Ferris Wheels Investiagtion Key.pdf, pp.1-3 graphs; also Day 6 Trig Applications Notes key.pdf p.1 example 1 graph",
    "issue": "Height graphs are drawn with straight line segments between quarter-revolution points (the Trig Applications example 1 graph is a zigzag too, even though its answer is a cosine). The actual height of a point on a wheel is a smooth sinusoid; the straight-line graph is only a rough picture and gives the wrong height between key points.",
    "correction": "Plot the same key points but connect with a smooth sine/cosine curve (peaks and valleys flatten).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u7",
    "location": "Day 6 Trig Applications Notes key.pdf, p.1 example 1 notation",
    "issue": "Midline is annotated \"(center axle - vertical shift)\". Probably meant as \"center axle = vertical shift\" (the dash reads like a minus). Read literally it is wrong: the midline equals the vertical shift d and equals the axle height.",
    "correction": "Midline = d = center axle height (50 m here).",
    "severity": "ambiguity"
  },
  {
    "unitId": "u7",
    "location": "Day 6 Trig Applications Notes key.pdf, p.2 example 3b (daylength on Independence Day)",
    "issue": "The key evaluates y = 2.17 cos(2 pi * 13/365.25) + 12 and reports 14.17 hours, which is the maximum (day 0). Using radian mode, 2pi*13/365.25 = 0.2236 and cos = 0.9751, so y = 2.17*0.9751 + 12 = 14.12 hours.",
    "correction": "About 14.12 hours of daylight on July 4 (13 days after the solstice).",
    "severity": "error"
  },
  {
    "unitId": "u7",
    "location": "Day 6 Trig Applications Notes key.pdf, p.2 example 4b (jump rope)",
    "issue": "Writes \"3.5 x 2 = 7\" as \"35 x 2 = 7\" for the new jump height. Also the \"doubled jump height\" of a 7 in jump gives a 14 in jump, so max is 14 in, amplitude 7 and midline 7 - consistent with the answer but not stated.",
    "correction": "3.5 x 2 = 7; new max height = 14 in, amplitude 7, midline 7, period 0.265/2 = 0.1325.",
    "severity": "typo"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc, Q20-21 and Q22; Simulation notes key p.2 (two-dice randInt(2,12,10))",
    "issue": "randInt(5,30,1) is offered as the simulation of rolling five dice once, and randInt(2,12,10) for the sum of two dice. randInt(a,b) makes every integer in the range equally likely, but sums of several dice are not equally likely (bell/triangular shaped, 7 most likely for two dice).",
    "correction": "Simulate each die: sum(randInt(1,6,5)) for five dice once; for two dice use randInt(1,6,n)+randInt(1,6,n) (two lists added). randInt(2,12) is correct only for a single 11-sided spinner.",
    "severity": "error"
  },
  {
    "unitId": "u8",
    "location": "Data Analysis Notes key p.1; Day 4 Stats Review New Key.doc Q17-19",
    "issue": "Margin of error is defined as 'the most amount a value could be smaller or bigger than the mean' and computed as 2 x SD (e.g. 2x3.11=6.22, 2x1.62=3.24), and 'confidence interval' is mean +/- 1 or 2 SD. This is the empirical-rule range for individual data values, not the margin of error or CI for a population mean/proportion (which uses the standard error s/sqrt(n), or sqrt(p(1-p)/n)). The wording 'values you can be certain...' also overstates certainty.",
    "correction": "Call mean +/- 2s the interval containing about 95% of individual values (for roughly normal data). A 95% CI for a population mean is x-bar +/- t* s/sqrt(n): for Timon (n=20, s=1.62, t* about 2.09) about +/- 0.76, i.e. roughly 1.14 to 2.66.",
    "severity": "error"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc Q19 (question asks 'What's wrong about this graph?'); Data Analysis Notes key p.1",
    "issue": "The 95% interval (-1.34, 5.14) for cars per household is negative and the data are skewed counts (an outlier of 7), so the normal-curve model does not apply. The question 'What's wrong about this graph?' has no answer in the key.",
    "correction": "Note that a negative number of cars is impossible, the data are not normal, so mean +/- 2 SD is not a valid 95% interval here.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc Q12 and Q11",
    "issue": "Key says Timon's phone-book study has no bias and that Pumba's sampling method is 'None'. A phone book (landlines) can under-cover households, and skipping non-answers to the next number is a nonresponse issue. Pumba's method is convenience sampling (first 20 driveways he came to).",
    "correction": "Timon: possible under-coverage/nonresponse, though approximately systematic; Pumba: convenience sample with under-coverage.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc Q16; Data Analysis Notes key p.2 Q10 (Alex's data, mean 68.85 vs median 68)",
    "issue": "Outliers are identified by 'mean and median furthest apart'. In the review, Timon's mean/median are 1.9 vs 2 (gap 0.1) and Pumba's 1.05 vs 1 (gap 0.05), so the gaps are trivial; the real evidence is the value 7, far above Q3 = 2.5 (upper fence Q3 + 1.5 IQR = 4.75). The heuristic can point to the right data set but is weak.",
    "correction": "Use IQR fences or visible distance from the rest; the mean-median gap is a weak heuristic.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u8",
    "location": "Day 1 Notes key p.1 ('More on Sample Data')",
    "issue": "States that each member must have an equal chance of being chosen and that a large number of random samples 'eliminates' bias. Equal chance applies to simple random sampling only (stratified and cluster samples give unequal inclusion/need weights), and random sampling does not remove nonresponse, leading-question or social-desirability bias.",
    "correction": "Random selection avoids selection bias; response and wording bias must be handled separately.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u8",
    "location": "Day 1 Notes key p.1-2",
    "issue": "Parameter and statistic are described as a 'question/quantity' and the examples name the variable (music preference, who dreams in color); stratified sampling lacks 'random sample within each group'; experiments lack random assignment, control group and placebo; observational studies 'sample is unaware' is not always true. Also, 'Sample' is described as 'a proportion of the entire group' (a subset, not a proportion) and its examples (grade level, gender, clubs) are subgroups, not a sample.",
    "correction": "A parameter/statistic is a numerical summary (e.g. 62% of students prefer pop); sample randomly within strata; experiments need random assignment and a comparison group.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u8",
    "location": "Day 2 Margin of Error doc (Q9 Barnum's, Q10 poll)",
    "issue": "The task estimates MOE from the range of sample statistics without stating a confidence level, and the poll interval 69% +/- 3.8% needs a random sample and a stated confidence level (usually 95%). A 95% margin for p-hat=0.69 and n=1003 is about 2.9% (about 3.1% at p=0.5), so the reported 3.8% likely reflects weighting/design effects.",
    "correction": "State the 95% level and the random-sample condition; interpret as the true proportion likely lies in 65.2% to 72.8%.",
    "severity": "missing-qualification"
  },
  {
    "unitId": "u8",
    "location": "Day 2 Margin of Error doc",
    "issue": "Question numbering repeats '9' (two Q9s).",
    "correction": "Renumber the second as 10 and the poll as 11.",
    "severity": "typo"
  },
  {
    "unitId": "u8",
    "location": "Simulation notes key p.2 (baseball scenario)",
    "issue": "'How many hits AND homeruns' uses sum(L1=1 and (L1=2 or 3 or 4)), which is always 0 because the outcomes are mutually exclusive; the generator also treats a home run as separate from a hit.",
    "correction": "Use sum(L1<=4) for any hit including home runs.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u8",
    "location": "Data Analysis Notes key p.2 (Alex's study, Q2-3)",
    "issue": "Alex's method (2 random males from every classroom) is correctly labelled stratified (classroom = stratum). But the key says bias is 'Not possible' and 'not influenced'; heights are self-reported, only classes in 3rd block and only males present/responding are reached, so under-coverage, nonresponse and self-report error are still possible.",
    "correction": "Stratified is acceptable; say 'little selection bias' rather than 'no bias possible'.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc Q22",
    "issue": "The five-dice frequency table is laid out for sums 1 through 10, but five-dice sums range from 5 to 30, so most possible sums cannot be recorded; the extracted table is also garbled.",
    "correction": "Tabulate sums 5-30 (or bin them) and model each die separately.",
    "severity": "ambiguity"
  },
  {
    "unitId": "u8",
    "location": "Day 4 Stats Review New Key.doc Q6-7",
    "issue": "Bias explanations overstate: 'everyone's answer would be the same' and 'everyone would say they would vote for him'.",
    "correction": "Say responses would likely be skewed toward that group's views, not identical.",
    "severity": "ambiguity"
  }
];

export const COVERAGE_GAPS: CoverageGap[] = [
  {
    "unitId": "u1",
    "gap": "Function composition as its own topic (only appears as the f(f^-1(x)) = x check on Day 6; no composition of arbitrary functions, e.g. f(g(x)) with different functions or domain of composites)"
  },
  {
    "unitId": "u1",
    "gap": "Systems of equations by substitution and elimination (u1.systems-substitution, u1.systems-elimination; only graphing is taught) - supplemental in the app"
  },
  {
    "unitId": "u1",
    "gap": "Systems with infinitely many solutions (coincident lines) and nonlinear systems"
  },
  {
    "unitId": "u1",
    "gap": "Horizontal line test as a standalone lesson (mentioned within Day 5 inverse notes only)"
  },
  {
    "unitId": "u1",
    "gap": "Dilations in depth: horizontal dilations f(bx) and reflection over y-axis appear only briefly in homework/extra practice"
  },
  {
    "unitId": "u1",
    "gap": "Absolute value graphs as transformations of |x| with horizontal dilation (only a|x-h|+k)"
  },
  {
    "unitId": "u1",
    "gap": "Linear equation review beyond forms (inequalities, parallel/perpendicular lines) is not covered"
  },
  {
    "unitId": "u2",
    "gap": "Rational Root Theorem (p/q possible zeros) is not taught; zeros are given as hints or found by calculator (homework 14-16 expect rational zeros with no hint)."
  },
  {
    "unitId": "u2",
    "gap": "Remainder Theorem as \"remainder = f(c)\" is not stated; only the implication \"remainder 0 means zero/factor\" appears in the long-division notes."
  },
  {
    "unitId": "u2",
    "gap": "Factor Theorem is not named or proved; used implicitly in Day 7-8."
  },
  {
    "unitId": "u2",
    "gap": "Special factoring patterns: only sum and difference of cubes are taught here (difference of squares, perfect-square trinomials and factoring by grouping are not part of this unit, although 10a on the review is solvable by grouping)."
  },
  {
    "unitId": "u2",
    "gap": "Complex conjugate root theorem and radical conjugates are taught by example but without the real/rational-coefficient hypothesis."
  },
  {
    "unitId": "u2",
    "gap": "Descartes' rule of signs, bounds on real zeros, polynomial inequalities, and algebraic (non-calculator) turning points are not covered."
  },
  {
    "unitId": "u3",
    "gap": "Logarithmic properties: product and quotient rules and expanding/condensing logs are not covered in any teacher notes for this unit (only the power rule appears, in the Day 5 web handout, as a tool for solving for time)"
  },
  {
    "unitId": "u3",
    "gap": "Horizontal asymptotes and graph transformations of exponential functions (y = a*b^(x-h)+k): only the parent table for 4^x/3^x and D/R of inverses are covered; Day 7 is \"Deltamath only\""
  },
  {
    "unitId": "u3",
    "gap": "The constant e and continuous growth derivation: e is introduced only as a base/ln and as A = Pe^(rt); no limit definition"
  },
  {
    "unitId": "u3",
    "gap": "Extraneous solutions of log equations with product/quotient properties: not covered (only the check-your-answers step)"
  },
  {
    "unitId": "u3",
    "gap": "Compound interest in terms of effective annual yield (APY): not covered"
  },
  {
    "unitId": "u3",
    "gap": "Formal one-to-one/horizontal-line-test justification for inverse functions in the exponential/log context: only touched in Day 1 extra WS"
  },
  {
    "unitId": "u4",
    "gap": "Composite solids: only three composite-volume problems in the Practice 10-5 homework; no notes or surface-area-of-composite items."
  },
  {
    "unitId": "u4",
    "gap": "Cross sections: only an unworked multiple-choice worksheet with letter-only key; no notes on cross-section area, scaling or conic sections."
  },
  {
    "unitId": "u4",
    "gap": "Solids of revolution/rotations: named on the overview page but no material found."
  },
  {
    "unitId": "u4",
    "gap": "Hemispheres, spherical caps, or sphere cross-section radius sqrt(R^2-d^2) are not taught."
  },
  {
    "unitId": "u4",
    "gap": "Cavalieri principle / why V=Bh and ⅓Bh are not derived."
  },
  {
    "unitId": "u4",
    "gap": "Equation of a circle with three points, intersection of a circle and a line (systems), and graphing a circle as two semicircle functions are not covered."
  },
  {
    "unitId": "u4",
    "gap": "Density and comparing volumes (listed on overview Day 4) is in Unit 5 Day 9 instead."
  },
  {
    "unitId": "u5",
    "gap": "Circle-segment and angle theorems are covered, but there is no formal proof of the inscribed angle theorem or the power-of-a-point theorems in the teacher's materials (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Tangent properties as standalone theorems (radius perpendicular to tangent; two tangent segments from one external point are congruent) are not explicitly taught; only the tangent-secant/tangent-tangent angle and segment formulas appear (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Chord theorems (congruent chords have congruent arcs; perpendicular bisector of a chord passes through the center; equidistant chords) are not in the materials read (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Centroid coordinate formula (average of the vertex coordinates) and the equations of perpendicular bisectors/altitudes to find the circumcenter/orthocenter by algebra are only touched by an outside Pearson worksheet; no taught method (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Euler line (circumcenter, centroid, orthocenter collinear) and incircle/circumcircle radius formulas are not covered (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Arc length and sector area are taught in degrees only; radian versions are in Unit 7."
  },
  {
    "unitId": "u5",
    "gap": "Parallelogram proofs cover opposite sides, diagonals and opposite angles; proofs for rectangle/rhombus diagonals and kite/trapezoid properties are not covered (supplemental)."
  },
  {
    "unitId": "u5",
    "gap": "Density is covered as mass/volume and population/area with science-style worksheets; no area-and-volume density of composite figures or density of 2D regions (e.g., mass per unit area) is developed beyond population density."
  },
  {
    "unitId": "u6",
    "gap": "Finding the equation of a slant asymptote by long division (the teacher only classifies slant/oblique)"
  },
  {
    "unitId": "u6",
    "gap": "End behavior of rational functions when degree of numerator is two or more above the denominator (no HA or slant asymptote)"
  },
  {
    "unitId": "u6",
    "gap": "Writing a rational function from its graph or from given features"
  },
  {
    "unitId": "u6",
    "gap": "Hole-versus-asymptote decisions when a factor only partially cancels (e.g. (x-1)^2/(x-1)^3)"
  },
  {
    "unitId": "u6",
    "gap": "Domain and range of a rational function written in interval notation (teacher uses \"x ≠\" and ordered pairs)"
  },
  {
    "unitId": "u6",
    "gap": "Sign analysis / test intervals to sketch behavior between asymptotes"
  },
  {
    "unitId": "u6",
    "gap": "Rational inequalities (not requested, not taught)"
  },
  {
    "unitId": "u7",
    "gap": "Reference angles (not taught explicitly; only implicit via the unit circle)"
  },
  {
    "unitId": "u7",
    "gap": "Quadrant signs (not taught explicitly; signs are read off the labelled circle)"
  },
  {
    "unitId": "u7",
    "gap": "Tangent (the teacher unit circle shows only cos and sin; tangent is never defined or evaluated)"
  },
  {
    "unitId": "u7",
    "gap": "Fundamental trigonometric identities (Pythagorean, quotient, reciprocal) are not in the teacher materials"
  },
  {
    "unitId": "u7",
    "gap": "Coterminal angles / angles beyond 2 pi and negative angles on the unit circle"
  },
  {
    "unitId": "u7",
    "gap": "Phase shifts only appear in the slide deck and homework; no worked phase-shift example in the handwritten notes"
  },
  {
    "unitId": "u7",
    "gap": "Trigonometric applications beyond cosine models (no solving trig equations, no sine models, no right-triangle trig)"
  },
  {
    "unitId": "u8",
    "gap": "Convenience sampling is never named (Pumba's driveway study is implicit); undercoverage/'only asked basketball players' is used instead."
  },
  {
    "unitId": "u8",
    "gap": "Simple random sampling is called just 'random'."
  },
  {
    "unitId": "u8",
    "gap": "Experiments: no explicit coverage of control groups, placebo, blinding or replication; random assignment only appears as one investigation question."
  },
  {
    "unitId": "u8",
    "gap": "Confidence intervals and margin of error are taught informally (mean +/- 2 SD, range of sample statistics, given poll MOE); no standard-error formulas or conditions (random sample, large enough n)."
  },
  {
    "unitId": "u8",
    "gap": "Correlation versus causation is not named; only the 'can we draw cause-and-effect conclusions' question appears."
  },
  {
    "unitId": "u8",
    "gap": "Evaluating articles is covered; scatterplots/correlation coefficient are not covered."
  }
];
