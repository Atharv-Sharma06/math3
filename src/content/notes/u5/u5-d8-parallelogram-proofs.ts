import type { TopicNotes } from "@/lib/content/notes-types";
import type { Diagram, GeoElement } from "@/lib/questions/types";

const r = String.raw;

/* ------------------------------ pictures ------------------------------ */
/* Drawn directly in a 380 x 250 box (y points DOWN). ABCD goes around the figure. */
const A: [number, number] = [40, 205];
const B: [number, number] = [110, 45];
const C: [number, number] = [330, 45];
const D: [number, number] = [260, 205];
const E: [number, number] = [185, 125];

const lab = (at: [number, number], text: string, tone?: "accent"): GeoElement => ({ kind: "label", at, text, tone, size: "md" });

const diagonalBD: Diagram = {
  type: "geometry",
  width: 380,
  height: 250,
  elements: [
    { kind: "polygon", points: [A, B, C, D] },
    { kind: "segment", from: B, to: D, tone: "accent", dashed: true },
    lab([22, 218], "A"),
    lab([96, 30], "B"),
    lab([348, 30], "C"),
    lab([276, 220], "D"),
  ],
  caption: r`$ABCD$ is a parallelogram. The dashed diagonal $BD$ cuts it into $\triangle ABD$ and $\triangle CDB$, and both triangles contain $BD$.`,
};

const bothDiagonals: Diagram = {
  type: "geometry",
  width: 380,
  height: 250,
  elements: [
    { kind: "polygon", points: [A, B, C, D] },
    { kind: "segment", from: A, to: C, tone: "accent", dashed: true },
    { kind: "segment", from: B, to: D, tone: "accent", dashed: true },
    { kind: "point", at: E, tone: "accent" },
    lab([22, 218], "A"),
    lab([96, 30], "B"),
    lab([348, 30], "C"),
    lab([276, 220], "D"),
    lab([200, 108], "E", "accent"),
  ],
  caption: r`The diagonals $AC$ and $BD$ cross at $E$. Later you will see the reverse: if $AE=EC$ and $BE=ED$, then $ABCD$ must be a parallelogram.`,
};

const trapezoid: Diagram = {
  type: "geometry",
  width: 380,
  height: 250,
  elements: [
    { kind: "polygon", points: [[40, 205], [110, 45], [270, 45], [340, 205]] },
    { kind: "segment", from: [40, 205], to: [110, 45], tone: "accent", ticks: 1 },
    { kind: "segment", from: [270, 45], to: [340, 205], tone: "accent", ticks: 1 },
    lab([22, 218], "A"),
    lab([96, 30], "B"),
    lab([286, 30], "C"),
    lab([358, 220], "D"),
  ],
  caption: r`Here $\overline{BC}\parallel\overline{AD}$ and the legs $AB$ and $CD$ are congruent (one tick mark each). The parallel pair and the congruent pair are different pairs, so this is an isosceles trapezoid, not a parallelogram.`,
};

export const notes: TopicNotes = {
  id: "u5-d8-parallelogram-proofs",
  unitId: "u5",
  title: "Parallelogram Proofs",
  subtitle: "How to prove, step by step with reasons, what is true of a parallelogram and when a four-sided shape must be one.",
  bigIdea:
    "A **parallelogram** is a four-sided shape whose opposite sides are parallel. A **proof** is a list of statements where every statement has a reason, and it ends with the fact you wanted to show. In these notes you prove three facts about parallelograms (opposite sides equal, diagonals cut each other in half, opposite angles equal) and then run the idea backwards: which facts are enough to guarantee that a shape is a parallelogram.",
  before: ["f-geometry-basics", "f-solving-equations", "u5-d6-classifying-quadrilaterals", "u5-d7-properties-of-parallelograms"],
  videos: [
    {
      youtubeId: "MQJnPfNb2Og",
      title: "Proving Parallelograms With Two Column Proofs - Geometry",
      seconds: 1251,
      why: "Two-column proofs that a four-sided shape is a parallelogram. It goes with **The five ways to prove a parallelogram** and **Method: writing the proof and solving for x and y**.",
    },
    {
      youtubeId: "eq1frp_ZyP8",
      title: "CPCTC Geometry Proofs Made Easy, Triangle Congruence - SSS, SAS, ASA, & AAS, Two Colmn Proofs",
      seconds: 3120,
      why: "A long video on triangle congruence (SSS, SAS, ASA, AAS), CPCTC and two-column proofs. It goes with **The toolbox: proving triangles congruent**. It is long, so watch only the parts on SSS, SAS, ASA, AAS and CPCTC.",
    },
    {
      youtubeId: "m8BlpR7xhiM",
      title: "Two Column Proofs With Parallelograms, Isosceles Trapezoids, Rhombuses, and Kites - Geometry",
      seconds: 1218,
      why: "More two-column proofs with parallelograms and other four-sided shapes. Use it for extra practice after **Worked examples**; it also covers trapezoids, rhombuses and kites, which these notes mention only briefly.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What a proof is and why you care",
      blocks: [
        {
          type: "text",
          text: r`In earlier lessons you were *told* facts about parallelograms, such as "opposite sides are equal". Today you learn *why* those facts are always true. That is what a **proof** does. It shows that a fact is true for every parallelogram, not just the ones you drew.`,
        },
        {
          type: "term",
          term: "Proof",
          meaning: r`A list of statements, one after another, that starts from what you are allowed to assume and ends with the fact you want. Every statement must have a **reason** that says why it is true.`,
        },
        {
          type: "term",
          term: "Two-column proof",
          meaning: r`A proof written as a table. The left column is **Statements** (what is true). The right column is **Reasons** (why it is true). Each row is one step.`,
        },
        {
          type: "term",
          term: "Given and Prove",
          meaning: r`**Given** is the information you may assume at the start. **Prove** is the fact you must reach on the last line. Your teacher (Mr. Gloade) puts a star next to the Prove statement.`,
        },
        {
          type: "text",
          text: r`Every proof in this lesson uses one plan:

1. **Cut** the shape into triangles by drawing a diagonal.
2. **Show the two triangles are congruent** (exactly the same size and shape), using facts about parallel lines.
3. **Read off** the pieces you want, because congruent triangles have matching parts that are equal.

Then you run the idea backwards. Instead of starting with a parallelogram, you start with a four-sided shape and some facts, and decide whether those facts force it to be a parallelogram.`,
        },
      ],
    },
    {
      id: "words",
      title: "The words you need",
      blocks: [
        { type: "text", text: r`Geometry has its own vocabulary. Each word is defined here before it is used.` },
      ],
      subsections: [
        {
          id: "shapes",
          title: "Shapes and parts",
          blocks: [
            {
              type: "term",
              term: "Quadrilateral",
              meaning: r`A flat shape with four straight sides whose sides do not cross each other. "Quad" means four.`,
              example: r`A square, a rectangle and a kite are all quadrilaterals.`,
            },
            {
              type: "term",
              term: "Vertex (plural: vertices)",
              meaning: r`A corner of a shape. We name a shape by listing its vertices in order around the outside, so $ABCD$ means the corners $A$, $B$, $C$, $D$ in that order.`,
            },
            {
              type: "term",
              term: r`Parallel ($\parallel$)`,
              meaning: r`Two lines in the same flat surface that never meet, however far you extend them. They stay the same distance apart. $\overline{AB}\parallel\overline{CD}$ is read "segment $AB$ is parallel to segment $CD$". The bar over $AB$ means the segment from $A$ to $B$.`,
            },
            {
              type: "term",
              term: "Parallelogram",
              meaning: r`A quadrilateral with **both pairs of opposite sides parallel**. This is the *definition*. Opposite sides are the two sides that do not touch, such as $AB$ and $CD$.`,
              example: r`In $ABCD$: $\overline{AB}\parallel\overline{CD}$ and $\overline{BC}\parallel\overline{AD}$.`,
            },
            {
              type: "term",
              term: "Diagonal",
              meaning: r`A segment that joins two corners that are not next to each other. A quadrilateral has two diagonals. In $ABCD$ they are $AC$ and $BD$.`,
            },
            {
              type: "term",
              term: "Bisect",
              meaning: r`To cut into two equal halves. If two diagonals **bisect each other**, each one cuts the other in half at the point where they cross.`,
            },
          ],
        },
        {
          id: "equal-things",
          title: "Congruent, and the angle words",
          blocks: [
            {
              type: "term",
              term: r`Congruent ($\cong$)`,
              meaning: r`Exactly the same size and shape. For segments it means the same length. For angles it means the same size in degrees. $\overline{AB}\cong\overline{CD}$ is read "segment $AB$ is congruent to segment $CD$".`,
              example: r`Two segments that are both $7$ cm long are congruent.`,
            },
            {
              type: "term",
              term: "Angle and degree",
              meaning: r`An angle is the opening between two lines that meet at a point, the **vertex**. Angles are measured in **degrees** ($^\circ$). A straight line is $180^\circ$. $\angle ABD$ names the angle at $B$ between the segments to $A$ and to $D$. $m\angle ABD$ means "the measure of that angle", which is its size in degrees.`,
            },
            {
              type: "term",
              term: "Supplementary",
              meaning: r`Two angles whose measures add to $180^\circ$.`,
              example: r`$110^\circ+70^\circ=180^\circ$, so those two angles are supplementary.`,
            },
            {
              type: "term",
              term: "Transversal",
              meaning: r`A line that crosses two other lines. When the other two lines are parallel, the transversal makes pairs of angles with special relationships.`,
            },
            {
              type: "term",
              term: "Alternate interior angles",
              meaning: r`Two angles that are **between** the two lines and on **opposite sides** of the transversal. They form a letter Z (or S) shape. **When the two lines are parallel, alternate interior angles are congruent.**`,
            },
            {
              type: "term",
              term: "Same-side interior angles",
              meaning: r`Two angles that are between the two lines and on the **same side** of the transversal. They form a letter C or U shape. **When the lines are parallel, they are supplementary** (add to $180^\circ$).`,
            },
            {
              type: "term",
              term: "Vertical angles",
              meaning: r`The pair of angles directly across from each other where two lines cross. Vertical angles are always congruent.`,
            },
            {
              type: "term",
              term: "Theorem and property",
              meaning: r`A **theorem** is a fact that has already been proved, so you may use it as a reason. A **property** is a fact about a shape or a number that is always true.`,
            },
            {
              type: "term",
              term: "Substitution and subtraction property",
              meaning: r`**Substitution** means swapping a quantity for something equal to it. If $x=180$ and $y=180$, then $x=y$. **Subtraction property** means you may subtract the same amount from both sides of an equation and it stays true.`,
            },
            {
              type: "term",
              term: "Reflexive property",
              meaning: r`Anything is congruent to itself. A segment shared by two triangles is congruent to itself, and this property is the reason you write for it.`,
            },
          ],
        },
        {
          id: "triangle-words",
          title: "Triangle words",
          blocks: [
            {
              type: "term",
              term: "Right triangle, hypotenuse and leg",
              meaning: r`A **right triangle** has one angle of exactly $90^\circ$ (a square corner). The **hypotenuse** is the longest side, across from the right angle. The other two sides are the **legs**.`,
            },
            {
              type: "term",
              term: "Trapezoid and kite",
              meaning: r`A **trapezoid** is a four-sided shape with exactly one pair of parallel sides. An **isosceles trapezoid** also has equal legs (the two non-parallel sides). A **kite** has two pairs of equal sides, and the equal sides touch each other.`,
            },
            {
              type: "term",
              term: "Congruent triangles",
              meaning: r`Triangles that match exactly when one is placed on top of the other. Writing $\triangle ABD\cong\triangle CDB$ also tells you which corners match: $A$ with $C$, $B$ with $D$, and $D$ with $B$. **The order of the letters matters.**`,
            },
            {
              type: "term",
              term: "Corresponding parts",
              meaning: r`Parts that sit in the same position in two congruent triangles, such as the side from the first to the second letter in each name.`,
            },
            {
              type: "term",
              term: "CPCTC",
              meaning: r`Short for **C**orresponding **P**arts of **C**ongruent **T**riangles are **C**ongruent. Once you have proved two triangles congruent, CPCTC lets you say every matching side and angle is congruent. Use it **only after** the triangles are proved congruent.`,
            },
            {
              type: "term",
              term: "Converse",
              meaning: r`A statement turned around. "If it is a parallelogram, then the diagonals bisect each other" has the converse "if the diagonals bisect each other, then it is a parallelogram". A statement can be true while its converse is false, so each converse must be proved or checked on its own.`,
            },
          ],
        },
      ],
    },
    {
      id: "toolbox",
      title: "The toolbox: proving triangles congruent",
      blocks: [
        {
          type: "text",
          text: r`Every proof below needs two congruent triangles. You do not have to check all six parts (three sides, three angles). Three matching parts in the right pattern are enough. There are four patterns that work.`,
        },
        {
          type: "table",
          headers: ["Name", "The three matching parts", "Where they sit"],
          rows: [
            ["**SSS**", "Side, Side, Side", "All three pairs of sides match."],
            ["**SAS**", "Side, Angle, Side", "The angle is **between** the two sides."],
            ["**ASA**", "Angle, Side, Angle", "The side is **between** the two angles."],
            ["**AAS**", "Angle, Angle, Side", "The side is **not** between the angles. It is next to only one of them."],
          ],
          caption: r`Read the letters in order as you walk around the triangle. "Between" is what separates SAS from SSA and ASA from AAS.`,
        },
        {
          type: "equation",
          name: "Triangle congruence patterns and CPCTC",
          latex: r`\text{SSS, SAS, ASA, AAS}\ \Rightarrow\ \triangle ABC \cong \triangle DEF\ \Rightarrow\ \text{CPCTC}`,
          inWords: r`If the triangles match in one of the patterns SSS, SAS, ASA or AAS, then triangle ABC is congruent to triangle DEF, and then corresponding parts of the two triangles are congruent.`,
          symbols: [
            { symbol: r`\text{S}`, meaning: r`a pair of sides, one in each triangle, that are congruent (the same length).` },
            { symbol: r`\text{A}`, meaning: r`a pair of angles, one in each triangle, that are congruent (the same number of degrees).` },
            { symbol: r`\Rightarrow`, meaning: r`an arrow that means "so" or "leads to".` },
            { symbol: r`\triangle ABC`, meaning: r`the triangle with corners $A$, $B$ and $C$.` },
            { symbol: r`\cong`, meaning: r`"is congruent to": exactly the same size and shape.` },
            { symbol: r`\triangle DEF`, meaning: r`a second triangle with corners $D$, $E$, $F$. The corners match in order: $A$ with $D$, $B$ with $E$, $C$ with $F$.` },
            { symbol: r`\text{CPCTC}`, meaning: r`corresponding parts of congruent triangles are congruent. It is the reason for any statement about a matching side or angle.` },
          ],
          use: r`Use one of the four patterns as the reason that two triangles are congruent. Then use CPCTC for the extra pieces you need. **SSA** (two sides and an angle that is not between them) and **AAA** (three angles) do **not** prove congruence. The only exception to SSA is **HL**, for right triangles: the hypotenuse and a leg.`,
          example: r`Triangle 1 has angle $50^\circ$, then side $8$, then angle $60^\circ$, with the side between the angles. Triangle 2 has the same. Two angles with the side between them is ASA, so the triangles are congruent.`,
          formulaId: "u5.congruence-criteria",
        },
        {
          type: "text",
          text: r`In a parallelogram proof, the three matching parts come from three places.`,
        },
        {
          type: "table",
          headers: ["Reason you write", "What it gives you", "Where to look"],
          rows: [
            ["Definition of a parallelogram", "Both pairs of opposite sides are parallel", "Always the second line, after the Given"],
            ["Alternate interior angles", "A pair of congruent angles", "Parallel sides cut by a diagonal (the transversal)"],
            ["Vertical angles", "A pair of congruent angles", "Where the two diagonals cross"],
            ["Reflexive property", "A shared side is congruent to itself", "A diagonal that belongs to both triangles"],
            ["ASA, AAS, SAS or SSS", "The triangles are congruent", "Once you have three matching parts"],
            ["CPCTC", "The remaining matching parts are congruent", "Only after the triangles are proved congruent"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Do not use CPCTC to prove the triangles are congruent. It works the other way: first prove the triangles congruent with SSS, SAS, ASA or AAS, and only then use CPCTC for the sides and angles you want. Using the conclusion as a reason is called circular reasoning.`,
        },
      ],
    },
    {
      id: "three-properties",
      title: "Three facts about parallelograms, and their proofs",
      blocks: [
        {
          type: "text",
          text: r`Each proof below follows the same layout: the Given, the Prove, a picture, then the two-column table with a reason for every row. Mr. Gloade's conventions: the Given is line 1, the definition of a parallelogram is line 2, and when a fact has already been proved you may cite it as "property of parallelogram" or "previous proof".`,
        },
      ],
      subsections: [
        {
          id: "opposite-sides",
          title: "Proof 1: opposite sides are congruent",
          blocks: [
            {
              type: "text",
              text: r`**Given:** $ABCD$ is a parallelogram.

**Prove:** $\overline{AB}\cong\overline{CD}$ and $\overline{BC}\cong\overline{DA}$ (starred).

The picture comes first. Draw the diagonal $BD$. It splits the parallelogram into two triangles that share the side $BD$.`,
            },
            { type: "visual", visual: { kind: "diagram", diagram: diagonalBD, caption: r`Draw diagonal $BD$ to make $\triangle ABD$ and $\triangle CDB$.` } },
            {
              type: "text",
              text: r`Now ask what the parallel sides give you. The diagonal $BD$ crosses the parallel lines $AB$ and $CD$, so it is a transversal, and the angles at $B$ and $D$ on opposite sides of it are alternate interior angles. The same diagonal also crosses the parallel lines $BC$ and $AD$.`,
            },
            {
              type: "table",
              headers: ["Statement", "Reason"],
              rows: [
                [r`1. $ABCD$ is a parallelogram`, "Given"],
                [r`2. $\overline{AB}\parallel\overline{CD}$ and $\overline{BC}\parallel\overline{AD}$`, "Definition of a parallelogram"],
                [r`3. Draw diagonal $\overline{BD}$`, "Two points determine a segment"],
                [r`4. $\angle ABD\cong\angle CDB$`, r`Alternate interior angles ($AB\parallel CD$, transversal $BD$)`],
                [r`5. $\angle ADB\cong\angle CBD$`, r`Alternate interior angles ($AD\parallel BC$, transversal $BD$)`],
                [r`6. $\overline{BD}\cong\overline{DB}$`, "Reflexive property (the shared side)"],
                [r`7. $\triangle ABD\cong\triangle CDB$`, r`ASA (angle, the side between, angle: lines 4, 6, 5)`],
                [r`8. $\overline{AB}\cong\overline{CD}$ and $\overline{BC}\cong\overline{DA}$ (starred)`, "CPCTC"],
              ],
              caption: r`In line 7 the order $\triangle ABD\cong\triangle CDB$ matches $A\leftrightarrow C$, $B\leftrightarrow D$, $D\leftrightarrow B$. That is what makes $AB$ correspond to $CD$ in line 8.`,
            },
            {
              type: "callout",
              tone: "why",
              text: r`Why does this work? The two triangles look like one triangle turned upside down. Parallel lines force the angles at $B$ and $D$ to match, and the shared diagonal supplies the side between them. Two angles and the side between them fix the whole triangle (ASA), so every other part must match too.`,
            },
            {
              type: "equation",
              name: "Opposite sides and opposite angles of a parallelogram",
              latex: r`AB = CD,\quad BC = DA;\qquad \angle A \cong \angle C,\quad \angle B \cong \angle D`,
              inWords: r`In a parallelogram, side AB equals side CD, side BC equals side DA, angle A is congruent to angle C, and angle B is congruent to angle D.`,
              symbols: [
                { symbol: r`ABCD`, meaning: r`a parallelogram with its corners named in order around the figure.` },
                { symbol: r`AB,\ CD,\ BC,\ DA`, meaning: r`the lengths of the four sides. $AB$ and $CD$ are one pair of opposite sides; $BC$ and $DA$ are the other pair.` },
                { symbol: r`=`, meaning: r`the two lengths are equal. (For lengths, "equal" and "congruent" say the same thing.)` },
                { symbol: r`\angle A`, meaning: r`the angle at corner $A$. $\angle C$ is the angle at the opposite corner.` },
                { symbol: r`\cong`, meaning: r`congruent: the same size in degrees.` },
              ],
              use: r`Use it to set up an equation. Write the expressions for two **opposite** sides (or two opposite angles) equal to each other, solve, then plug back in to get the length or angle asked for. $ABCD$ must be a parallelogram.`,
              example: r`In parallelogram $ABCD$, $AB=3x+7$ and $CD=5x-9$. Set them equal: $3x+7=5x-9$. Subtract $3x$ from both sides: $7=2x-9$. Add $9$: $16=2x$, so $x=8$. Then $AB=3(8)+7=24+7=31$.`,
              formulaId: "u5.parallelogram-opposite",
            },
          ],
        },
        {
          id: "diagonals",
          title: "Proof 2: the diagonals bisect each other",
          blocks: [
            {
              type: "text",
              text: r`**Given:** $ABCD$ is a parallelogram whose diagonals $\overline{AC}$ and $\overline{BD}$ cross at $E$.

**Prove:** $\overline{AE}\cong\overline{CE}$ and $\overline{BE}\cong\overline{DE}$ (starred).

This time draw both diagonals. They cross at a point $E$, and the two triangles to compare are $\triangle ABE$ (left) and $\triangle CDE$ (right).`,
            },
            { type: "visual", visual: { kind: "diagram", diagram: bothDiagonals } },
            {
              type: "table",
              headers: ["Statement", "Reason"],
              rows: [
                [r`1. $ABCD$ is a parallelogram with diagonals meeting at $E$`, "Given"],
                [r`2. $\overline{AB}\parallel\overline{CD}$`, "Definition of a parallelogram"],
                [r`3. $\angle BAE\cong\angle DCE$`, r`Alternate interior angles ($AB\parallel CD$, transversal $AC$)`],
                [r`4. $\angle AEB\cong\angle CED$`, "Vertical angles (the diagonals cross at E)"],
                [r`5. $\overline{AB}\cong\overline{CD}$`, "Opposite sides of a parallelogram are congruent (Proof 1)"],
                [r`6. $\triangle ABE\cong\triangle CDE$`, r`AAS (lines 3, 4, 5)`],
                [r`7. $\overline{AE}\cong\overline{CE}$ and $\overline{BE}\cong\overline{DE}$ (starred)`, "CPCTC"],
              ],
              caption: r`Why AAS and not ASA? In $\triangle ABE$, the two angles are at $A$ and $E$, and the side between them is $AE$. The side we know, $AB$, is across from $\angle AEB$, so it is **not** between the angles.`,
            },
            {
              type: "equation",
              name: "Diagonals of a parallelogram bisect each other",
              latex: r`AE = EC,\qquad BE = ED`,
              inWords: r`The part of diagonal AC from A to E equals the part from E to C, and the part of diagonal BD from B to E equals the part from E to D.`,
              symbols: [
                { symbol: r`E`, meaning: r`the point where the two diagonals $AC$ and $BD$ cross.` },
                { symbol: r`AE,\ EC`, meaning: r`the two pieces of diagonal $AC$, one on each side of $E$.` },
                { symbol: r`BE,\ ED`, meaning: r`the two pieces of diagonal $BD$.` },
              ],
              use: r`Use it when the pieces of the diagonals have expressions. Set the two halves of the **same** diagonal equal to each other. Never set a piece of one diagonal equal to a piece of the other: the diagonals themselves are usually different lengths (they are equal only in a rectangle). $ABCD$ must be a parallelogram.`,
              example: r`If $AE=2x+1$ and $EC=x+6$, then $2x+1=x+6$. Subtract $x$: $x+1=6$. Subtract $1$: $x=5$. Then $AE=2(5)+1=11$ and $EC=5+6=11$.`,
              formulaId: "u5.parallelogram-diagonals",
            },
          ],
        },
        {
          id: "opposite-angles",
          title: "Proof 3: opposite angles are congruent",
          blocks: [
            {
              type: "text",
              text: r`**Given:** $ABCD$ is a parallelogram.

**Prove:** $\angle A\cong\angle C$ (starred).

This proof needs no triangles. It uses same-side interior angles. The side $AB$ crosses the parallel lines $AD$ and $BC$, so $\angle A$ and $\angle B$ are same-side interior angles and add to $180^\circ$. In the same way, $BC$ crosses the parallel lines $AB$ and $CD$, so $\angle B$ and $\angle C$ add to $180^\circ$.`,
            },
            {
              type: "table",
              headers: ["Statement", "Reason"],
              rows: [
                [r`1. $ABCD$ is a parallelogram`, "Given"],
                [r`2. $\overline{AD}\parallel\overline{BC}$ and $\overline{AB}\parallel\overline{CD}$`, "Definition of a parallelogram"],
                [r`3. $m\angle A+m\angle B=180^\circ$ and $m\angle B+m\angle C=180^\circ$`, "Same-side interior angles theorem (they are supplementary)"],
                [r`4. $m\angle A+m\angle B=m\angle B+m\angle C$`, "Substitution (both sums equal $180^\circ$)"],
                [r`5. $m\angle A=m\angle C$ (starred)`, r`Subtraction property (subtract $m\angle B$ from both sides)`],
              ],
              caption: r`The same steps with $\angle B$ and $\angle D$ show the other pair of opposite angles is congruent. You can also get $\angle A\cong\angle C$ from CPCTC in Proof 1.`,
            },
            {
              type: "equation",
              name: "Consecutive angles of a parallelogram are supplementary",
              latex: r`m\angle A + m\angle B = 180^\circ`,
              inWords: r`The measure of angle A plus the measure of angle B equals 180 degrees.`,
              symbols: [
                { symbol: r`m\angle A`, meaning: r`the measure of angle $A$ in degrees. The letter $m$ means "measure of".` },
                { symbol: r`m\angle B`, meaning: r`the measure of the next angle around the figure. Angles that share a side are **consecutive** (next to each other).` },
                { symbol: r`180^\circ`, meaning: r`$180$ degrees, the size of a straight line. The little circle means degrees.` },
              ],
              use: r`Use it for any two angles that are **next to each other** in a parallelogram. Do not use it for opposite angles: those are equal, not supplementary (unless both are $90^\circ$).`,
              example: r`If $m\angle A=4x+10$ and $m\angle B=2x+20$: $(4x+10)+(2x+20)=180$. Combine: $6x+30=180$. Subtract $30$: $6x=150$. Divide by $6$: $x=25$. So $m\angle A=4(25)+10=110^\circ$ and $m\angle B=2(25)+20=70^\circ$. Check: $110+70=180$.`,
              formulaId: "u5.parallelogram-consecutive",
            },
          ],
        },
      ],
    },
    {
      id: "five-tests",
      title: "The five ways to prove a parallelogram",
      blocks: [
        {
          type: "text",
          text: r`Now run it backwards. You are handed a four-sided shape (you are **not** told it is a parallelogram) and some facts. Which facts are enough to guarantee it is a parallelogram? These are the **converses** of the facts you just proved, and Mr. Gloade lists five. Any **one** complete test is enough.`,
        },
        { type: "visual", visual: { kind: "diagram", diagram: bothDiagonals } },
        {
          type: "table",
          headers: ["Test", "What you must show", "Note"],
          rows: [
            ["1", "Both pairs of opposite sides are **parallel**", "This is the definition."],
            ["2", "Both pairs of opposite sides are **congruent**", "Two pairs, not one."],
            ["3", "Both pairs of opposite angles are **congruent**", "Two pairs, not one."],
            ["4", "One pair of sides is both **parallel and congruent**", "It must be the **same** pair."],
            ["5", "The diagonals **bisect each other**", "Each diagonal cuts the other in half."],
          ],
        },
        {
          type: "equation",
          name: "Five ways to prove a parallelogram",
          latex: r`\begin{aligned}&\text{1. both pairs of opposite sides} \parallel\\&\text{2. both pairs of opposite sides} \cong\\&\text{3. both pairs of opposite angles} \cong\\&\text{4. one pair of sides both} \parallel \text{and} \cong\\&\text{5. diagonals bisect each other}\end{aligned}`,
          inWords: r`A four-sided shape is a parallelogram if both pairs of opposite sides are parallel, or both pairs of opposite sides are congruent, or both pairs of opposite angles are congruent, or one pair of sides is both parallel and congruent, or its diagonals bisect each other.`,
          symbols: [
            { symbol: r`\parallel`, meaning: r`parallel: the two lines never meet.` },
            { symbol: r`\cong`, meaning: r`congruent: the same length for sides, the same measure for angles.` },
            { symbol: r`\text{opposite sides}`, meaning: r`sides that do not touch each other, such as $AB$ and $CD$.` },
            { symbol: r`\text{opposite angles}`, meaning: r`angles at corners that are not next to each other, such as $\angle A$ and $\angle C$.` },
            { symbol: r`\text{diagonals bisect each other}`, meaning: r`$AE=EC$ and $BE=ED$, where $E$ is the crossing point of the two diagonals.` },
          ],
          use: r`Use it to decide "yes or no, is this a parallelogram?" or to find the $x$ and $y$ that force a shape to be one. Match the given facts to **one complete test** and name it. In test 4 it must be the **same** pair of sides that is both parallel and congruent. The shape is an ordinary four-sided figure whose sides do not cross.`,
          example: r`Quadrilateral $ABCD$ has $AB=CD=9$ and $BC=DA=5$. Both pairs of opposite sides are congruent, which is test 2. So $ABCD$ is a parallelogram.`,
          formulaId: "u5.parallelogram-tests",
        },
        {
          type: "callout",
          tone: "remember",
          text: r`Mr. Gloade's slides also list "all consecutive angles are supplementary". That is another correct test, and it comes from the definition: if $A+B=180^\circ$ and $B+C=180^\circ$ and $C+D=180^\circ$, the same-side interior angle fact run backwards makes both pairs of opposite sides parallel.`,
        },
        {
          type: "callout",
          tone: "why",
          text: r`Why do the tests work? Take test 2 as an example. Draw diagonal $BD$. Then $AB=CD$, $AD=CB$ and $BD=DB$ (reflexive), so the triangles match by SSS. By CPCTC, $\angle ABD\cong\angle CDB$. These are alternate interior angles that are congruent, which can happen only if $AB\parallel CD$ (the converse of the alternate interior angles fact). The other pair of sides is parallel the same way. That is test 1, the definition.`,
        },
      ],
      subsections: [
        {
          id: "not-enough",
          title: "Facts that are not enough",
          blocks: [
            {
              type: "text",
              text: r`Most mistakes come from using **half** of a test. These shapes satisfy a half-test but are not parallelograms.`,
            },
            { type: "visual", visual: { kind: "diagram", diagram: trapezoid } },
            {
              type: "term",
              term: "Counterexample",
              meaning: r`One example that fits all the given facts but breaks the claim. A single counterexample is enough to show that the given facts are **not sufficient**.`,
            },
            {
              type: "table",
              headers: ["Not enough", "Shape that fits but is not a parallelogram"],
              rows: [
                ["Only one pair of opposite sides congruent", "Isosceles trapezoid (the equal legs)"],
                ["One pair parallel and a **different** pair congruent", "Isosceles trapezoid (picture above)"],
                ["Only one pair of opposite angles congruent", "Kite (a shape with two pairs of equal sides that touch)"],
                ["Only one diagonal cut in half by the other", "Kite"],
                ["Only one pair of sides parallel", "Any trapezoid"],
              ],
              caption: r`A trapezoid has exactly one pair of parallel sides. A kite has two pairs of congruent sides that touch each other.`,
            },
          ],
        },
      ],
    },
    {
      id: "method",
      title: "Method: writing the proof and solving for x and y",
      blocks: [
        {
          type: "text",
          text: r`Follow these steps for any proof.`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            r`Write the **Given** as line 1 and the **Prove** statement below it with a star.`,
            r`Draw the figure and mark everything the Given tells you. Add a diagonal if you need triangles.`,
            r`Write the **definition of a parallelogram** as line 2 (both pairs of opposite sides parallel).`,
            r`List the matching parts you can see: angle pairs from parallel lines (alternate interior), from crossing lines (vertical), and shared sides (reflexive).`,
            r`Check that three of them fit **SSS, SAS, ASA or AAS**, and name the pattern as the reason.`,
            r`Only then write the **CPCTC** line for the part you want to prove.`,
            r`Read each line from the top and ask: is the reason Given, a definition, a theorem, or a line already written above?`,
          ],
        },
        {
          type: "text",
          text: r`For "find $x$ and $y$ so that the shape must be a parallelogram", the work is algebra. Choose one test, set the matching expressions equal, solve, then substitute to get the actual lengths and check that both pairs agree.`,
        },
        {
          type: "table",
          headers: ["The problem gives", "Test to use", "Equations to write"],
          rows: [
            [r`Expressions for all four sides`, "Test 2", r`$AB=CD$ and $BC=DA$`],
            [r`Expressions for the four diagonal pieces`, "Test 5", r`$AE=EC$ and $BE=ED$`],
            [r`Expressions for two opposite angles`, "Test 3 (needs both pairs)", r`$m\angle A=m\angle C$ and $m\angle B=m\angle D$`],
            [r`Expressions for consecutive angles`, "Supplementary angles", r`$m\angle A+m\angle B=180$`],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`When two variables share one equation, solve one variable first and then substitute. Each opposite-side pair usually has only one letter, so the two equations are separate and easy.`,
        },
      ],
    },
    {
      id: "examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Name the congruence pattern",
          problem: r`In $\triangle ABD$ and $\triangle CDB$: $\angle ABD\cong\angle CDB$, $\overline{BD}\cong\overline{DB}$ and $\angle ADB\cong\angle CBD$. Which pattern proves the triangles congruent?`,
          steps: [
            { text: r`List the parts in order around $\triangle ABD$: an angle, then a side, then an angle.`, math: r`\angle ABD,\ \overline{BD},\ \angle ADB` },
            { text: r`Find where the side sits. $BD$ goes from $B$ to $D$, which are the vertices of the two angles, so $BD$ lies **between** the angles.` },
            { text: r`Two angles with the side between them is ASA. (The reason for $\overline{BD}\cong\overline{DB}$ is the reflexive property.)` },
          ],
          answer: r`ASA.`,
        },
        {
          type: "example",
          title: "Is the information enough?",
          problem: r`In quadrilateral $ABCD$, $\overline{AB}\parallel\overline{CD}$ and $AD=BC$. Is $ABCD$ definitely a parallelogram?`,
          steps: [
            { text: r`Compare with test 4, which needs the **same** pair of sides to be parallel and congruent. The parallel pair is $AB$ and $CD$.` },
            { text: r`The congruent pair is $AD$ and $BC$. That is a different pair, so the facts do not match any test.` },
            { text: r`To be sure the answer is "no", find a counterexample. An isosceles trapezoid with $AB\parallel CD$ and equal legs $AD$ and $BC$ fits both facts but is not a parallelogram.` },
          ],
          answer: r`No. The information is not sufficient.`,
        },
        {
          type: "example",
          title: "Make it a parallelogram (sides)",
          problem: r`In quadrilateral $ABCD$, $AB=4x-3$, $CD=2x+9$, $BC=y+8$ and $AD=3y-4$. Find $x$ and $y$ so that $ABCD$ must be a parallelogram, and give the side lengths.`,
          steps: [
            { text: r`Use test 2: both pairs of opposite sides congruent. Set the first pair equal.`, math: r`4x-3=2x+9` },
            { text: r`Subtract $2x$ from both sides to collect the $x$ terms, then add $3$ to move the numbers to the right.`, math: r`2x-3=9\;\Rightarrow\;2x=12\;\Rightarrow\;x=6` },
            { text: r`Set the second pair equal.`, math: r`y+8=3y-4` },
            { text: r`Subtract $y$ from both sides, then add $4$, then divide by $2$.`, math: r`8=2y-4\;\Rightarrow\;12=2y\;\Rightarrow\;y=6` },
            { text: r`Substitute back to get the lengths and check that each pair matches.`, math: r`AB=4(6)-3=21,\ CD=2(6)+9=21,\ BC=6+8=14,\ AD=3(6)-4=14` },
          ],
          answer: r`$x=6$ and $y=6$. The sides are $21$ and $14$.`,
        },
        {
          type: "example",
          title: "Make it a parallelogram (diagonals)",
          problem: r`The diagonals of $ABCD$ meet at $E$, with $AE=3x-1$, $EC=y+6$, $BE=2y-x$ and $ED=y+3$. Find $x$ and $y$ so that $ABCD$ must be a parallelogram.`,
          steps: [
            { text: r`Use test 5. Set the two halves of diagonal $AC$ equal. Both letters appear, so solve for $y$ in terms of $x$.`, math: r`3x-1=y+6\;\Rightarrow\;y=3x-7` },
            { text: r`Set the two halves of diagonal $BD$ equal. Subtract $y$ from both sides, then add $x$.`, math: r`2y-x=y+3\;\Rightarrow\;y=x+3` },
            { text: r`Both lines give $y$, so set them equal and solve for $x$. Subtract $x$ from both sides and add $7$, then divide by $2$.`, math: r`3x-7=x+3\;\Rightarrow\;2x=10\;\Rightarrow\;x=5` },
            { text: r`Substitute $x=5$ into $y=x+3$.`, math: r`y=5+3=8` },
            { text: r`Check all four pieces.`, math: r`AE=3(5)-1=14,\ EC=8+6=14,\ BE=2(8)-5=11,\ ED=8+3=11` },
          ],
          answer: r`$x=5$ and $y=8$. The diagonal pieces are $14$ and $11$.`,
        },
        {
          type: "example",
          title: "Write the proof that diagonals bisect each other",
          problem: r`Given: $ABCD$ is a parallelogram with diagonals $\overline{AC}$ and $\overline{BD}$ meeting at $E$. Prove: $\overline{AE}\cong\overline{CE}$ and $\overline{BE}\cong\overline{DE}$.`,
          steps: [
            { text: r`Line 1: write the Given. Line 2: the definition gives the parallel sides we need.`, math: r`1.\ ABCD\text{ is a parallelogram (Given)};\quad 2.\ \overline{AB}\parallel\overline{CD}\text{ (Definition)}` },
            { text: r`Line 3: the parallel lines $AB$ and $CD$ are crossed by the transversal $AC$, so the alternate interior angles are congruent.`, math: r`3.\ \angle BAE\cong\angle DCE\text{ (Alternate interior angles)}` },
            { text: r`Line 4: the diagonals cross at $E$, so the angles across from each other are vertical angles.`, math: r`4.\ \angle AEB\cong\angle CED\text{ (Vertical angles)}` },
            { text: r`Line 5: we need a side. Opposite sides of a parallelogram are congruent, which was Proof 1.`, math: r`5.\ \overline{AB}\cong\overline{CD}\text{ (Property of parallelogram)}` },
            { text: r`Line 6: two angles and a side that is not between them is AAS.`, math: r`6.\ \triangle ABE\cong\triangle CDE\text{ (AAS)}` },
            { text: r`Line 7: now, and only now, CPCTC gives the matching sides.`, math: r`7.\ \overline{AE}\cong\overline{CE},\ \overline{BE}\cong\overline{DE}\text{ (CPCTC)}` },
          ],
          answer: r`The diagonals bisect each other. $\blacksquare$ (The square marks the end of a proof.)`,
        },
        {
          type: "try",
          prompt: r`In $\triangle PQR$ and $\triangle STU$: $PQ\cong ST$, $\angle Q\cong\angle T$ and $QR\cong TU$, where $\angle Q$ is between $PQ$ and $QR$. Which pattern proves the triangles congruent?`,
          hint: r`Is the angle between the two sides?`,
          answer: r`SAS: a side, the angle **between** them, then a side.`,
        },
        {
          type: "try",
          prompt: r`Quadrilateral $WXYZ$ has $\overline{WX}\parallel\overline{ZY}$ and $WX=ZY$. Is it a parallelogram? Which test?`,
          hint: r`Is it the same pair of sides that is both parallel and congruent?`,
          answer: r`Yes. The same pair, $WX$ and $ZY$, is both parallel and congruent. This is test 4.`,
        },
        {
          type: "try",
          prompt: r`The diagonals of $ABCD$ meet at $E$ with $AE=2x+1$, $EC=x+6$, $BE=3y-2$ and $ED=y+8$. Find $x$ and $y$ so that $ABCD$ is a parallelogram, then the four lengths.`,
          hint: r`Set the halves of each diagonal equal. The two equations have separate letters.`,
          answer: r`$2x+1=x+6$ gives $x=5$, so $AE=EC=11$. $3y-2=y+8$ gives $2y=10$, so $y=5$, and $BE=ED=13$.`,
        },
        {
          type: "try",
          prompt: r`Two angles of a parallelogram next to each other measure $(5x+5)^\circ$ and $(3x+15)^\circ$. Find $x$ and both angles.`,
          hint: r`Next-to-each-other angles add to $180^\circ$.`,
          answer: r`$(5x+5)+(3x+15)=180$ gives $8x+20=180$, so $8x=160$ and $x=20$. The angles are $5(20)+5=105^\circ$ and $3(20)+15=75^\circ$. Check: $105+75=180$.`,
        },
        {
          type: "try",
          prompt: r`A quadrilateral has one pair of opposite angles congruent. Is it definitely a parallelogram? Explain.`,
          hint: r`Test 3 needs how many pairs?`,
          answer: r`No. Test 3 needs **both** pairs of opposite angles congruent. A kite has one pair of congruent opposite angles and is not a parallelogram.`,
        },
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes and how to avoid them",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            [r`Using the conclusion (for example $AB=CD$) as a reason before the triangles are proved congruent`, "That is circular reasoning.", "Prove the triangles congruent first, then write CPCTC."],
            [r`Believing one pair of opposite sides congruent is enough`, "An isosceles trapezoid has a pair of congruent sides and is not a parallelogram.", r`For test 4, say "the same pair of sides is parallel and congruent".`],
            [r`Citing SSA as a congruence rule`, "Two sides and an angle that is not between them can make two different triangles.", r`Use only SSS, SAS, ASA, AAS (and HL for right triangles).`],
            [r`Forgetting the reflexive property for a shared side`, "A shared side is a pair of congruent sides and needs a reason.", r`Write "reflexive property" whenever two triangles share a side.`],
            [r`Mixing up alternate interior angles with corresponding angles`, "Alternate interior angles are between the lines and on opposite sides of the transversal.", "Trace a Z shape. The two angles inside the corners of the Z are alternate interior angles."],
            [r`Calling opposite angles congruent a full test when only one pair is given`, "Both pairs are needed.", "Count the pairs: tests 2 and 3 each need two."],
            [r`Setting a piece of one diagonal equal to a piece of the other`, "Only the two halves of the **same** diagonal are equal.", r`Pair $AE$ with $EC$, and $BE$ with $ED$.`],
            [r`Giving $x$ when the question asks for a length or angle`, "$x$ is only a step.", "Substitute back and answer what was asked."],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: r`Check the **order of letters** in a congruence statement. $\triangle ABD\cong\triangle CDB$ means $A$ matches $C$, $B$ matches $D$, $D$ matches $B$. If you write $\triangle ABD\cong\triangle CBD$, CPCTC will pair up the wrong sides.`,
        },
      ],
    },
    {
      id: "tests",
      title: "How this shows up on tests and the EOC",
      blocks: [
        {
          type: "list",
          items: [
            r`**Two-column proofs** with a Given and a starred Prove: opposite sides congruent (Mr. Gloade's worksheet uses $LMNO$ with $LM\parallel NO$) and diagonals bisecting each other (worksheet shape $MATH$ with diagonals crossing at $X$).`,
            r`**Fill-in-the-reason** questions: pick the correct reason for a line, such as alternate interior angles, vertical angles, reflexive property, ASA, AAS or CPCTC.`,
            r`**Yes or no, explain:** given sets of congruent sides, angles or diagonals (for example "is $SMTP$ a parallelogram?"), name the test or say why the facts are not enough.`,
            r`**Solve for $x$ and $y$** so the figure must be a parallelogram, sometimes with a supplementary-angle equation and then a substitution.`,
            r`**Using the properties:** opposite sides and angles equal, consecutive angles supplementary, diagonals cut each other in half.`,
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: r`On a multiple-choice proof question, read the statement and ask what it needs: a pair of angles from parallel lines, a pair from crossing lines, or a shared side. Match it to the reason that gives that kind of fact.`,
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or fact", "How to use it"],
    rows: [
      ["Plan of every proof", "Draw a diagonal, prove two triangles congruent, then use CPCTC", "Prove the triangles congruent first, then read off the matching parts."],
      ["Triangle congruence", "SSS, SAS, ASA, AAS (HL for right triangles); not SSA or AAA", "Check where the angle or side sits: between or not between."],
      ["Reasons from the figure", "Alternate interior angles, vertical angles, reflexive property", "Parallel lines, crossing lines and a shared side each give one matching pair."],
      ["Opposite sides and angles", r`$AB=CD$, $BC=DA$; $\angle A\cong\angle C$, $\angle B\cong\angle D$`, "Set opposite pieces equal, solve, then substitute."],
      ["Consecutive angles", r`$m\angle A+m\angle B=180^\circ$`, "Next-to-each-other angles add to $180^\circ$."],
      ["Diagonals", r`$AE=EC$, $BE=ED$`, "Set halves of the same diagonal equal."],
      ["Five tests", "Both pairs of opposite sides parallel, both pairs congruent, both pairs of angles congruent, one pair parallel and congruent, diagonals bisect each other", "Match the given facts to one complete test and name it."],
      ["Not enough", "One pair of congruent sides, one pair of congruent angles, or a parallel pair with a different congruent pair", "Find a counterexample such as an isosceles trapezoid or a kite."],
    ],
    caption: "Everything on this page in one table.",
  },
  practice: [
    "u5.parallelogram-proofs.conditions",
    "u5.parallelogram-proofs.algebra",
    "u5.parallelogram-proofs.special",
    "u5.triangle-congruence-proofs.theorem",
    "u5.triangle-congruence-proofs.proof-reasons",
    "u5.triangle-congruence-proofs.cpctc",
  ],
};
