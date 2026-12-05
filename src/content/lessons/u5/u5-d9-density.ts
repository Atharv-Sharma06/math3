import type { LessonContent } from "@/lib/content/types";
import { r, table } from "./diagrams";

export const content: LessonContent = {
  lessonId: "u5-d9-density",
  objectives: [
    "I can compute density as mass divided by volume, and population density as population divided by area.",
    "I can rearrange D = M/V to find mass or volume.",
    "I can find a volume from dimensions or from water displacement before finding density.",
    "I can compare densities, including predicting whether something floats or sinks in water, and I always report units.",
  ],
  intuition: r`Density is "how much stuff is packed into each unit of space." A brick and a sponge of the same size contain very different amounts of material, so the brick is denser. The same idea measures how crowded a city is: people packed into each square kilometer. In both cases you divide an amount by the size of the space it occupies.`,
  vocabulary: [
    { term: "Density", definition: r`The amount of something per unit of space. For matter it is mass per volume, $D = M/V$.` },
    { term: "Mass", definition: r`The amount of matter in an object, here measured in grams.` },
    { term: "Volume", definition: r`The space an object occupies, in cm$^3$ or mL. $1$ cm$^3$ $= 1$ mL.` },
    { term: "Displacement", definition: r`When an object sinks in water, the water level rises by the object's volume.` },
    { term: "Population density", definition: r`The number of people per unit of land area, such as people per square kilometer.` },
  ],
  formulaIds: ["u5.density", "u5.mass-volume", "u5.population-density", "u5.displacement-volume", "u5.box-volume"],
  sections: [
    {
      id: "s1-rate",
      title: "Density is a rate",
      body: r`Density compares two measurements by dividing: mass per volume.

$$D = \frac{M}{V}$$

If $48$ g of a metal fills $6$ cm$^3$, each cubic centimeter holds $\tfrac{48}{6} = 8$ g, so the density is $8$ g/cm$^3$. The unit tells you the recipe: grams **per** cubic centimeter.`,
      visual: { kind: "density-explorer", props: { mode: "mass" }, caption: r`Change the mass and volume and see the density change.` },
    },
    {
      id: "s2-rearrange",
      title: "Solving for mass or volume",
      body: r`The same relationship gives two other forms:

$$M = D\,V \qquad V = \frac{M}{D}$$

Mr. Gloade's second worksheet uses a **Known / Unknown / Equation / Plug and chug** layout. Write what you know with units, circle the unknown, choose the form, then substitute.`,
      callout: { tone: "tip", text: r`Think of a triangle with $M$ on top and $D$ and $V$ on the bottom. Cover the quantity you want: what remains tells you whether to multiply or divide.` },
    },
    {
      id: "s3-volume",
      title: "Getting the volume first",
      body: r`Often the volume is not given. For a box, multiply the three dimensions: $V = \ell\, w\, h$. For an irregular object, use **displacement**: sink it in a graduated cylinder and subtract the starting level from the final level.

$$V = V_{\text{final}} - V_{\text{initial}}$$

The volume is the **change**, never the final water level.`,
      visual: {
        kind: "diagram",
        diagram: table(
          ["Starting situation", "Volume of the object"],
          [
            ["Box 5 cm by 2 cm by 4 cm", "5 · 2 · 4 = 40 cm³"],
            ["Water 20 mL, then 35 mL with a rock", "35 - 20 = 15 mL = 15 cm³"],
            ["Water 40.0 mL, then 63.4 mL with a rock", "63.4 - 40.0 = 23.4 mL"],
          ],
        ),
      },
    },
    {
      id: "s4-population",
      title: "Population density",
      body: r`Population density divides people by area:

$$\text{population density} = \frac{\text{population}}{\text{area}}$$

The unit is people per square unit, such as people/km$^2$. Compare two places by comparing their densities, not their populations.`,
      visual: { kind: "density-explorer", props: { mode: "population" }, caption: r`A larger population can still be less dense if the area is much larger.` },
    },
    {
      id: "s5-compare",
      title: "Comparing densities and floating",
      body: r`To rank substances, convert each to a density first. Some are given directly, some as mass and volume, and some as dimensions and mass.

Water has density $1$ g/mL ($1.00$ g/cm$^3$). An object floats if its density is less than $1$, and sinks if it is greater. Heavier does not mean sinks: a big wooden log floats while a small steel nail sinks.`,
      callout: { tone: "warning", text: r`Always include units. Mixing g/cm$^3$ and g/mL is fine ($1$ mL $= 1$ cm$^3$), but converting a mass from kilograms to grams must be done before dividing.` },
    },
  ],
  examples: [
    {
      id: "e1-direct",
      title: "Density from mass and volume",
      difficulty: 1,
      problem: r`A piece of metal has mass $48$ g and volume $6$ cm$^3$. Find its density.`,
      steps: [
        { text: r`Known: $M = 48$ g, $V = 6$ cm$^3$. Unknown: $D$.` },
        { text: r`Write the equation and plug in.`, math: r`D = \dfrac{M}{V} = \dfrac{48}{6}` },
        { text: r`Divide and attach the unit.`, math: r`D = 8\ \text{g/cm}^3` },
      ],
      answer: r`$8$ g/cm$^3$.`,
    },
    {
      id: "e2-box",
      title: "Volume from dimensions, then density",
      difficulty: 2,
      problem: r`A rectangular block is $5$ cm by $2$ cm by $4$ cm and has a mass of $60$ g. Find its density.`,
      steps: [
        { text: r`Volume first: multiply the dimensions.`, math: r`V = 5\cdot 2\cdot 4 = 40\ \text{cm}^3` },
        { text: r`Then divide mass by volume.`, math: r`D = \dfrac{60}{40} = 1.5\ \text{g/cm}^3` },
        { text: r`Compare with water ($1$ g/cm$^3$): the block is denser, so it sinks.` },
      ],
      answer: r`$1.5$ g/cm$^3$ (it sinks).`,
    },
    {
      id: "e3-displacement",
      title: "Water displacement",
      difficulty: 2,
      problem: r`A rock with mass $70.2$ g is lowered into a graduated cylinder. The water rises from $40.0$ mL to $63.4$ mL. Find the density of the rock.`,
      steps: [
        { text: r`The rock's volume is the **change** in the water level.`, math: r`V = 63.4 - 40.0 = 23.4\ \text{mL} = 23.4\ \text{cm}^3` },
        { text: r`Divide the mass by the volume.`, math: r`D = \dfrac{70.2}{23.4} = 3.0\ \text{g/cm}^3` },
      ],
      answer: r`$3.0$ g/cm$^3$.`,
    },
    {
      id: "e4-volume-from-density",
      title: "Solving for volume",
      difficulty: 3,
      problem: r`Aluminum has density $2.7$ g/cm$^3$. What is the volume of an aluminum bar with mass $513$ g?`,
      steps: [
        { text: r`Known: $D = 2.7$ g/cm$^3$ and $M = 513$ g. Unknown: $V$.` },
        { text: r`Rearrange $D = \tfrac{M}{V}$ for the volume.`, math: r`V = \dfrac{M}{D}` },
        { text: r`Plug in and divide.`, math: r`V = \dfrac{513}{2.7} = 190\ \text{cm}^3` },
        { text: r`Check: $2.7\cdot 190 = 513$.` },
      ],
      answer: r`$190$ cm$^3$.`,
    },
    {
      id: "e5-population",
      title: "Population density",
      difficulty: 3,
      problem: r`A city has $1{,}250{,}000$ people living in $520$ km$^2$. A second city has $800{,}000$ people in $190$ km$^2$. Which is denser, and what are the densities to the nearest whole person per square kilometer?`,
      steps: [
        { text: r`First city.`, math: r`\dfrac{1{,}250{,}000}{520} \approx 2404\ \text{people/km}^2` },
        { text: r`Second city.`, math: r`\dfrac{800{,}000}{190} \approx 4211\ \text{people/km}^2` },
        { text: r`Compare densities, not populations: the second city has fewer people but is much more crowded.` },
      ],
      answer: r`The second city is denser: about $4211$ people/km$^2$ compared with $2404$ people/km$^2$.`,
    },
    {
      id: "e6-tank",
      title: "Units, a tank and floating",
      difficulty: 4,
      problem: r`A tank measures $100$ cm by $50$ cm by $30$ cm and is filled with oil having a mass of $135$ kg. Find the density of the oil in g/cm$^3$, and decide whether the oil floats on water.`,
      steps: [
        { text: r`Volume of the tank.`, math: r`V = 100\cdot 50\cdot 30 = 150{,}000\ \text{cm}^3` },
        { text: r`Convert the mass to grams to match the volume units.`, math: r`135\ \text{kg} = 135{,}000\ \text{g}` },
        { text: r`Divide.`, math: r`D = \dfrac{135{,}000}{150{,}000} = 0.9\ \text{g/cm}^3` },
        { text: r`Water is $1$ g/cm$^3$. The oil's density is less than that, so the oil floats.` },
      ],
      answer: r`$0.9$ g/cm$^3$, so the oil floats on water.`,
    },
  ],
  checkpoints: [
    {
      id: "c1-direct",
      afterSection: "s1-rate",
      question: {
        prompt: r`A sample has mass $36$ g and volume $9$ cm$^3$. What is its density in g/cm$^3$?`,
        answer: { kind: "numeric", value: 4, display: r`4` },
        answerDisplay: r`4\ \text{g/cm}^3`,
        hints: [r`Density is mass divided by volume.`, r`$36 \div 9$.`],
        solution: [{ text: r`Divide mass by volume.`, math: r`\tfrac{36}{9} = 4` }],
        distractors: [{ value: "0.25", misconception: "formula-confusion", feedback: r`You divided volume by mass. Density is mass divided by volume.` }],
      },
    },
    {
      id: "c2-displacement",
      afterSection: "s3-volume",
      question: {
        prompt: r`Water in a cylinder rises from $30$ mL to $48$ mL when a stone of mass $54$ g is dropped in. What is the stone's density in g/cm$^3$?`,
        answer: { kind: "numeric", value: 3, display: r`3` },
        answerDisplay: r`3\ \text{g/cm}^3`,
        hints: [r`The volume is how much the level rose.`, r`$V = 48 - 30 = 18$ mL.`],
        solution: [
          { text: r`Volume by displacement.`, math: r`V = 48 - 30 = 18\ \text{cm}^3` },
          { text: r`Density.`, math: r`D = \tfrac{54}{18} = 3` },
        ],
        distractors: [{ value: "1.125", misconception: "formula-confusion", feedback: r`You used the final water level (48 mL) as the volume. Use the change in level.` }],
      },
    },
    { id: "c3-direct-gen", afterSection: "s2-rearrange", question: { templateId: "u5.density.direct", difficulty: 2 } },
    { id: "c4-population", afterSection: "s4-population", question: { templateId: "u5.density.population", difficulty: 2 } },
    { id: "c5-compare", afterSection: "s5-compare", question: { templateId: "u5.density.compare", difficulty: 3 } },
  ],
  misconceptions: [
    {
      mistake: r`Dividing volume by mass (inverting the formula).`,
      why: r`Density is mass per volume, so mass is on top.`,
      fix: r`Read the units: g/cm$^3$ means grams on top and cubic centimeters on the bottom.`,
      id: "formula-confusion",
    },
    {
      mistake: r`Using the final water level as the object's volume in displacement.`,
      why: r`The water was already there. Only the increase belongs to the object.`,
      fix: r`Subtract: final level minus initial level.`,
    },
    {
      mistake: r`Thinking a heavier object always sinks.`,
      why: r`Sinking depends on density compared with water, not on mass alone.`,
      fix: r`Compute density, then compare it with $1$ g/mL.`,
    },
    {
      mistake: r`Skipping the volume step when only dimensions are given.`,
      why: r`The formula needs a volume, not three edge lengths.`,
      fix: r`Write $V = \ell w h$ on the line before the density equation.`,
    },
    {
      mistake: r`Leaving off units or using the wrong area unit for population density.`,
      why: r`A number without its unit is incomplete, and people per square km differs from people per square mile.`,
      fix: r`Copy the unit from the problem and report the answer as "people per square (unit)".`,
    },
    {
      mistake: r`Not converting kilograms to grams (or liters to mL) before dividing.`,
      why: r`The density units g/cm$^3$ require grams and cubic centimeters.`,
      fix: r`Convert first: $1$ kg $= 1000$ g and $1$ mL $= 1$ cm$^3$.`,
      id: "arithmetic",
    },
  ],
  practice: {
    templateIds: ["u5.density.direct", "u5.density.population", "u5.density.compare", "u4.circle-measures.word"],
  },
  mastery: {
    templateIds: ["u5.density.direct", "u5.density.population", "u5.density.compare"],
    count: 5,
    difficulties: [2, 3],
  },
  teacherNotes: r`This is the only lesson outside pure geometry: it connects Unit 4 volumes to a rate (mass per volume, people per area). The first worksheet explicitly asks you to "include the units" and "show all of your work." The second uses a **Known / Unknown / Equation / plug and chug** layout. Water's density, $1$ g/mL ($1.00$ g/cm$^3$), is the reference for float-or-sink decisions.

Practice is leveled (Levels 1 to 10): direct $M/V$ (masses $3$ to $48$ g, volumes $2$ to $10$ cm$^3$), volume from dimensions ($5 \times 2 \times 5$ cm with $48$ g), displacement ($20$ mL to $35$ mL with a $45$ g rock), ranking five substances given in different forms, float or sink, $M = DV$ and $V = M/D$ (for example $512$ g from $8$ g/cm$^3$ and $64$ cm$^3$; $325$ g of a metal at $9.0$ g/cm$^3$), and conceptual reasoning. The notes also give a population density example of about $29$ people per square km from $270{,}000{,}000$ people on $9{,}166{,}605$ km$^2$ (the exact quotient is about $29.45$). The practice files are borrowed science-style worksheets.`,
};
