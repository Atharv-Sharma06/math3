/** u5.triangle-congruence-proofs templates. */
import type { ChoiceOption, QuestionTemplate } from "../../types";
import { choiceSpec, lin, letters, numDistractors, evalLin } from "./util";

type Pat = "SSS" | "SAS" | "ASA" | "AAS" | "SSA" | "AAA" | "HL";

const PAT_LABEL: Record<Pat, string> = { SSS: "SSS", SAS: "SAS", ASA: "ASA", AAS: "AAS", HL: "HL", SSA: "Not enough information", AAA: "Not enough information" };

const WHY: Record<string, string> = {
  SSS: "SSS needs all THREE pairs of sides.",
  SAS: "SAS needs two sides and the angle BETWEEN them (the included angle).",
  ASA: "ASA needs two angles and the side BETWEEN them.",
  AAS: "AAS needs two angles and a side that is NOT between them.",
  HL: "HL applies only to right triangles with congruent hypotenuses and one pair of congruent legs.",
  "Not enough information": "Look again: the given parts do not match a congruence criterion. SSA and AAA never prove congruence.",
};

export const congruenceTheorem: QuestionTemplate = {
  id: "u5.triangle-congruence-proofs.theorem",
  skillId: "u5.triangle-congruence-proofs",
  title: "Name the congruence theorem",
  difficulties: [1, 2, 3],
  formats: ["multiple-choice", "word-problem"],
  calculator: "none",
  seconds: 50,
  generate({ rng, difficulty }) {
    const v = letters(rng, 6);
    const t1 = v.slice(0, 3), t2 = v.slice(3);
    const pool: Pat[] = difficulty === 1 ? ["SSS", "SAS", "ASA", "AAS"] : difficulty === 2 ? ["SSS", "SAS", "ASA", "AAS", "SSA", "AAA"] : ["SSS", "SAS", "ASA", "AAS", "SSA", "AAA", "HL"];
    const pat = rng.pick(pool);
    const r = rng.int(0, 2);
    const [i, j, k] = [r, (r + 1) % 3, (r + 2) % 3] as [number, number, number];
    const side = (a: number, b: number) => `$\\overline{${t1[a]}${t1[b]}} \\cong \\overline{${t2[a]}${t2[b]}}$`;
    const angle = (a: number) => `$\\angle ${t1[a]} \\cong \\angle ${t2[a]}$`;
    const given: Record<Pat, string[]> = {
      SSS: [side(i, j), side(j, k), side(k, i)],
      SAS: [side(i, j), angle(j), side(j, k)],
      ASA: [angle(i), side(i, j), angle(j)],
      AAS: [angle(i), angle(j), side(j, k)],
      SSA: [side(i, j), side(j, k), angle(i)],
      AAA: [angle(i), angle(j), angle(k)],
      HL: [`$\\angle ${t1[k]}$ and $\\angle ${t2[k]}$ are right angles`, side(i, j), side(j, k)],
    };
    const lines = rng.shuffle(given[pat]);
    const labels = pool.map((p) => PAT_LABEL[p]).filter((x, idx, arr) => arr.indexOf(x) === idx);
    const correct = PAT_LABEL[pat];
    const spec = choiceSpec(
      rng,
      correct,
      labels.filter((l) => l !== correct).map((l) => ({ label: l, misconception: "concept-misread" as const, feedback: WHY[l]! })),
      { keepOrder: true, min: 3 },
    );
    const concl = pat === "SSA" || pat === "AAA" ? "cannot be proved congruent with this information" : `$\\triangle ${t1.join("")} \\cong \\triangle ${t2.join("")}$ by ${pat}`;
    return {
      prompt: `In $\\triangle ${t1.join("")}$ and $\\triangle ${t2.join("")}$ the following parts are marked congruent (corresponding letters match in order):\n\n${lines.map((l) => `- ${l}`).join("\n")}\n\nWhich theorem, if any, proves $\\triangle ${t1.join("")} \\cong \\triangle ${t2.join("")}$?`,
      answer: { ...spec, display: correct },
      answerDisplay: `\\text{${correct}}`,
      hints: ["Mark the given parts on each triangle and note their ORDER around the triangle (side, angle, side?).", "SAS: the angle is between the two sides. ASA: the side is between the two angles. AAS: the side is not between the angles.", "SSA and AAA never prove congruence."],
      solution: [
        { text: "Mark each given congruence on both triangles and read around the triangle." },
        { text: `The parts form the pattern **${pat}**${pat === "SAS" ? ": the angle is included between the two sides" : pat === "ASA" ? ": the side is included between the two angles" : pat === "AAS" ? ": the side is not between the angles" : pat === "SSA" ? ": the angle is NOT between the sides" : pat === "AAA" ? ": angles alone only guarantee similarity" : pat === "HL" ? ": right triangles with hypotenuse and a leg" : ""}.` },
        { text: `So the triangles ${concl}.` },
      ],
      misconceptions: ["concept-misread"],
      params: { pat, r },
    };
  },
  verify(q) {
    const p = q.params as { pat: Pat };
    if (q.answer.kind !== "choice") return ["expected choice"];
    const label = q.answer.options.find((o) => o.id === (q.answer as { correct: string }).correct)!.label;
    return label === PAT_LABEL[p.pat] ? [] : ["theorem mismatch"];
  },
};

/* ---------- two-column proof matching ---------- */

interface ProofRow {
  st: string;
  rs: string;
}

export const proofReasons: QuestionTemplate = {
  id: "u5.triangle-congruence-proofs.proof-reasons",
  skillId: "u5.triangle-congruence-proofs",
  title: "Match the reasons in a parallelogram proof",
  difficulties: [3, 4, 5],
  formats: ["matching"],
  calculator: "none",
  seconds: 120,
  generate({ rng, difficulty }) {
    const [a, b, c, d, e] = letters(rng, 5) as [string, string, string, string, string];
    const useDiag = difficulty === 4 || (difficulty === 5 && rng.chance(0.5));
    const rows: ProofRow[] = useDiag
      ? [
          { st: `$\\angle ${b}${a}${e} \\cong \\angle ${d}${c}${e}$`, rs: `Alternate interior angles ($\\overline{${a}${b}} \\parallel \\overline{${c}${d}}$)` },
          { st: `$\\angle ${a}${e}${b} \\cong \\angle ${c}${e}${d}$`, rs: "Vertical angles are congruent" },
          { st: `$\\overline{${a}${b}} \\cong \\overline{${c}${d}}$`, rs: "Opposite sides of a parallelogram are congruent" },
          { st: `$\\triangle ${a}${b}${e} \\cong \\triangle ${c}${d}${e}$`, rs: "AAS" },
          { st: `$\\overline{${a}${e}} \\cong \\overline{${c}${e}}$`, rs: "CPCTC" },
        ]
      : [
          { st: `$\\overline{${a}${b}} \\parallel \\overline{${c}${d}}$ and $\\overline{${b}${c}} \\parallel \\overline{${a}${d}}$`, rs: "Definition of a parallelogram" },
          { st: `$\\angle ${b}${a}${c} \\cong \\angle ${d}${c}${a}$`, rs: `Alternate interior angles ($\\overline{${a}${b}} \\parallel \\overline{${c}${d}}$)` },
          { st: `$\\overline{${a}${c}} \\cong \\overline{${a}${c}}$`, rs: "Reflexive property" },
          { st: `$\\angle ${b}${c}${a} \\cong \\angle ${d}${a}${c}$`, rs: `Alternate interior angles ($\\overline{${b}${c}} \\parallel \\overline{${a}${d}}$)` },
          { st: `$\\triangle ${a}${b}${c} \\cong \\triangle ${c}${d}${a}$`, rs: "ASA" },
          { st: `$\\overline{${a}${b}} \\cong \\overline{${c}${d}}$`, rs: "CPCTC" },
        ];
    const use = difficulty === 3 && !useDiag ? rows.slice(1) : rows;
    const left: ChoiceOption[] = use.map((r, i) => ({ id: `s${i}`, label: r.st }));
    const extraPool = useDiag ? ["SAS", "Corresponding angles", "Definition of a parallelogram"] : ["SAS", "Vertical angles are congruent", "Corresponding angles"];
    const reasons = use.map((r) => r.rs);
    const extras = difficulty === 5 ? [rng.pick(extraPool)] : [];
    const right: ChoiceOption[] = rng.shuffle([...reasons, ...extras]).map((t, i) => ({ id: `r${i}`, label: t }));
    const pairs = Object.fromEntries(use.map((r, i) => [`s${i}`, right.find((o) => o.label === r.rs)!.id]));
    const goal = useDiag ? `$\\overline{${a}${e}} \\cong \\overline{${c}${e}}$ (the diagonals bisect each other)` : `$\\overline{${a}${b}} \\cong \\overline{${c}${d}}$ (opposite sides are congruent)`;
    return {
      prompt: `$${a}${b}${c}${d}$ is a parallelogram${useDiag ? ` whose diagonals $\\overline{${a}${c}}$ and $\\overline{${b}${d}}$ intersect at $${e}$` : ` and diagonal $\\overline{${a}${c}}$ is drawn`}. Here is a proof that ${goal}. Match each statement to its reason.${extras.length ? " One reason is not used." : ""}`,
      answer: { kind: "match", left, right, pairs },
      answerDisplay: use.map((r) => `\\text{${r.rs.replace(/\$[^$]*\$/g, "").replace(/\(\)/g, "").trim()}}`).join(",\\ "),
      hints: ["Start with what is given: the definition of a parallelogram gives parallel opposite sides.", "Parallel lines cut by a transversal give alternate interior angles; crossing diagonals give vertical angles; a shared side is reflexive.", "Once two triangles are shown congruent, the remaining parts are congruent by CPCTC."],
      solution: [
        { text: "Parallel sides and a transversal produce congruent alternate interior angles; that is the reason for each marked angle pair." },
        { text: useDiag ? "The crossing diagonals share the vertical angles at the intersection, and opposite sides of a parallelogram are congruent (proved earlier)." : "The shared diagonal is congruent to itself by the reflexive property." },
        { text: `${useDiag ? "Two angles and a non-included side" : "Two angles and the included side"} give ${useDiag ? "AAS" : "ASA"}, and then **CPCTC** gives the congruent segments, which finishes the proof. Reusing the conclusion as a reason earlier would be circular.` },
      ],
      misconceptions: ["concept-misread"],
      params: { useDiag, n: use.length, extras: extras.length },
    };
  },
  verify(q) {
    if (q.answer.kind !== "match") return ["expected match"];
    const a = q.answer;
    const problems: string[] = [];
    for (const l of a.left) {
      const rid = a.pairs[l.id];
      if (!a.right.some((r) => r.id === rid)) problems.push("pair target missing");
    }
    const used = new Set(Object.values(a.pairs));
    if (used.size !== a.left.length) problems.push("reasons not unique");
    return problems;
  },
};

/* ---------- CPCTC with algebra ---------- */

function permute(rng: Parameters<QuestionTemplate["generate"]>[0]["rng"], names: string[]): string[] {
  const p = rng.shuffle([0, 1, 2]);
  return p.map((i) => names[i]!);
}

export const cpctcAlgebra: QuestionTemplate = {
  id: "u5.triangle-congruence-proofs.cpctc",
  skillId: "u5.triangle-congruence-proofs",
  title: "CPCTC with corresponding parts",
  difficulties: [1, 2, 3, 4],
  formats: ["numeric", "geometry"],
  calculator: "none",
  seconds: 90,
  generate({ rng, difficulty }) {
    const v = letters(rng, 6);
    const t1 = v.slice(0, 3);
    const t2 = difficulty >= 3 ? permute(rng, v.slice(3)) : v.slice(3);
    const nm1 = t1.join(""), nm2 = t2.join("");
    const s1 = (i: number, j: number) => `${t1[i]}${t1[j]}`;
    const s2 = (i: number, j: number) => `${t2[i]}${t2[j]}`;
    const header = `$\\triangle ${nm1} \\cong \\triangle ${nm2}$`;
    if (difficulty === 1) {
      const sides = [rng.int(6, 20), rng.int(6, 20), rng.int(6, 20)];
      const angs = [rng.int(30, 80), rng.int(30, 80)];
      const askSide = rng.chance(0.6);
      const idx = rng.int(0, 1);
      const givenAll = [`$${s1(0, 1)} = ${sides[0]}$`, `$${s1(1, 2)} = ${sides[1]}$`, `$m\\angle ${t1[0]} = ${angs[0]}^\\circ$`, `$m\\angle ${t1[1]} = ${angs[1]}^\\circ$`];
      const ans = askSide ? sides[idx]! : angs[idx]!;
      const ask = askSide ? s2(idx, idx + 1) : `m\\angle ${t2[idx]}`;
      const dup = askSide ? sides.filter((s) => s === ans).length > 1 : angs[0] === angs[1];
      if (dup) return this.generate({ rng, difficulty });
      return {
        prompt: `${header}. ${givenAll.join(", ")}. Find $${ask}$${askSide ? "" : ""}.`,
        answer: { kind: "numeric", value: ans, display: askSide ? `${ans}` : `${ans}^\\circ` },
        answerDisplay: `${ask} = ${ans}${askSide ? "" : "^\\circ"}`,
        inputHint: "Enter a number",
        hints: ["Corresponding parts are matched by the ORDER of the letters in the congruence statement.", `In ${header} the first letters correspond, the second letters correspond, and so on.`, `By CPCTC, corresponding parts of congruent triangles are congruent.`],
        solution: [
          { text: `Match the letters by position: $${t1[0]} \\leftrightarrow ${t2[0]}$, $${t1[1]} \\leftrightarrow ${t2[1]}$, $${t1[2]} \\leftrightarrow ${t2[2]}$.` },
          { text: `So the part asked for corresponds to ${askSide ? `$${s1(idx, idx + 1)}$` : `$\\angle ${t1[idx]}$`}.` },
          { text: "Corresponding parts of congruent triangles are congruent (CPCTC).", math: `${ask} = ${ans}${askSide ? "" : "^\\circ"}` },
        ],
        distractors: numDistractors(ans, askSide ? sides.map((s) => ({ v: s, m: "concept-misread" as const, f: "That is a different side. Match corresponding sides by letter position." })) : angs.map((s) => ({ v: s, m: "concept-misread" as const, f: "That is a different angle. Match corresponding angles by letter position." }))),
        misconceptions: ["concept-misread"],
        params: { mode: "direct", ans },
      };
    }
    if (difficulty <= 3) {
      for (;;) {
        const x = rng.int(2, 10), p = rng.int(2, 6), r = rng.int(1, 5);
        if (p === r) continue;
        const L = rng.int(10, 40);
        const q = L - p * x, s = L - r * x;
        if (q === 0 || s === 0 || Math.abs(q) > 25 || Math.abs(s) > 25) continue;
        if (difficulty === 2) {
          return {
            prompt: `${header}, $${s1(0, 1)} = ${lin(p, q)}$ and $${s2(0, 1)} = ${lin(r, s)}$. Find $${s1(0, 1)}$.`,
            answer: { kind: "numeric", value: L, display: `${L}` },
            answerDisplay: `${s1(0, 1)} = ${L}`,
            inputHint: "Enter a number",
            hints: [`$${s1(0, 1)}$ and $${s2(0, 1)}$ are corresponding sides (first two letters of each name).`, "Corresponding sides are congruent by CPCTC. Set them equal and solve.", `Substitute $x = ${x}$ back into $${s1(0, 1)}$.`],
            solution: [
              { text: "Corresponding sides are congruent (CPCTC).", math: `${lin(p, q)} = ${lin(r, s)}` },
              { text: "Solve for $x$.", math: `x = ${x}` },
              { text: "Evaluate.", math: `${s1(0, 1)} = ${evalLin(p, x, q)} = ${L}` },
            ],
            distractors: numDistractors(L, [
              { v: x, m: "concept-misread", f: "That is $x$, not the side length." },
              { v: 2 * L, m: "arithmetic", f: "The two sides are equal; do not add them." },
            ]),
            misconceptions: ["concept-misread"],
            params: { mode: "alg", x, p, q, r, s, L },
          };
        }
        // d3: permuted order, find a different side
        const u = rng.int(1, 5), w = rng.int(-6, 9);
        const T = u * x + w;
        if (w === 0 || T < 3) continue;
        return {
          prompt: `${header}, $${s1(0, 1)} = ${lin(p, q)}$, $${s2(0, 1)} = ${lin(r, s)}$ and $${s1(1, 2)} = ${lin(u, w)}$. Find $${s2(1, 2)}$.`,
          answer: { kind: "numeric", value: T, display: `${T}` },
          answerDisplay: `${s2(1, 2)} = ${T}`,
          inputHint: "Enter a number",
          hints: ["Read the correspondence from the ORDER of the letters: the first letters match, the second letters match, the third letters match.", `$${s1(0, 1)}$ corresponds to $${s2(0, 1)}$; use them to find $x$.`, `$${s2(1, 2)}$ corresponds to $${s1(1, 2)}$, so it has the same length.`],
          solution: [
            { text: `Corresponding sides: $${s1(0, 1)} \\leftrightarrow ${s2(0, 1)}$ and $${s1(1, 2)} \\leftrightarrow ${s2(1, 2)}$.` },
            { text: "Use the first pair to solve for $x$.", math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x}` },
            { text: `By CPCTC $${s2(1, 2)} = ${s1(1, 2)}$.`, math: `${s2(1, 2)} = ${evalLin(u, x, w)} = ${T}` },
          ],
          distractors: numDistractors(T, [
            { v: L, m: "concept-misread", f: "That is a different pair of sides. Match by letter position." },
            { v: x, m: "concept-misread", f: "That is $x$; substitute it into the right expression." },
          ]),
          misconceptions: ["concept-misread"],
          params: { mode: "alg-perm", x, p, q, r, s, u, w, T },
        };
      }
    }
    // d4: angle chase
    for (;;) {
      const x = rng.int(3, 12), p = rng.int(1, 5), r = rng.int(1, 5);
      if (p === r) continue;
      const B = rng.int(40, 90);
      const A = rng.int(30, 140 - B);
      const q = B - p * x, s = B - r * x;
      if (q === 0 || s === 0 || Math.abs(q) > 40 || Math.abs(s) > 40) continue;
      const C = 180 - A - B;
      if (C < 15) continue;
      return {
        prompt: `${header}, $m\\angle ${t1[0]} = ${A}^\\circ$, $m\\angle ${t1[1]} = (${lin(p, q)})^\\circ$ and $m\\angle ${t2[1]} = (${lin(r, s)})^\\circ$. Find $m\\angle ${t2[2]}$.`,
        answer: { kind: "numeric", value: C, display: `${C}^\\circ` },
        answerDisplay: `m\\angle ${t2[2]} = ${C}^\\circ`,
        inputHint: "Enter degrees",
        hints: [`$\\angle ${t1[1]}$ and $\\angle ${t2[1]}$ are corresponding angles, so they are congruent.`, `Find $x$, then $m\\angle ${t1[1]}$, then use the angle sum of $\\triangle ${nm1}$ to find $\\angle ${t1[2]}$.`, `$\\angle ${t2[2]}$ corresponds to $\\angle ${t1[2]}$.`],
        solution: [
          { text: `By CPCTC, $\\angle ${t1[1]} \\cong \\angle ${t2[1]}$.`, math: `${lin(p, q)} = ${lin(r, s)} \\Rightarrow x = ${x},\\ m\\angle ${t1[1]} = ${B}^\\circ` },
          { text: `The angles of $\\triangle ${nm1}$ sum to $180^\\circ$.`, math: `m\\angle ${t1[2]} = 180 - ${A} - ${B} = ${C}^\\circ` },
          { text: `$\\angle ${t2[2]}$ corresponds to $\\angle ${t1[2]}$, so they are congruent.`, math: `m\\angle ${t2[2]} = ${C}^\\circ` },
        ],
        distractors: numDistractors(C, [
          { v: B, m: "concept-misread", f: `That is $\\angle ${t1[1]}$ (and $\\angle ${t2[1]}$), not the third angle.` },
          { v: A, m: "concept-misread", f: `That is $\\angle ${t1[0]}$. $\\angle ${t2[2]}$ corresponds to $\\angle ${t1[2]}$ by letter position.` },
          { v: x, m: "concept-misread", f: "That is $x$." },
          { v: 180 - B, m: "arithmetic", f: "Subtract BOTH known angles from $180^\\circ$." },
        ]),
        misconceptions: ["concept-misread", "arithmetic"],
        params: { mode: "angles", x, p, q, r, s, A, B, C },
      };
    }
  },
  verify(q) {
    const p = q.params as Record<string, number | string>;
    if (q.answer.kind !== "numeric") return ["expected numeric"];
    const v = q.answer.value;
    switch (p.mode) {
      case "direct":
        return p.ans === v ? [] : ["direct mismatch"];
      case "alg": {
        const x = p.x as number;
        return (p.p as number) * x + (p.q as number) === (p.r as number) * x + (p.s as number) && v === p.L ? [] : ["alg mismatch"];
      }
      case "alg-perm": {
        const x = p.x as number;
        return (p.p as number) * x + (p.q as number) === (p.r as number) * x + (p.s as number) && (p.u as number) * x + (p.w as number) === v ? [] : ["perm mismatch"];
      }
      default: {
        const x = p.x as number;
        const B1 = (p.p as number) * x + (p.q as number), B2 = (p.r as number) * x + (p.s as number);
        return B1 === B2 && 180 - (p.A as number) - B1 === v ? [] : ["angle mismatch"];
      }
    }
  },
};

export const TRIANGLE_PROOFS = [congruenceTheorem, proofReasons, cpctcAlgebra];
