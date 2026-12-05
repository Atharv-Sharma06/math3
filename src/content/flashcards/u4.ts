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
  return { id: `u4.card.${slug}`, type, unitId: "u4", skillIds, front, back, source: "builtin", ...extra };
}

const CE = "u4.circle-equation";
const CF = "u4.circle-from-conditions";
const CS = "u4.circle-complete-square";
const CM = "u4.circle-measures";
const SP = "u4.sphere";
const PC = "u4.prism-cylinder";
const SH = "u4.slant-height";
const PY = "u4.pyramid-cone";
const CO = "u4.composite-solids";
const PG = "u4.poly-geometry";
const XS = "u4.cross-sections";

const circleGraph = (h: number, k: number, r: number): Diagram => ({
  type: "graph",
  x: [-8, 8],
  y: [-8, 8],
  curves: [{ kind: "parametric", x: `${h}+${r}*cos(t)`, y: `${k}+${r}*sin(t)`, t: [0, 6.283185307], tone: "accent" }],
  points: [{ x: h, y: k, tone: "accent" }],
});

export const CARDS: Flashcard[] = [
  /* ---------- Definitions ---------- */
  c("def-circle", "definition", [CM, CE], "Define a circle using the idea of distance.", "The set of all points in a plane that are the same distance (the radius) from a fixed point (the center).", { why: "This sentence is the whole reason the equation looks the way it does: distance to the center equals $r$." }),
  c("def-sphere", "definition", [SP], "What is a sphere, in one sentence?", "The set of all points in space that are the same distance, $r$, from a fixed center point. It is the 3-D version of a circle."),
  c("def-tangent", "definition", [CF], "What is a tangent line to a circle, and what is special about the radius to the point of tangency?", "A tangent line touches the circle at exactly one point. The radius drawn to that point is perpendicular to the tangent line.", { tags: ["tangent"] }),
  c("def-general-vs-standard", "definition", [CE, CS], "Name the two forms of a circle's equation and say how they differ.", "Center-radius (standard) form: $(x-h)^2+(y-k)^2=r^2$ shows the center and radius directly. General form: $x^2+y^2+Dx+Ey+F=0$ is the same equation multiplied out, with everything on the left."),
  c("def-lateral", "definition", [PC, PY], "What is the difference between lateral area and total surface area?", "Lateral area is only the side faces (not the bases). Total surface area is the lateral area PLUS the area of the base or bases."),
  c("def-slant", "definition", [SH, PY], "What is slant height, and how does it compare to the height?", "The slant height $\\ell$ is the distance from the apex down along a lateral face (pyramid) or side (cone) to the base. The height $h$ is the perpendicular distance from apex to base. The slant height is always longer, because it is the hypotenuse of the right triangle containing $h$.", { why: "Volume uses $h$; lateral area uses $\\ell$." }),
  c("def-apothem", "definition", [SH, PY], "What is the apothem of a regular polygon, and where does it appear in a pyramid?", "The apothem is the distance from the center of a regular polygon to the midpoint of a side. In a regular pyramid it is the horizontal leg of the right triangle that gives the slant height: $\\ell^2=h^2+a^2$."),
  c("def-regular-right", "definition", [PY], "What do \"regular pyramid\" and \"right cone\" mean, and why does it matter?", "A regular pyramid has a regular polygon base and congruent isosceles lateral faces; a right cone has its apex directly above the center of the base. The formulas $LA=\\tfrac12P\\ell$ and $LA=\\pi r\\ell$ are valid only for these."),
  c("def-cross-section", "definition", [XS], "What is a cross section?", "The 2-D shape formed where a plane cuts through a 3-D solid."),
  c("def-composite", "definition", [CO], "What is a composite solid and how do you find its volume?", "A solid made of simpler solids joined together or with parts removed. Split it into familiar pieces; ADD the volumes of joined pieces and SUBTRACT the volume of any piece cut out."),

  /* ---------- Concepts ---------- */
  c("why-r-squared", "concept", [CE], "In $(x-h)^2+(y-k)^2=r^2$, why is the number on the right the radius SQUARED?", "Because the equation comes from the distance formula $\\sqrt{(x-h)^2+(y-k)^2}=r$ after squaring both sides. A right side of $16$ means $r=4$; $12$ means $r=2\\sqrt3$.", { why: "So going from equation to radius always means taking a square root." }),
  c("why-sign-flip", "concept", [CE], "Why does $(x+3)^2$ mean the center's x-coordinate is $-3$?", "The equation has $x-h$. Since $x+3=x-(-3)$, we have $h=-3$. The sign inside the parentheses is the opposite of the coordinate.", { why: "Shifting a graph right by $h$ replaces $x$ with $x-h$, the same as for any function." }),
  c("why-both-sides", "concept", [CS], "When completing the square for a circle, why must the number you add also be added to the right side?", "An equation stays true only if both sides change equally. Adding $(b/2)^2$ to the left to build a perfect square would otherwise change the equation."),
  c("center-from-diameter", "concept", [CF], "Given the endpoints of a diameter, how do you find the center and radius?", "The center is the midpoint of the endpoints. The radius is half the distance between the endpoints (or the distance from the center to either endpoint). For an equation you only need $r^2$, which comes from the squared distances."),
  c("area-given", "concept", [CF, CM], "A circle has area $47\\pi$. What goes on the right side of its equation?", "$47$. Since $A=\\pi r^2$, $r^2=47$. Do not write $47\\pi$.", { why: "The area formula already contains the $\\pi$; dividing by it leaves $r^2$." }),
  c("why-one-third", "concept", [PY], "Why does the volume of a pyramid or cone have a $\\tfrac13$?", "A pyramid holds exactly one third as much as the prism with the same base and height (and a cone one third of the cylinder). Three pyramids fit into the matching prism.", { why: "Hence $V=\\tfrac13Bh$ and $V=\\tfrac13\\pi r^2h$." }),
  c("why-cyl-lateral", "concept", [PC], "Why is the lateral area of a cylinder $2\\pi rh$?", "Unroll the curved side into a rectangle. Its width is the circumference of the base, $2\\pi r$, and its height is $h$. Area = width times height."),
  c("scaling", "concept", [SP], "If you double a sphere's radius, what happens to its surface area and its volume?", "Surface area becomes $4$ times as big ($2^2$). Volume becomes $8$ times as big ($2^3$).", { why: "$SA$ has $r^2$ and $V$ has $r^3$." }),
  c("sphere-from-volume", "concept", [SP], "A sphere's volume is given and you need its surface area. What is the first step?", "Solve $V=\\tfrac43\\pi r^3$ for $r$ using a CUBE root: $r=\\sqrt[3]{3V/(4\\pi)}$. Then use $SA=4\\pi r^2$ with the unrounded $r$."),
  c("parallel-slice", "concept", [XS], "What shape is a slice of a pyramid or prism made parallel to the base?", "A copy of the base shape (smaller for a pyramid, the same size for a prism). A square pyramid gives a square, not a triangle."),

  /* ---------- Graph / diagram recognition ---------- */
  c("graph-read-1", "graph", [CE], "Read the circle: give its center, its radius and its equation.", "Center $(2,-3)$, radius $4$.\n\n$(x-2)^2+(y+3)^2=16$", { frontDiagram: circleGraph(2, -3, 4), why: "Count units from the center to the edge of the circle to get $r$, then flip the signs of the center for the parentheses." }),
  c("graph-read-2", "graph", [CE], "Write the equation of this circle.", "Center $(-4,2)$, radius $3$: $(x+4)^2+(y-2)^2=9$.", { frontDiagram: circleGraph(-4, 2, 3) }),
  c("graph-cone-labels", "graph", [SH, PY], "In this cone, which labeled length goes in the VOLUME formula, and which goes in the LATERAL AREA formula?", "Volume $\\tfrac13\\pi r^2h$ uses $r$ and the height $h$. Lateral area $\\pi r\\ell$ uses $r$ and the slant height $\\ell$.", { frontDiagram: { type: "solid", solid: "cone", labels: { r: "r", h: "h", l: "\u2113" } } }),
  c("graph-pyramid-triangle", "graph", [SH, PY], "A square pyramid has base edge $10$ and height $12$. Which right triangle gives its slant height, and what is it?", "The triangle with legs $h=12$ and half the base edge $5$: $\\ell=\\sqrt{12^2+5^2}=13$.", { frontDiagram: { type: "solid", solid: "square-pyramid", labels: { s: "10", h: "12", l: "?" } } }),
  c("graph-tangent", "graph", [CF], "This circle has center $(1,3)$ and radius $3$. It is tangent to the x-axis. At what point does it touch?", "At $(1,0)$, directly below the center. Radius $3$ equals the center's distance to the line $y=0$.", { frontDiagram: { type: "graph", x: [-4, 6], y: [-2, 8], curves: [{ kind: "parametric", x: "1+3*cos(t)", y: "3+3*sin(t)", t: [0, 6.283185307], tone: "accent" }], points: [{ x: 1, y: 3, tone: "accent" }, { x: 1, y: 0, tone: "danger" }] } }),

  /* ---------- Common mistakes ---------- */
  c("mistake-sign", "mistake", [CE], "A student reads $(x-2)^2+(y+1)^2=9$ as having center $(2,1)$. What went wrong and how do you fix it?", "They did not flip the sign of the $y$ part. $y+1=y-(-1)$, so $k=-1$ and the center is $(2,-1)$. Fix: rewrite $(y+1)$ as $(y-(-1))$.", { tags: ["mistake"] }),
  c("mistake-diameter", "mistake", [CM, SP, PC], "What is the most common error when a problem gives a diameter?", "Plugging the diameter into a formula that needs the radius. Halve it first: $r=d/2$.", { why: "Using the diameter makes areas 4 times and volumes 8 times too large." }),
  c("mistake-expand", "mistake", [PG, CS], "Why is $(x-3)^2=x^2-9$ wrong, and what is the correct expansion?", "Squaring a binomial is not squaring each term. $(x-3)^2=(x-3)(x-3)=x^2-6x+9$ has a middle term.", { tags: ["mistake"] }),
  c("mistake-slant", "mistake", [SH, PY], "A student uses the slant height in $V=\\tfrac13Bh$. Why is that wrong?", "Volume needs the perpendicular height $h$, which is shorter than the slant height $\\ell$. Find $h$ from the right triangle $r^2+h^2=\\ell^2$ (or $a^2+h^2=\\ell^2$ for a pyramid) if only $\\ell$ is given.", { tags: ["mistake"] }),
  c("mistake-base", "mistake", [PC, PY], "In a total surface area problem, which pieces do students most often forget?", "The base(s): two bases for a prism or cylinder, one for a pyramid or cone. Total surface area = lateral area + base area(s).", { tags: ["mistake"] }),
  c("mistake-r2-positive", "mistake", [CS], "After completing the square, the right side is $-7$. What does that tell you?", "There is no real circle: a sum of squares cannot be negative. If the right side were $0$ the graph would be a single point. Always check $r^2>0$."),

  /* ---------- Strategies ---------- */
  c("strategy-complete-square", "strategy", [CS], "List the steps to convert $x^2+y^2+Dx+Ey+F=0$ to center-radius form.", "1. Group $x$ terms and $y$ terms, move the constant right.\n2. Add $(D/2)^2$ and $(E/2)^2$ to BOTH sides.\n3. Factor into $(x+D/2)^2+(y+E/2)^2$.\n4. Read center and $r^2$; check $r^2>0$."),
  c("strategy-center-point", "strategy", [CF], "A circle has center $(h,k)$ and passes through $(p,q)$. How do you write its equation without finding $r$?", "Compute $r^2=(p-h)^2+(q-k)^2$ and write $(x-h)^2+(y-k)^2=r^2$. No square root is needed."),
  c("strategy-tangent", "strategy", [CF], "A circle with center $(h,k)$ is tangent to the line $x=c$. How do you find the radius and the point of tangency?", "Radius $r=|h-c|$ (the horizontal gap). The point of tangency is $(c,k)$, level with the center. For $y=c$ use $r=|k-c|$ and the point $(h,c)$."),
  c("strategy-solid-plan", "strategy", [PC, PY, SP], "What is a good plan for any surface-area or volume problem?", "Sketch and label; decide lateral, total or volume; find missing lengths with the Pythagorean theorem; write the formula; substitute; compute exactly and round last; check units."),
  c("strategy-hidden-height", "strategy", [SH], "A pyramid gives the slant height $45$ and half the base edge $27$. How do you get the height?", "Solve the right triangle for a leg: $h=\\sqrt{45^2-27^2}=\\sqrt{1296}=36$."),
  c("strategy-shaded", "strategy", [PG], "How do you find the area of a shaded region with polynomial sides?", "Big area minus small area. Put the subtracted polynomial in parentheses and distribute the negative sign to every term, then combine like terms."),
  c("strategy-composite-sa", "strategy", [CO], "When finding the surface area of a composite solid, which faces do you count?", "Only the exposed faces. Faces glued together are hidden and not counted; a hole adds new inside surface that is counted."),

  /* ---------- Geometry relationships ---------- */
  c("geo-cone-triangle", "geometry", [SH], "What is the relationship between $r$, $h$ and $\\ell$ in a cone?", "$r^2+h^2=\\ell^2$. They form a right triangle with $\\ell$ as the hypotenuse.", { backDiagram: { type: "solid", solid: "cone", labels: { r: "r", h: "h", l: "\u2113" } } }),
  c("geo-hexagon-apothem", "geometry", [SH, PY], "A regular hexagon has side $s$. What is its apothem?", "$a=\\tfrac{\\sqrt3}{2}s$. A hexagon splits into six equilateral triangles and the apothem is the altitude of one."),
  c("geo-rotate-triangle", "geometry", [XS], "A right triangle is rotated $360^\\circ$ about one of its legs. What solid forms, and which parts are $r$, $h$ and $\\ell$?", "A cone. The leg on the axis is the height $h$, the other leg is the radius $r$, and the hypotenuse is the slant height $\\ell$."),
  c("geo-rotate-rect", "geometry", [XS], "What solid forms when a rectangle is rotated about a line that does not touch it?", "A hollow cylinder (pipe or washer). The gap becomes the inner radius, gap plus width the outer radius: $V=\\pi(R^2-r^2)h$."),
  c("geo-cone-slices", "geometry", [XS], "What cross sections does a cone give for a cut parallel to the base, a vertical cut through the apex, and a tilted cut?", "Parallel to the base: a circle. Vertical through the apex: an isosceles triangle. Tilted (not through the apex, and staying on the curved side): an ellipse."),
  c("geo-sphere-slices", "geometry", [XS, SP], "What shape is every plane slice of a sphere?", "A circle. The slice has radius $\\sqrt{R^2-d^2}$ where $d$ is the distance from the center to the plane.", { why: "At $d=0$ the slice is a great circle of radius $R$." }),
  c("geo-hole-slice", "geometry", [XS], "A cube has a round hole drilled top to bottom. What do a horizontal slice through the hole and a vertical slice through the hole look like?", "Horizontal: a square with a circular hole in the middle. Vertical through the hole's center: two rectangles separated by a gap."),
];
