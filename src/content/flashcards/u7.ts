import type { Flashcard } from "@/lib/flashcards/types";

const r = String.raw;

/* ------------------------------------------------------------------ */
/* Unit circle: one card per special angle, covering degrees AND       */
/* radians (the front alternates which unit is given).                 */
/* ------------------------------------------------------------------ */

interface Special {
  deg: number;
  rad: string;
  cos: string;
  sin: string;
  tan: string | null; // null = does not exist
  ref: string;
}

const SPECIAL: Special[] = [
  { deg: 0, rad: "0", cos: "1", sin: "0", tan: "0", ref: "On the positive x-axis." },
  { deg: 30, rad: r`\frac{\pi}{6}`, cos: r`\frac{\sqrt3}{2}`, sin: r`\frac12`, tan: r`\frac{\sqrt3}{3}`, ref: "Quadrant I. Reference angle 30 degrees." },
  { deg: 45, rad: r`\frac{\pi}{4}`, cos: r`\frac{\sqrt2}{2}`, sin: r`\frac{\sqrt2}{2}`, tan: "1", ref: "Quadrant I. Both coordinates are equal." },
  { deg: 60, rad: r`\frac{\pi}{3}`, cos: r`\frac12`, sin: r`\frac{\sqrt3}{2}`, tan: r`\sqrt3`, ref: "Quadrant I. Reference angle 60 degrees." },
  { deg: 90, rad: r`\frac{\pi}{2}`, cos: "0", sin: "1", tan: null, ref: "Straight up: x is 0, so tangent y/x does not exist." },
  { deg: 120, rad: r`\frac{2\pi}{3}`, cos: r`-\frac12`, sin: r`\frac{\sqrt3}{2}`, tan: r`-\sqrt3`, ref: "Quadrant II. Reference angle 60 degrees; x is negative." },
  { deg: 135, rad: r`\frac{3\pi}{4}`, cos: r`-\frac{\sqrt2}{2}`, sin: r`\frac{\sqrt2}{2}`, tan: "-1", ref: "Quadrant II. Reference angle 45 degrees; x is negative." },
  { deg: 150, rad: r`\frac{5\pi}{6}`, cos: r`-\frac{\sqrt3}{2}`, sin: r`\frac12`, tan: r`-\frac{\sqrt3}{3}`, ref: "Quadrant II. Reference angle 30 degrees; x is negative." },
  { deg: 180, rad: r`\pi`, cos: "-1", sin: "0", tan: "0", ref: "On the negative x-axis." },
  { deg: 210, rad: r`\frac{7\pi}{6}`, cos: r`-\frac{\sqrt3}{2}`, sin: r`-\frac12`, tan: r`\frac{\sqrt3}{3}`, ref: "Quadrant III. Reference angle 30 degrees; both coordinates negative." },
  { deg: 225, rad: r`\frac{5\pi}{4}`, cos: r`-\frac{\sqrt2}{2}`, sin: r`-\frac{\sqrt2}{2}`, tan: "1", ref: "Quadrant III. Reference angle 45 degrees." },
  { deg: 240, rad: r`\frac{4\pi}{3}`, cos: r`-\frac12`, sin: r`-\frac{\sqrt3}{2}`, tan: r`\sqrt3`, ref: "Quadrant III. Reference angle 60 degrees." },
  { deg: 270, rad: r`\frac{3\pi}{2}`, cos: "0", sin: "-1", tan: null, ref: "Straight down: x is 0, so tangent does not exist." },
  { deg: 300, rad: r`\frac{5\pi}{3}`, cos: r`\frac12`, sin: r`-\frac{\sqrt3}{2}`, tan: r`-\sqrt3`, ref: "Quadrant IV. Reference angle 60 degrees; y is negative." },
  { deg: 315, rad: r`\frac{7\pi}{4}`, cos: r`\frac{\sqrt2}{2}`, sin: r`-\frac{\sqrt2}{2}`, tan: "-1", ref: "Quadrant IV. Reference angle 45 degrees." },
  { deg: 330, rad: r`\frac{11\pi}{6}`, cos: r`\frac{\sqrt3}{2}`, sin: r`-\frac12`, tan: r`-\frac{\sqrt3}{3}`, ref: "Quadrant IV. Reference angle 30 degrees; y is negative." },
];

const unitCircleCards: Flashcard[] = SPECIAL.map((a, i) => {
  const degFront = i % 2 === 0;
  const given = degFront ? r`$\theta=${a.deg}^\circ$` : r`$\theta=${a.rad}$`;
  const ask = degFront ? "What is this angle in radians" : "What is this angle in degrees";
  const tan = a.tan === null ? "$\\tan\\theta$ does not exist" : `$\\tan\\theta=${a.tan}$`;
  return {
    id: `u7.card.uc-${a.deg}`,
    type: "unit-circle",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values", "u7.deg-rad"],
    front: `${given}. ${ask}, and what are the exact values of $\\cos\\theta$, $\\sin\\theta$ and $\\tan\\theta$?`,
    back: `$${a.deg}^\\circ=${a.rad}$ radians.\n\n$\\cos\\theta=${a.cos}$, $\\sin\\theta=${a.sin}$, ${tan}.\n\nThe point is $(${a.cos},\\ ${a.sin})$.`,
    backDiagram: { type: "unit-circle", angleDeg: a.deg, showPoint: true, showReference: true, showCoordinates: true },
    why: a.ref,
    source: "builtin",
    tags: ["unit circle", "exact values"],
  };
});

const unitCircleExtra: Flashcard[] = [
  {
    id: "u7.card.uc-axes",
    type: "unit-circle",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values"],
    front: r`Give $(\cos\theta,\sin\theta)$ at $\theta=0$, $\dfrac{\pi}{2}$, $\pi$ and $\dfrac{3\pi}{2}$ without looking at a table.`,
    back: r`$0:\ (1,0)$ \quad $\dfrac{\pi}{2}:\ (0,1)$ \quad $\pi:\ (-1,0)$ \quad $\dfrac{3\pi}{2}:\ (0,-1)$.`,
    why: "These are the four points where the circle meets the axes, so one coordinate is 0 and the other is 1 or -1.",
    source: "builtin",
    tags: ["unit circle", "quadrantal"],
  },
  {
    id: "u7.card.uc-reverse-sin-half",
    type: "unit-circle",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values", "u7.reference-angles"],
    front: r`Which angles in $[0,2\pi)$ have $\sin\theta=\dfrac12$? Give them in radians.`,
    back: r`$\theta=\dfrac{\pi}{6}$ and $\theta=\dfrac{5\pi}{6}$.`,
    why: "Sine is the y-coordinate, positive in Quadrants I and II. The reference angle is pi/6, so the Quadrant II angle is pi minus pi/6.",
    source: "builtin",
    tags: ["unit circle", "solve"],
  },
  {
    id: "u7.card.uc-reverse-cos-neg-rad2",
    type: "unit-circle",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values", "u7.reference-angles"],
    front: r`Which angles in $[0^\circ,360^\circ)$ have $\cos\theta=-\dfrac{\sqrt2}{2}$?`,
    back: r`$\theta=135^\circ$ and $\theta=225^\circ$.`,
    why: "Cosine is negative in Quadrants II and III, and the reference angle is 45 degrees.",
    source: "builtin",
    tags: ["unit circle", "solve"],
  },
  {
    id: "u7.card.uc-reverse-tan-one",
    type: "unit-circle",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values", "u7.quadrant-signs"],
    front: r`Which angles in $[0,2\pi)$ have $\tan\theta=1$?`,
    back: r`$\theta=\dfrac{\pi}{4}$ and $\theta=\dfrac{5\pi}{4}$.`,
    why: "Tangent is y/x, which equals 1 when x and y are equal. That happens at the 45 degree line in Quadrants I and III, where both signs match.",
    source: "builtin",
    tags: ["unit circle", "tangent"],
  },
];

/* ------------------------------------------------------------------ */

const otherCards: Flashcard[] = [
  /* definitions */
  {
    id: "u7.card.def-radian",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.deg-rad"],
    front: "In your own words, what is one radian?",
    back: r`The angle at the center of a circle that cuts off an arc exactly as long as the radius. A full turn is $2\pi$ radians, so $\pi$ radians $=180^\circ$.`,
    why: "Radians measure an angle by how many radii of arc it spans, which is why s = (theta)(r) needs no conversion factor.",
    source: "builtin",
    tags: ["radians"],
  },
  {
    id: "u7.card.def-arc-measure-length",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.arc-length-radians"],
    front: "What is the difference between arc measure and arc length, and what kind of quantity is each?",
    back: r`**Arc measure** is the central angle (degrees or radians). **Arc length** is a distance along the curve (cm, in, ft), found with $s=\theta r$ when $\theta$ is in radians.`,
    source: "builtin",
    tags: ["arc"],
  },
  {
    id: "u7.card.def-amplitude",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features"],
    front: r`For $y=a\sin(bx-c)+d$, how do you get the amplitude from the equation and from a graph, and can it be negative?`,
    back: r`Amplitude $=|a|=\dfrac{\max-\min}{2}$. It is a distance from the midline, so it is never negative. A negative $a$ flips the graph over the midline.`,
    source: "builtin",
    tags: ["amplitude"],
  },
  {
    id: "u7.card.def-period",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features"],
    front: r`What is the period of $y=a\sin(bx)$, and why is $b$ not the period?`,
    back: r`Period $=\dfrac{2\pi}{|b|}$. The coefficient $b$ is how many cycles fit in $2\pi$, so a bigger $b$ gives a shorter period.`,
    why: "Check: sin(3x) repeats three times between 0 and 2 pi, so each cycle has length 2 pi over 3.",
    source: "builtin",
    tags: ["period"],
  },
  {
    id: "u7.card.def-midline",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features", "u7.ferris-wheel"],
    front: "How do you find the midline of a sinusoid from its maximum and minimum, and what does it represent on a Ferris wheel?",
    back: r`Midline $y=d=\dfrac{\max+\min}{2}$. On a Ferris wheel it is the height of the center axle.`,
    source: "builtin",
    tags: ["midline"],
  },
  {
    id: "u7.card.def-phase-shift",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features"],
    front: r`In $y=a\sin(bx-c)+d$, what is the phase shift and which direction is it?`,
    back: r`Phase shift $=\dfrac{c}{b}$, to the right if positive and left if negative. Divide by $b$; do not use $c$ alone.`,
    source: "builtin",
    tags: ["phase shift"],
  },
  {
    id: "u7.card.def-reference-angle",
    type: "definition",
    unitId: "u7",
    skillIds: ["u7.reference-angles"],
    front: r`What is a reference angle and what is the reference angle of $\dfrac{5\pi}{6}$?`,
    back: r`The acute angle between the terminal side and the x-axis. For $\dfrac{5\pi}{6}$ (Quadrant II) it is $\pi-\dfrac{5\pi}{6}=\dfrac{\pi}{6}$.`,
    source: "builtin",
    tags: ["reference angle"],
  },

  /* concepts */
  {
    id: "u7.card.concept-cos-x-sin-y",
    type: "concept",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values"],
    front: r`A point on the unit circle is $(x,y)$. Which of $\cos\theta$ and $\sin\theta$ is each coordinate, and why is $x^2+y^2=1$ the same as $\sin^2\theta+\cos^2\theta=1$?`,
    back: r`$x=\cos\theta$ and $y=\sin\theta$. Every point on the circle has $x^2+y^2=1$; substitute $x=\cos\theta$, $y=\sin\theta$.`,
    source: "builtin",
    tags: ["unit circle", "identity"],
  },
  {
    id: "u7.card.concept-start-points",
    type: "concept",
    unitId: "u7",
    skillIds: ["u7.sinusoid-graph"],
    front: "Where does a plain sine graph start, and where does a plain cosine graph start? List the five key y-values of each over one period.",
    back: r`Sine starts at the midline going up: $0,\,1,\,0,\,-1,\,0$. Cosine starts at its maximum: $1,\,0,\,-1,\,0,\,1$.`,
    source: "builtin",
    tags: ["sine", "cosine", "graph"],
  },
  {
    id: "u7.card.concept-start-choice",
    type: "concept",
    unitId: "u7",
    skillIds: ["u7.sinusoid-equation", "u7.trig-applications"],
    front: r`A model starts at its minimum when $t=0$. Do you use $+a\cos$ or $-a\cos$? What about starting at the maximum?`,
    back: r`Starts at the minimum: $-a\cos$. Starts at the maximum: $+a\cos$. Check $t=0$ against the story.`,
    why: "cos 0 = 1, so a positive a gives d + a (the max), and a negative a gives d - a (the min).",
    source: "builtin",
    tags: ["model"],
  },

  /* graph recognition */
  {
    id: "u7.card.graph-2sin-1",
    type: "graph",
    unitId: "u7",
    skillIds: ["u7.sinusoid-graph", "u7.sinusoid-equation"],
    front: "Give the amplitude, period, midline and an equation for this graph.",
    frontDiagram: {
      type: "graph",
      x: [-0.3, 6.6],
      y: [-3, 4],
      curves: [{ kind: "fn", expr: "2*sin(x)+1", tone: "accent" }],
      points: [
        { x: Math.PI / 2, y: 3, label: "(π/2, 3)" },
        { x: (3 * Math.PI) / 2, y: -1, label: "(3π/2, -1)" },
      ],
      xTicks: "pi",
    },
    back: r`Max $3$ and min $-1$: midline $1$, amplitude $2$. One cycle takes $2\pi$ (so $b=1$) and it starts at the midline going up: $y=2\sin x+1$.`,
    source: "builtin",
    tags: ["graph"],
  },
  {
    id: "u7.card.graph-neg-cos",
    type: "graph",
    unitId: "u7",
    skillIds: ["u7.sinusoid-graph", "u7.sinusoid-equation"],
    front: "This graph starts at its minimum when x = 0. Find the amplitude, period and a cosine equation.",
    frontDiagram: {
      type: "graph",
      x: [-0.3, 3.6],
      y: [-4, 4],
      curves: [{ kind: "fn", expr: "-3*cos(2*x)", tone: "accent" }],
      points: [
        { x: 0, y: -3, label: "(0, -3)" },
        { x: Math.PI / 2, y: 3, label: "(π/2, 3)" },
      ],
      xTicks: "pi",
    },
    back: r`Amplitude $3$, midline $0$. The min at $0$ and max at $\dfrac{\pi}{2}$ are half a period apart, so $T=\pi$ and $b=2$. Starting at a minimum gives $y=-3\cos(2x)$.`,
    source: "builtin",
    tags: ["graph"],
  },
  {
    id: "u7.card.graph-ferris",
    type: "graph",
    unitId: "u7",
    skillIds: ["u7.ferris-wheel"],
    front: "This graph shows a rider's height on a Ferris wheel. Find the diameter, axle height and time per revolution.",
    frontDiagram: {
      type: "graph",
      x: [0, 10],
      y: [0, 100],
      curves: [{ kind: "fn", expr: "-40*cos(2*pi*x/5)+55", tone: "accent" }],
      points: [
        { x: 0, y: 15, label: "(0, 15)" },
        { x: 2.5, y: 95, label: "(2.5, 95)" },
      ],
      xLabel: "time (min)",
      yLabel: "height (m)",
    },
    back: r`Diameter $=95-15=80$ m. Axle $=\dfrac{95+15}{2}=55$ m. The first peak is at $2.5$ min, half a period, so one revolution takes $5$ min.`,
    source: "builtin",
    tags: ["graph", "Ferris wheel"],
  },
  {
    id: "u7.card.graph-sin-cos-compare",
    type: "graph",
    unitId: "u7",
    skillIds: ["u7.sinusoid-graph"],
    front: "Which of these two curves is sine and which is cosine, and how are they related by a shift?",
    frontDiagram: {
      type: "graph",
      x: [-0.3, 6.6],
      y: [-1.5, 1.5],
      curves: [
        { kind: "fn", expr: "sin(x)", tone: "accent", label: "A" },
        { kind: "fn", expr: "cos(x)", tone: "secondary", label: "B" },
      ],
      xTicks: "pi",
    },
    back: r`Curve A starts at $0$ going up: sine. Curve B starts at $1$: cosine. Cosine is sine shifted left $\dfrac{\pi}{2}$: $\cos x=\sin\!\left(x+\dfrac{\pi}{2}\right)$.`,
    source: "builtin",
    tags: ["graph"],
  },

  /* common mistakes */
  {
    id: "u7.card.mistake-degrees-in-s",
    type: "mistake",
    unitId: "u7",
    skillIds: ["u7.arc-length-radians", "u7.sector-area-radians"],
    front: r`A student computes the arc length for a $60^\circ$ angle on a circle of radius $6$ as $s=60\cdot6=360$. What went wrong and what is the correct answer?`,
    back: r`$s=\theta r$ needs $\theta$ in radians. $60^\circ=\dfrac{\pi}{3}$, so $s=\dfrac{\pi}{3}\cdot6=2\pi$.`,
    source: "mistake",
    tags: ["radians", "arc"],
  },
  {
    id: "u7.card.mistake-b-is-period",
    type: "mistake",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features"],
    front: r`A student says $y=4\cos(3x)$ has period $3$. What is the error and what is the real period?`,
    back: r`$b=3$ is not the period. Period $=\dfrac{2\pi}{|b|}=\dfrac{2\pi}{3}$.`,
    source: "mistake",
    tags: ["period"],
  },
  {
    id: "u7.card.mistake-diameter-amplitude",
    type: "mistake",
    unitId: "u7",
    skillIds: ["u7.ferris-wheel", "u7.trig-applications"],
    front: "A Ferris wheel has diameter 60 m and axle height 40 m. Why is the model coefficient a = 60 wrong, and what is the lowest point?",
    back: r`Amplitude is the **radius**, $30$. Lowest height $=40-30=10$ m (not $0$, and not $40-60$).`,
    source: "mistake",
    tags: ["amplitude", "Ferris wheel"],
  },
  {
    id: "u7.card.mistake-quadrant-signs",
    type: "mistake",
    unitId: "u7",
    skillIds: ["u7.quadrant-signs", "u7.unit-circle-values"],
    front: r`A student writes $\sin\dfrac{7\pi}{6}=\dfrac12$. Why is this wrong?`,
    back: r`$\dfrac{7\pi}{6}$ is in Quadrant III, below the x-axis, so the y-coordinate (sine) is negative: $\sin\dfrac{7\pi}{6}=-\dfrac12$. The reference angle gives the size only.`,
    source: "mistake",
    tags: ["quadrant signs"],
  },
  {
    id: "u7.card.mistake-phase-shift",
    type: "mistake",
    unitId: "u7",
    skillIds: ["u7.sinusoid-features", "u7.sinusoid-graph"],
    front: r`A student says $y=\sin(2x-\pi)$ is shifted $\pi$ to the right. What is the correct shift?`,
    back: r`Shift $=\dfrac{c}{b}=\dfrac{\pi}{2}$ to the right. Factor to check: $\sin\!\big(2(x-\tfrac{\pi}{2})\big)$.`,
    source: "mistake",
    tags: ["phase shift"],
  },

  /* strategies */
  {
    id: "u7.card.strategy-evaluate-angle",
    type: "strategy",
    unitId: "u7",
    skillIds: ["u7.unit-circle-values", "u7.reference-angles", "u7.quadrant-signs"],
    front: r`Describe the 3-step method for finding an exact value like $\cos\dfrac{5\pi}{3}$ without a table.`,
    back: r`1. Find the quadrant. 2. Find the reference angle and its first-quadrant value. 3. Attach the sign from the quadrant.

Here: Quadrant IV, reference angle $\dfrac{\pi}{3}$, $\cos\dfrac{\pi}{3}=\dfrac12$, cosine (x) is positive in IV. So $\cos\dfrac{5\pi}{3}=\dfrac12$.`,
    source: "builtin",
    tags: ["strategy"],
  },
  {
    id: "u7.card.strategy-convert",
    type: "strategy",
    unitId: "u7",
    skillIds: ["u7.deg-rad"],
    front: "How do you convert degrees to radians and back, and what quick check tells you that you used the right factor?",
    back: r`Degrees to radians: multiply by $\dfrac{\pi}{180}$. Radians to degrees: multiply by $\dfrac{180}{\pi}$. Check: a radian answer contains $\pi$; a degree answer should not.`,
    source: "builtin",
    tags: ["strategy", "radians"],
  },
  {
    id: "u7.card.strategy-graph-five",
    type: "strategy",
    unitId: "u7",
    skillIds: ["u7.sinusoid-graph"],
    front: "List the steps for sketching one cycle of a sinusoid from its equation.",
    back: r`1. Amplitude, midline (so max and min). 2. Period $\dfrac{2\pi}{|b|}$ and spacing $\dfrac{T}{4}$. 3. Start x $=\dfrac{c}{b}$. 4. Plot five key points in sine or cosine order (flip for negative $a$). 5. Smooth curve.`,
    source: "builtin",
    tags: ["strategy", "graph"],
  },
  {
    id: "u7.card.strategy-write-model",
    type: "strategy",
    unitId: "u7",
    skillIds: ["u7.trig-applications", "u7.sinusoid-equation"],
    front: "What four things do you decide to write a cosine model from a word problem?",
    back: r`Amplitude $a=\dfrac{\max-\min}{2}$; midline $d=\dfrac{\max+\min}{2}$; period $T$ (from the story, or time per count); sign of $a$ from the starting point. Model: $y=\pm a\cos\!\left(\dfrac{2\pi}{T}t\right)+d$. Then evaluate in radian mode with matching units.`,
    source: "builtin",
    tags: ["strategy", "model"],
  },

  /* geometry relationships */
  {
    id: "u7.card.geometry-fraction",
    type: "geometry",
    unitId: "u7",
    skillIds: ["u7.arc-length-radians", "u7.sector-area-radians"],
    front: r`A central angle $\theta$ (in radians) takes up what fraction of a full circle, and how does that give both the arc length and the sector area?`,
    back: r`Fraction $=\dfrac{\theta}{2\pi}$. Arc length $=\dfrac{\theta}{2\pi}\cdot2\pi r=\theta r$. Sector area $=\dfrac{\theta}{2\pi}\cdot\pi r^2=\tfrac12\theta r^2$.`,
    source: "builtin",
    tags: ["arc", "sector"],
  },
  {
    id: "u7.card.geometry-sector-triangle",
    type: "geometry",
    unitId: "u7",
    skillIds: ["u7.sector-area-radians"],
    front: "Given the radius and the arc length of a sector, how can you find its area without finding the angle?",
    back: r`$A=\tfrac12 r s$, like the area of a triangle with base $s$ and height $r$. It comes from $A=\tfrac12\theta r^2$ and $s=\theta r$.`,
    source: "builtin",
    tags: ["sector"],
  },
  {
    id: "u7.card.formula-sohcahtoa",
    type: "strategy",
    unitId: "u7",
    skillIds: ["f.right-triangle-trig"],
    front: "In a right triangle, what are the ratios for sin, cos and tan of an acute angle, and how do you label the sides?",
    back: r`$\sin\theta=\dfrac{\text{opp}}{\text{hyp}}$, $\cos\theta=\dfrac{\text{adj}}{\text{hyp}}$, $\tan\theta=\dfrac{\text{opp}}{\text{adj}}$ (SOH-CAH-TOA). Opposite and adjacent are labeled from the angle you are using; the hypotenuse is across from the right angle.`,
    source: "builtin",
    tags: ["right-triangle"],
  },
  {
    id: "u7.card.strategy-right-triangle-side",
    type: "strategy",
    unitId: "u7",
    skillIds: ["f.right-triangle-trig"],
    front: r`A right triangle has a $35^\circ$ angle and a hypotenuse of $20$. How do you find the side opposite the angle?`,
    back: r`Opposite and hypotenuse go with sine: $\sin35^\circ=\dfrac{x}{20}$, so $x=20\sin35^\circ\approx11.47$. Use degree mode.`,
    source: "builtin",
    tags: ["right-triangle"],
  },
  {
    id: "u7.card.geometry-right-triangle-angle",
    type: "geometry",
    unitId: "u7",
    skillIds: ["f.right-triangle-trig"],
    front: r`A ramp rises $3$ ft over a horizontal run of $12$ ft. How do you find its angle with the ground?`,
    back: r`Rise is opposite and run is adjacent, so use tangent: $\theta=\tan^{-1}\!\left(\dfrac{3}{12}\right)\approx14.0^\circ$. Angles of elevation and depression are measured from the horizontal.`,
    source: "builtin",
    tags: ["right-triangle"],
  },
];

export const CARDS: Flashcard[] = [...unitCircleCards, ...unitCircleExtra, ...otherCards];
