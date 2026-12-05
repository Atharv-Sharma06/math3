import type { TopicNotes } from "@/lib/content/notes-types";

export const notes: TopicNotes = {
  id: "u5-d9-density",
  unitId: "u5",
  title: "Density of Volume and Area",
  subtitle: "How much is packed into each unit of space, for materials and for crowds of people.",
  bigIdea:
    "**Density** tells you how tightly something is packed. You find it by dividing an amount (grams of material, or number of people) by the size of the space it fills (cubic centimeters of volume, or square kilometers of area). This one idea lets you compare materials, predict what floats in water, and compare how crowded two cities are, even when the two things you compare have very different sizes.",
  before: ["f-fractions", "f-solving-equations", "f-geometry-basics", "u4-d3-prisms-cylinders"],
  videos: [
    {
      youtubeId: "LiXut4P0drg",
      title: "What Is Density?",
      seconds: 703,
      why: "An introduction to density, the idea of mass packed into a volume. Watch it with **What density is and why you care** and **The density equation**.",
    },
    {
      youtubeId: "VZKqHF64028",
      title: "GED Math Word Problem - How to Calculate the Density of a Rock Using a Graduated Cylinder",
      seconds: 249,
      why: "A word problem that finds the density of a rock with a graduated cylinder. Goes with **Getting the volume first** and **Worked example: water displacement**.",
    },
    {
      youtubeId: "rNIKbT0-ywU",
      title: "How To Find The Volume of a Rectangular Prism - Geometry",
      seconds: 96,
      why: "A short look at the volume of a rectangular prism (a box). Goes with **Volume of a box** in the section on getting the volume first.",
    },
  ],
  sections: [
    {
      id: "what-and-why",
      title: "What density is and why you care",
      blocks: [
        {
          type: "text",
          text: "Pick up a brick and a kitchen sponge of the same size. The brick feels much heavier. Both take up the same space, but the brick has far more material packed into that space. That difference is what **density** measures.",
        },
        {
          type: "term",
          term: "Density",
          meaning: "How much of something is packed into each unit of space. For a material, it is the **mass** in each unit of **volume**. For a place, it is the number of people in each unit of **area**.",
          example: "A brick has a high density. A sponge of the same size has a low density.",
        },
        {
          type: "term",
          term: "Mass",
          meaning: "The amount of matter (stuff) in an object. In this lesson you measure it in **grams** (g). A paper clip has a mass of about 1 g.",
        },
        {
          type: "term",
          term: "Volume",
          meaning: "The amount of space a solid, liquid or gas takes up. You measure it in **cubic centimeters** (cm$^3$) or **milliliters** (mL).",
          example: "A sugar cube is about 1 cm by 1 cm by 1 cm, so its volume is about 1 cm$^3$.",
        },
        {
          type: "term",
          term: "Area",
          meaning: "The amount of flat surface a shape covers, such as the land inside a border. You measure it in **square units**, for example square kilometers (km$^2$).",
          example: "A square field 2 km long and 2 km wide has an area of $2\\times2=4$ km$^2$.",
        },
        {
          type: "text",
          text: "Why it matters:\n\n- **Floating and sinking.** Whether an object floats in water depends on its density, not on how heavy it is.\n- **Identifying materials.** Gold, aluminum and wood have different densities, so density helps you tell them apart.\n- **Comparing crowds.** A city with more people is not always more crowded. Population density takes the size of the land into account.\n- **The tests.** Mr. Gloade's worksheets give you mass and volume in several forms and ask you to rank, compare or solve for a missing piece.",
        },
      ],
    },
    {
      id: "words-and-units",
      title: "The words, the letters and the units",
      blocks: [
        {
          type: "text",
          text: "A density always has a **unit** with the word **per** inside it. The word per means \"for each\" or \"divided by\". Read the unit and it tells you the recipe.",
        },
        {
          type: "term",
          term: "Per",
          meaning: "\"For each one of.\" In math it means divide. \"Grams per cubic centimeter\" means grams divided by cubic centimeters.",
          example: "60 miles per hour means 60 miles for each 1 hour.",
        },
        {
          type: "term",
          term: "Rate",
          meaning: "A comparison of two different kinds of quantities made by dividing one by the other. Density is a rate: mass per volume, or people per area.",
        },
        {
          type: "term",
          term: "Graduated cylinder",
          meaning: "A tall, narrow glass tube with a scale of marks on the side. It measures the volume of a liquid in milliliters.",
        },
        {
          type: "table",
          headers: ["Quantity", "Letter used", "Unit", "How to say the unit"],
          rows: [
            ["Mass", "$M$", "g", "grams"],
            ["Volume", "$V$", "cm$^3$ or mL", "cubic centimeters or milliliters"],
            ["Density of a material", "$D$", "g/cm$^3$ or g/mL", "grams per cubic centimeter, or grams per milliliter"],
            ["Area", "(none)", "km$^2$", "square kilometers"],
            ["Population density", "(none)", "people/km$^2$", "people per square kilometer"],
          ],
          caption: "Mr. Gloade uses $D$ for density, $M$ for mass and $V$ for volume.",
        },
        {
          type: "callout",
          tone: "remember",
          text: "**1 cm$^3$ = 1 mL.** They are two names for the same amount of space. So g/cm$^3$ and g/mL are the same unit. Also, 1 kg = 1000 g, and the density of water is **1 g/mL** (also written 1.00 g/cm$^3$).",
        },
      ],
    },
    {
      id: "picture",
      title: "Picture first: packing into space",
      blocks: [
        {
          type: "text",
          text: "Imagine every cubic centimeter of a material as one small box. Density is how many grams fit in each small box. A material with 8 g in every small box is denser than one with 2 g in every small box, no matter how big the whole object is.",
        },
        {
          type: "visual",
          visual: {
            kind: "density-explorer",
            props: { mode: "mass" },
            caption: "Change the mass and the volume and watch the density change. Notice that doubling both the mass and the volume leaves the density the same.",
          },
        },
        {
          type: "list",
          items: [
            "**More mass in the same volume** gives a **higher** density.",
            "**The same mass in more volume** gives a **lower** density, because the material is spread out.",
            "**A bigger piece of the same material** has more mass and more volume, but the **same** density.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "Density is a division because you want a **fair comparison**. A big block of lead has more mass than a small block of aluminum, but that does not tell you which material is packed more tightly. Dividing the mass by the volume asks how much mass sits in **one** unit of space, so both materials are measured against the same size.",
        },
      ],
    },
    {
      id: "the-equation",
      title: "The density equation",
      blocks: [
        {
          type: "text",
          text: "Mass and volume are linked to density by one relationship. You can write it in three ways, and each way is used to find a different missing piece.",
        },
      ],
      subsections: [
        {
          id: "density-eq",
          title: "Finding density",
          blocks: [
            {
              type: "equation",
              name: "Density",
              latex: "D = \\frac{M}{V}",
              inWords: "Density equals mass divided by volume.",
              symbols: [
                { symbol: "D", meaning: "The density, in g/cm$^3$ or g/mL." },
                { symbol: "M", meaning: "The mass, in grams." },
                { symbol: "V", meaning: "The volume, in cm$^3$ or mL." },
                { symbol: "\\frac{M}{V}", meaning: "A fraction bar means divide: the top number (mass) divided by the bottom number (volume)." },
              ],
              use: "Use it when you know the mass and the volume and want the density. The mass and volume must be in matching units (grams with cm$^3$ or mL).",
              example: "A metal has mass 48 g and volume 6 cm$^3$. Then $D=\\tfrac{48}{6}=8$ g/cm$^3$.",
              formulaId: "u5.density",
            },
            {
              type: "text",
              text: "The order matters. **Mass goes on top**, volume goes on the bottom. The unit g/cm$^3$ shows this: grams (mass) come first, cubic centimeters (volume) come after the slash.",
            },
          ],
        },
        {
          id: "rearranged",
          title: "Finding mass or volume",
          blocks: [
            {
              type: "text",
              text: "Sometimes the density is known and a different piece is missing. You get the other two forms by **rearranging** the equation, which means doing the same operation to both sides so that the equal sign stays true.\n\n- **To find mass:** start with $D=\\tfrac{M}{V}$. Multiply both sides by $V$. On the right, $\\tfrac{M}{V}\\times V=M$, because multiplying and dividing by $V$ cancel. This gives $DV=M$.\n- **To find volume:** start with $M=DV$. Divide both sides by $D$. On the right, $\\tfrac{DV}{D}=V$. This gives $V=\\tfrac{M}{D}$.",
            },
            {
              type: "equation",
              name: "Mass and volume from density",
              latex: "M = D\\,V,\\qquad V = \\frac{M}{D}",
              inWords: "Mass equals density times volume. Volume equals mass divided by density.",
              symbols: [
                { symbol: "M", meaning: "The mass, in grams." },
                { symbol: "D", meaning: "The density, in g/cm$^3$ or g/mL." },
                { symbol: "V", meaning: "The volume, in cm$^3$ or mL." },
                { symbol: "D\\,V", meaning: "Two letters written side by side mean multiply: $D$ times $V$. The small space only keeps the letters apart." },
                { symbol: "\\frac{M}{D}", meaning: "Mass divided by density." },
              ],
              use: "Use $M=DV$ when you know the density and volume and want the mass. Use $V=\\tfrac{M}{D}$ when you know the density and mass and want the volume. Keep the units matching.",
              example: "Density 8 g/cm$^3$ and volume 64 cm$^3$. Then $M=8\\times64=512$ g.",
              formulaId: "u5.mass-volume",
            },
            {
              type: "callout",
              tone: "tip",
              text: "Memory triangle: draw a triangle with $M$ on top and $D$ and $V$ side by side on the bottom. Cover the letter you want. If the two left uncovered are side by side, **multiply** them. If one sits over the other, **divide** top by bottom. Cover $M$: you see $D\\,V$, so multiply. Cover $V$: you see $M$ over $D$, so divide.",
            },
            {
              type: "table",
              headers: ["I want", "I know", "Use", "Operation"],
              rows: [
                ["Density $D$", "$M$ and $V$", "$D=\\tfrac{M}{V}$", "Divide mass by volume"],
                ["Mass $M$", "$D$ and $V$", "$M=DV$", "Multiply density by volume"],
                ["Volume $V$", "$M$ and $D$", "$V=\\tfrac{M}{D}$", "Divide mass by density"],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "getting-volume",
      title: "Getting the volume first",
      blocks: [
        {
          type: "text",
          text: "Often a problem does not give the volume. You have to find it first, and then divide. There are two ways Mr. Gloade's worksheets do it: from the dimensions of a box, or by water displacement.",
        },
      ],
      subsections: [
        {
          id: "box-volume",
          title: "Volume of a box",
          blocks: [
            {
              type: "term",
              term: "Rectangular solid",
              meaning: "A box shape with six flat faces. It is described by three measurements: length, width and height.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: { type: "solid", solid: "rect-prism", labels: { l: "5 cm", w: "2 cm", h: "4 cm" }, caption: "A box 5 cm long, 2 cm wide and 4 cm high." },
                caption: "The box holds 5 by 2 cubes on the bottom layer and has 4 layers, which is 40 cubes of 1 cm$^3$ each.",
              },
            },
            {
              type: "text",
              text: "Count it by layers. The bottom layer has $5\\times2=10$ small cubes. There are 4 layers, so there are $10\\times4=40$ cubes. Each cube is 1 cm$^3$, so the volume is 40 cm$^3$. Multiplying the three measurements is a shortcut for that count.",
            },
            {
              type: "equation",
              name: "Volume of a rectangular solid",
              latex: "V = \\ell\\, w\\, h",
              inWords: "Volume equals length times width times height.",
              symbols: [
                { symbol: "V", meaning: "The volume, in cubic units such as cm$^3$." },
                { symbol: "\\ell", meaning: "The length (a script letter l, so it is not confused with the number 1)." },
                { symbol: "w", meaning: "The width." },
                { symbol: "h", meaning: "The height." },
                { symbol: "\\ell\\, w\\, h", meaning: "Letters side by side mean multiply all three." },
              ],
              use: "Use it when an object is a box and you are given its three dimensions. All three must be in the same unit. The answer's unit is that unit cubed.",
              example: "$\\ell=5$ cm, $w=2$ cm, $h=4$ cm. Then $V=5\\times2\\times4=40$ cm$^3$.",
              formulaId: "u5.box-volume",
            },
          ],
        },
        {
          id: "displacement",
          title: "Volume by water displacement",
          blocks: [
            {
              type: "text",
              text: "A rock has no neat measurements, so you cannot multiply three lengths. Instead, you use the fact that two things cannot be in the same place. When a rock sinks into water, it pushes water out of the way, and the water level goes up.",
            },
            {
              type: "term",
              term: "Displacement",
              meaning: "When an object is placed under water, it pushes the water aside and the water level rises. The **rise** in the level equals the object's volume.",
              example: "Water at 20 mL rises to 35 mL when a rock goes in. The rock's volume is 15 mL.",
            },
            {
              type: "visual",
              visual: {
                kind: "diagram",
                diagram: {
                  type: "table",
                  headers: ["Step", "What you read", "Example"],
                  rows: [
                    ["1. Fill the cylinder part way", "Initial level", "$V_{\\text{initial}}=20$ mL"],
                    ["2. Lower the rock in so it is fully under water", "Final level", "$V_{\\text{final}}=35$ mL"],
                    ["3. Subtract", "Rock's volume", "$35-20=15$ mL $=15$ cm$^3$"],
                  ],
                },
                caption: "You read the cylinder twice and subtract. The water that was there already is not part of the rock.",
              },
            },
            {
              type: "equation",
              name: "Volume by displacement",
              latex: "V = V_{\\text{final}} - V_{\\text{initial}}",
              inWords: "The object's volume equals the final water level minus the starting water level.",
              symbols: [
                { symbol: "V", meaning: "The volume of the object, in mL (which equals cm$^3$)." },
                { symbol: "V_{\\text{final}}", meaning: "The water level after the object is under the water. The small word \"final\" is a subscript, a label written low and small to tell two volumes apart." },
                { symbol: "V_{\\text{initial}}", meaning: "The water level before the object goes in. \"Initial\" means at the start." },
                { symbol: "-", meaning: "Subtraction: find how much the level went up." },
              ],
              use: "Use it for an irregular object. The object must be completely under water (held down if it would float) and must not soak up water. Then 1 mL = 1 cm$^3$.",
              example: "$V_{\\text{final}}=63.4$ mL and $V_{\\text{initial}}=40.0$ mL. Then $V=63.4-40.0=23.4$ mL.",
              formulaId: "u5.displacement-volume",
            },
            {
              type: "callout",
              tone: "warning",
              text: "**Mistake: using the final water level as the volume.** The cylinder reads 35 mL, but part of that is water that was there before. The rock's volume is only the **change**. Always subtract the starting level from the final level.",
            },
          ],
        },
      ],
    },
    {
      id: "population-density",
      title: "Population density: density of area",
      blocks: [
        {
          type: "text",
          text: "The same idea works for people. Instead of mass in a volume, you have **people on an area of land**. A large population on a huge area may be less crowded than a small population on a tiny area.",
        },
        {
          type: "term",
          term: "Population",
          meaning: "The number of people living in a place.",
          example: "A town with 12,000 residents has a population of 12,000.",
        },
        {
          type: "term",
          term: "Population density",
          meaning: "The number of people for each unit of land area, such as people per square kilometer.",
        },
        {
          type: "equation",
          name: "Population density",
          latex: "\\text{population density} = \\frac{\\text{population}}{\\text{area}}",
          inWords: "Population density equals the number of people divided by the land area.",
          symbols: [
            { symbol: "\\text{population density}", meaning: "People per square unit, such as people/km$^2$." },
            { symbol: "\\text{population}", meaning: "The number of people." },
            { symbol: "\\text{area}", meaning: "The land area, in square units such as km$^2$ or mi$^2$." },
            { symbol: "\\frac{\\text{population}}{\\text{area}}", meaning: "A fraction bar means divide: people on top, area on the bottom." },
          ],
          use: "Use it to compare how crowded places are. Compare the **densities**, not the populations. Report the unit, such as people/km$^2$.",
          example: "600,000 people on 150 km$^2$: $\\tfrac{600{,}000}{150}=4000$ people/km$^2$.",
          formulaId: "u5.population-density",
        },
        {
          type: "table",
          headers: ["Part", "Material density", "Population density"],
          rows: [
            ["Amount on top", "Mass (g)", "People"],
            ["Space on the bottom", "Volume (cm$^3$ or mL)", "Area (km$^2$)"],
            ["Unit", "g/cm$^3$", "people/km$^2$"],
            ["Question it answers", "How tightly is the material packed?", "How crowded is the place?"],
          ],
          caption: "Both are an amount divided by the size of the space it fills.",
        },
        {
          type: "visual",
          visual: {
            kind: "density-explorer",
            props: { mode: "population" },
            caption: "A larger population can still be less dense if the area is much larger.",
          },
        },
      ],
    },
    {
      id: "comparing",
      title: "Comparing densities and floating",
      blocks: [
        {
          type: "text",
          text: "To compare materials, turn each one into a density first. Some are given directly as a density, some as a mass and a volume, and some as dimensions and a mass. Once every one is a number in g/cm$^3$, you can put them in order.",
        },
        {
          type: "term",
          term: "Float",
          meaning: "To stay at the top of a liquid. An object floats in water when its density is **less than** the density of water.",
        },
        {
          type: "term",
          term: "Sink",
          meaning: "To go to the bottom of a liquid. An object sinks in water when its density is **greater than** the density of water.",
        },
        {
          type: "equation",
          name: "Float or sink test (in water)",
          latex: "D_{\\text{object}} < 1\\ \\text{g/mL} \\Rightarrow \\text{floats},\\qquad D_{\\text{object}} > 1\\ \\text{g/mL} \\Rightarrow \\text{sinks}",
          inWords: "If the object's density is less than 1 gram per milliliter, it floats in water. If it is greater than 1 gram per milliliter, it sinks.",
          symbols: [
            { symbol: "D_{\\text{object}}", meaning: "The density of the object. The subscript \"object\" labels whose density it is." },
            { symbol: "1\\ \\text{g/mL}", meaning: "The density of water, which is the number to compare against." },
            { symbol: "<", meaning: "\"Is less than.\"" },
            { symbol: ">", meaning: "\"Is greater than.\"" },
            { symbol: "\\Rightarrow", meaning: "An arrow meaning \"so\" or \"which means\"." },
          ],
          use: "Use it for water only. A density of exactly 1 g/mL matches water, so the object neither clearly floats nor sinks. For a different liquid, compare with that liquid's density instead.",
          example: "A block with density 0.9 g/cm$^3$: $0.9<1$, so it floats. A rock with density 3 g/cm$^3$: $3>1$, so it sinks.",
        },
        {
          type: "table",
          headers: ["Object", "Mass", "Volume", "Density", "In water"],
          rows: [
            ["Log", "Large", "Very large", "$0.6$ g/cm$^3$ (example value)", "Floats"],
            ["Steel nail", "Small", "Very small", "$7.8$ g/cm$^3$ (example value)", "Sinks"],
            ["Iron ship's anchor", "Huge", "Large", "More than 1 g/cm$^3$", "Sinks"],
          ],
          caption: "Heavy does not mean sinks. A huge log floats and a tiny nail sinks, because only density decides.",
        },
        {
          type: "term",
          term: "Solid, liquid and gas",
          meaning: "The three common forms of matter. A **solid** keeps its shape (a rock). A **liquid** flows (water). A **gas** spreads out to fill its container (air).",
        },
        {
          type: "table",
          headers: ["Form of matter", "How tightly packed", "Typical density (approximate)", "Example"],
          rows: [
            ["Gas", "Very spread out", "About 0.001 g/cm$^3$", "Air"],
            ["Liquid", "Packed close together", "About 1 g/cm$^3$", "Water (exactly 1 g/mL), oil (about 0.9)"],
            ["Solid", "Packed closest, usually", "A few g/cm$^3$ or more", "Aluminum (2.7), iron (about 7.9)"],
          ],
          caption: "Usually gas is the least dense, liquid is in the middle and solid is the most dense. There are exceptions: ice is a solid but floats on water. If a problem gives you densities, rank them by the numbers.",
        },
        {
          type: "text",
          text: "**Filling in a table.** Some worksheet problems give a table where each row has two of the three values $M$, $V$ and $D$ and leave the third blank. For each row, ask which one is blank, then pick the matching form from the earlier table: divide for $D$, multiply for $M$, divide mass by density for $V$.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "**Mistake: thinking a heavier object sinks.** Mass alone does not decide. Work out the density, then compare it with 1 g/mL.",
        },
      ],
    },
    {
      id: "method",
      title: "Step-by-step method",
      blocks: [
        {
          type: "text",
          text: "Mr. Gloade's second worksheet uses a layout called **Known, Unknown, Equation, Plug and chug**. It keeps a problem organized, and it works for every problem in this lesson.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Known.** Write every number the problem gives you, each with its unit. If a volume is missing, note that you must find it (box dimensions or displacement).",
            "**Unknown.** Write the letter you are asked to find and circle it.",
            "**Convert units.** Make sure mass is in grams and volume is in cm$^3$ or mL. Change kilograms to grams by multiplying by 1000.",
            "**Equation.** Pick $D=\\tfrac{M}{V}$, $M=DV$ or $V=\\tfrac{M}{D}$ so that the unknown is alone on the left.",
            "**Plug and chug.** Put the numbers into the equation and calculate. \"Chug\" means work out the arithmetic.",
            "**Unit and check.** Write the unit with the answer. Check that it is sensible, for example by multiplying back.",
          ],
        },
        {
          type: "callout",
          tone: "why",
          text: "The unit check works because units follow the same rules as numbers. If you divide grams by cubic centimeters, the answer must be in grams per cubic centimeter. If your answer ends up in the wrong unit, you used the wrong operation or forgot a conversion.",
        },
      ],
    },
    {
      id: "worked-examples",
      title: "Worked examples",
      blocks: [
        {
          type: "example",
          title: "Easy: density from mass and volume",
          problem: "A piece of metal has mass 48 g and volume 6 cm$^3$. Find its density.",
          steps: [
            { text: "List what you know and what you want. Known: mass $M=48$ g, volume $V=6$ cm$^3$. Unknown: density $D$." },
            { text: "Choose the equation that has $D$ alone: density is mass divided by volume, so write it down.", math: "D = \\frac{M}{V}" },
            { text: "Plug in the numbers. Mass goes on top and volume goes on the bottom.", math: "D = \\frac{48}{6}" },
            { text: "Divide. Since $6\\times8=48$, the quotient is 8. Attach the unit, grams per cubic centimeter.", math: "D = 8\\ \\text{g/cm}^3" },
          ],
          answer: "The density is $8$ g/cm$^3$. Each cubic centimeter holds 8 g.",
        },
        {
          type: "example",
          title: "Medium: volume from dimensions, then density and floating",
          problem: "A rectangular block is 5 cm by 2 cm by 5 cm and has a mass of 48 g. Find its density and say whether it floats in water.",
          steps: [
            { text: "Known: $\\ell=5$ cm, $w=2$ cm, $h=5$ cm, $M=48$ g. Unknown: $D$. The volume is not given, so find it first." },
            { text: "Multiply the three dimensions to get the volume. First $5\\times2=10$, then $10\\times5=50$.", math: "V = 5\\cdot2\\cdot5 = 50\\ \\text{cm}^3" },
            { text: "Divide the mass by the volume. $48\\div50=0.96$.", math: "D = \\frac{48}{50} = 0.96\\ \\text{g/cm}^3" },
            { text: "Compare with water. $0.96$ is less than $1$, so the block is less dense than water." },
          ],
          answer: "The density is $0.96$ g/cm$^3$, so the block floats (only a little less dense than water).",
        },
        {
          type: "example",
          title: "Medium: water displacement",
          problem: "A rock has mass 70.2 g. It is lowered into a graduated cylinder, and the water rises from 40.0 mL to 63.4 mL. Find the density of the rock and say whether it sinks.",
          steps: [
            { text: "Known: $M=70.2$ g, $V_{\\text{initial}}=40.0$ mL, $V_{\\text{final}}=63.4$ mL. Unknown: $D$. The rock's volume is the change in water level, not 63.4." },
            { text: "Subtract the starting level from the final level. This is the volume of water the rock pushed aside.", math: "V = 63.4 - 40.0 = 23.4\\ \\text{mL} = 23.4\\ \\text{cm}^3" },
            { text: "Divide mass by volume. $23.4\\times3=70.2$, so the quotient is exactly 3.", math: "D = \\frac{70.2}{23.4} = 3.0\\ \\text{g/cm}^3" },
            { text: "Compare with water. $3.0$ is greater than $1$, so the rock sinks." },
          ],
          answer: "The density is $3.0$ g/cm$^3$ and the rock sinks.",
        },
        {
          type: "example",
          title: "Medium: finding mass, then volume",
          problem: "(a) A metal has density 8 g/cm$^3$. What is the mass of 64 cm$^3$ of it? (b) A different metal has density 9.0 g/cm$^3$. What volume does 325 g of it fill? Round to one decimal place.",
          steps: [
            { text: "Part (a). Known: $D=8$ g/cm$^3$, $V=64$ cm$^3$. Unknown: $M$. Use the form with $M$ alone." },
            { text: "Multiply density by volume. $8\\times64=512$. The cm$^3$ cancel, leaving grams.", math: "M = DV = 8\\cdot64 = 512\\ \\text{g}" },
            { text: "Part (b). Known: $D=9.0$ g/cm$^3$, $M=325$ g. Unknown: $V$. Use the form with $V$ alone." },
            { text: "Divide mass by density. $325\\div9.0=36.11\\ldots$, which rounds to $36.1$.", math: "V = \\frac{M}{D} = \\frac{325}{9.0} \\approx 36.1\\ \\text{cm}^3" },
            { text: "Check part (b) by multiplying back: $9.0\\times36.1=324.9$, which is close to 325, so it is right." },
          ],
          answer: "(a) $512$ g. (b) about $36.1$ cm$^3$.",
        },
        {
          type: "example",
          title: "Medium: population density",
          problem: "The United States has about 270,000,000 people living on 9,166,605 km$^2$ (the figures used in Mr. Gloade's notes). Find the population density to the nearest whole person per square kilometer.",
          steps: [
            { text: "Known: population $=270{,}000{,}000$ people, area $=9{,}166{,}605$ km$^2$. Unknown: population density." },
            { text: "Divide the number of people by the area. The exact quotient is $29.4547\\ldots$", math: "\\frac{270{,}000{,}000}{9{,}166{,}605} \\approx 29.45" },
            { text: "Round to the nearest whole number. The digit after the decimal point is 4, which is less than 5, so round down to 29.", math: "29.45 \\approx 29\\ \\text{people/km}^2" },
          ],
          answer: "About $29$ people per square kilometer.",
        },
        {
          type: "example",
          title: "Hard: comparing two cities",
          problem: "City A has 1,250,000 people in 520 km$^2$. City B has 800,000 people in 190 km$^2$. Which is more crowded? Round each density to the nearest whole number.",
          steps: [
            { text: "Work out City A's density. Divide people by area.", math: "\\frac{1{,}250{,}000}{520} \\approx 2403.8 \\approx 2404\\ \\text{people/km}^2" },
            { text: "Work out City B's density the same way.", math: "\\frac{800{,}000}{190} \\approx 4210.5 \\approx 4211\\ \\text{people/km}^2" },
            { text: "Compare the densities, not the populations. $4211>2404$, so City B has more people in each square kilometer even though it has fewer people in total." },
          ],
          answer: "City B is more crowded: about $4211$ people/km$^2$ compared with about $2404$ people/km$^2$ for City A.",
        },
        {
          type: "example",
          title: "Hard: units, a tank and floating",
          problem: "A tank measures 100 cm by 50 cm by 30 cm and is completely filled with oil that has a mass of 135 kg. Find the density of the oil in g/cm$^3$ and decide whether the oil floats on water.",
          steps: [
            { text: "Known: $\\ell=100$ cm, $w=50$ cm, $h=30$ cm, $M=135$ kg. Unknown: $D$ in g/cm$^3$. The volume is missing and the mass is in the wrong unit." },
            { text: "Find the volume of the tank. $100\\times50=5000$, then $5000\\times30=150{,}000$.", math: "V = 100\\cdot50\\cdot30 = 150{,}000\\ \\text{cm}^3" },
            { text: "Change kilograms to grams, because the density unit uses grams. There are 1000 g in 1 kg, so multiply by 1000.", math: "135\\ \\text{kg} = 135\\cdot1000 = 135{,}000\\ \\text{g}" },
            { text: "Divide mass by volume.", math: "D = \\frac{135{,}000}{150{,}000} = 0.9\\ \\text{g/cm}^3" },
            { text: "Compare with water. $0.9<1$, so the oil is less dense than water." },
          ],
          answer: "The density is $0.9$ g/cm$^3$, so the oil floats on water.",
        },
        {
          type: "example",
          title: "Hard: ranking five substances",
          problem: "Rank these from densest to least dense. A: density 2.5 g/cm$^3$. B: 36 g in 10 cm$^3$. C: a box 2 cm by 3 cm by 2 cm with mass 24 g. D: 90 g in 100 mL. E: 7.5 g in 5 cm$^3$.",
          steps: [
            { text: "Turn every substance into a density in g/cm$^3$ so that the numbers can be compared. A is already a density: $2.5$." },
            { text: "B: divide mass by volume.", math: "D_B = \\frac{36}{10} = 3.6" },
            { text: "C: the volume comes first. $2\\times3=6$, then $6\\times2=12$ cm$^3$. Then divide the mass by it.", math: "V_C = 2\\cdot3\\cdot2 = 12,\\qquad D_C = \\frac{24}{12} = 2.0" },
            { text: "D: 100 mL is 100 cm$^3$, so divide 90 by 100.", math: "D_D = \\frac{90}{100} = 0.9" },
            { text: "E: divide 7.5 by 5.", math: "D_E = \\frac{7.5}{5} = 1.5" },
            { text: "Put the numbers in order from largest to smallest: $3.6,\\ 2.5,\\ 2.0,\\ 1.5,\\ 0.9$." },
          ],
          answer: "From densest to least dense: B (3.6), A (2.5), C (2.0), E (1.5), D (0.9). Only D floats in water.",
        },
        {
          type: "try",
          prompt: "A sample has mass 36 g and volume 9 cm$^3$. Find its density.",
          answer: "$D=\\tfrac{36}{9}=4$ g/cm$^3$.",
          hint: "Mass divided by volume.",
        },
        {
          type: "try",
          prompt: "A block is 4 cm by 3 cm by 2 cm and has mass 60 g. Find its density. Does it float in water?",
          answer: "$V=4\\times3\\times2=24$ cm$^3$. $D=\\tfrac{60}{24}=2.5$ g/cm$^3$. It is greater than 1, so it sinks.",
          hint: "Find the volume first by multiplying the three dimensions.",
        },
        {
          type: "try",
          prompt: "Water in a cylinder rises from 30 mL to 48 mL when a stone of mass 54 g is dropped in. Find the stone's density.",
          answer: "$V=48-30=18$ mL $=18$ cm$^3$. $D=\\tfrac{54}{18}=3$ g/cm$^3$.",
          hint: "The volume is how much the water level rose.",
        },
        {
          type: "try",
          prompt: "Fill in the blank in each row. Row 1: $M=45$ g, $V=15$ cm$^3$, $D=$ ? Row 2: $D=2$ g/cm$^3$, $V=30$ cm$^3$, $M=$ ? Row 3: $M=60$ g, $D=4$ g/cm$^3$, $V=$ ?",
          answer: "Row 1: $D=\\tfrac{45}{15}=3$ g/cm$^3$. Row 2: $M=2\\times30=60$ g. Row 3: $V=\\tfrac{60}{4}=15$ cm$^3$.",
          hint: "Find which value is blank, then choose the matching form.",
        },
        {
          type: "try",
          prompt: "Oil has density 0.8 g/cm$^3$. What is the mass of 250 cm$^3$ of it?",
          answer: "$M=DV=0.8\\times250=200$ g.",
          hint: "You want mass and you know density and volume, so multiply.",
        },
        {
          type: "try",
          prompt: "A town has 600,000 people on 150 km$^2$. Another has 90,000 people on 20 km$^2$. Which is denser?",
          answer: "First town: $600{,}000\\div150=4000$ people/km$^2$. Second town: $90{,}000\\div20=4500$ people/km$^2$. The second town is denser.",
          hint: "Find people per square kilometer for each town, then compare.",
        },
      ],
    },
    {
      id: "mistakes-and-tests",
      title: "Common mistakes and how it shows up on tests",
      blocks: [
        {
          type: "table",
          headers: ["Mistake", "Why it is wrong", "Fix"],
          rows: [
            ["Dividing volume by mass", "Density is mass **per** volume, so mass is on top", "Read the unit g/cm$^3$: grams on top, cm$^3$ on the bottom"],
            ["Using the final water level as the volume", "The water was already there before the object went in", "Subtract: final minus initial"],
            ["Thinking heavier means sinks", "Sinking depends on density compared with water", "Compute the density and compare with 1 g/mL"],
            ["Skipping the volume step for a box", "The equation needs a volume, not three lengths", "Write $V=\\ell wh$ before the density equation"],
            ["Leaving off units, or the wrong area unit", "A number without its unit is incomplete", "Copy the unit from the problem, such as people/km$^2$"],
            ["Not changing kg to g before dividing", "The unit g/cm$^3$ needs grams", "Multiply kilograms by 1000 first"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "**Mistake: using the wrong form when the density is given.** To find a **volume** from a density and a mass, you must **divide** ($V=\\tfrac{M}{D}$). Multiplying gives a meaningless number. Test it: 513 g of aluminum with density 2.7 g/cm$^3$ has volume $\\tfrac{513}{2.7}=190$ cm$^3$. Check by multiplying back: $2.7\\times190=513$.",
        },
        {
          type: "text",
          text: "On Mr. Gloade's worksheets and tests, expect:\n\n- **Direct density:** a mass and volume, such as 4 g in 2 cm$^3$.\n- **Volume from dimensions:** a box such as 5 cm by 2 cm by 5 cm, then divide.\n- **Water displacement:** two cylinder readings and a mass.\n- **Ranking:** five substances given in different forms, each turned into g/cm$^3$ first.\n- **Floating and sinking:** compare each density with 1 g/mL.\n- **Rearranging:** find mass with $M=DV$ and volume with $V=\\tfrac{M}{D}$, written in the Known, Unknown, Equation, Plug and chug layout.\n- **Population density:** people per square kilometer, compared between places.\n- **Conceptual questions:** for example, why one item floats and another of the same size sinks. The answer compares their densities.\n\nAlways **show your work** and **include the units**. Both are written on the worksheet instructions.",
        },
      ],
    },
  ],
  summary: {
    headers: ["Idea", "Rule or equation", "Remember"],
    rows: [
      ["Density of a material", "$D=\\tfrac{M}{V}$", "Mass on top, volume on the bottom. Unit g/cm$^3$ or g/mL."],
      ["Mass from density", "$M=DV$", "Multiply when you know density and volume."],
      ["Volume from density", "$V=\\tfrac{M}{D}$", "Divide mass by density."],
      ["Volume of a box", "$V=\\ell wh$", "Multiply all three dimensions, then divide the mass by the result."],
      ["Volume by displacement", "$V=V_{\\text{final}}-V_{\\text{initial}}$", "Use the change in level. 1 mL $=1$ cm$^3$."],
      ["Population density", "$\\tfrac{\\text{population}}{\\text{area}}$", "People per square unit. Compare densities, not populations."],
      ["Gas, liquid, solid", "Usually gas < liquid < solid in density", "Rank by the numbers; ice is an exception."],
      ["Floating and sinking", "$D<1$ floats, $D>1$ sinks (in water)", "Water has density 1 g/mL. Heavy does not mean sinks."],
      ["Units", "1 cm$^3$ $=1$ mL, 1 kg $=1000$ g", "Change to grams and cm$^3$ before dividing."],
    ],
    caption: "Density is an amount divided by the size of the space it fills.",
  },
  practice: ["u5.density.direct", "u5.density.population", "u5.density.compare"],
};
