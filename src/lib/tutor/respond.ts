/**
 * Deterministic Socratic tutor. Works with no network and no AI: every reply is
 * built from the question's own hints, solution steps and misconception data.
 * It never gives the final answer first and always ends by asking the student
 * to do the next bit of thinking.
 */
import { getSkill } from "@/lib/curriculum";
import { hashString } from "@/lib/math/rng";
import { MISCONCEPTIONS, type MisconceptionId } from "@/lib/questions/misconceptions";
import { generateQuestion } from "@/lib/questions/registry";
import type { Difficulty, Question, RichText } from "@/lib/questions/types";
import { describeDiagram } from "./diagram";
import type { TutorAction, TutorAttempt, TutorContext, TutorReply } from "./types";
import { whyForSkill } from "./why";

export interface TutorOptions {
  /** Question generator (defaults to the registry). */
  generate?: (templateId: string, difficulty: Difficulty, seed: number) => Question;
}

const reply = (r: Omit<TutorReply, "source">): TutorReply => ({ source: "deterministic", ...r });

function seedFor(q: Question, tag: string, variant: number, salt = 0): number {
  return (hashString(`${q.id}|${tag}|${variant}|${salt}`) % 2_000_000_000) + 1;
}

function lastWrong(attempts: TutorAttempt[]): TutorAttempt | undefined {
  for (let i = attempts.length - 1; i >= 0; i--) if (!attempts[i]!.result.correct) return attempts[i];
  return undefined;
}

function prerequisiteNote(ctx: TutorContext): string | null {
  const m = ctx.mastery?.skill;
  if (m == null || m >= 0.4) return null;
  const skill = getSkill(ctx.question.skillId);
  const names = (skill?.prerequisites ?? [])
    .map((id) => getSkill(id)?.name)
    .filter((n): n is string => !!n)
    .slice(0, 2);
  if (names.length === 0) return null;
  return `This skill is still new for you, so it may help to refresh the ideas it builds on: ${names.join(" and ")}.`;
}

function lessonNote(ctx: TutorContext): string | null {
  return ctx.lesson ? `The lesson "${ctx.lesson.title}" covers this idea in more depth.` : null;
}

/* ------------------------------ hint ------------------------------ */

function hint(ctx: TutorContext): TutorReply {
  const q = ctx.question;
  const attempts = ctx.attempts ?? [];
  const n = q.hints.length;
  const level = Math.max(0, Math.min(ctx.hintsShown ?? 0, n));
  const messages: RichText[] = [];

  const wrong = lastWrong(attempts);
  if (wrong && level === 0) {
    const r = wrong.result;
    if (r.parseError) messages.push(`I could not read your last entry as math. ${q.inputHint ?? "Check the format the question asks for."}`);
    else if (r.formIssue) messages.push(`Your last answer has the right value but not the right form: ${r.formIssue}`);
    else messages.push("I can see you have already tried this. Let's look at the approach rather than the answer.");
  }

  if (level >= n) {
    messages.push(
      "That was the last hint I have for this problem. Let's slow down and work through it one step at a time instead.",
    );
    return reply({
      messages,
      followUp: "Which part is giving you trouble: setting it up, doing the algebra, or interpreting the result?",
      hintIndex: n - 1,
      hintsRemaining: 0,
    });
  }

  const note = level === 0 ? prerequisiteNote(ctx) : null;
  messages.push(`**Hint ${level + 1} of ${n}.** ${q.hints[level]}`);
  if (note) messages.push(note);

  const followUp =
    level === 0
      ? "What is the question asking you to find, and what information are you given?"
      : level < n - 1
        ? "Using that, what would your next step be?"
        : "Try it now. What do you get?";
  return reply({ messages, followUp, hintIndex: level, hintsRemaining: n - level - 1 });
}

/* ------------------------- explain-differently ------------------------- */

function explainDifferently(ctx: TutorContext): TutorReply {
  const q = ctx.question;
  const steps = q.solution;
  const n = steps.length;
  const s = Math.max(0, Math.min(ctx.stepsShown ?? 0, n));
  const messages: RichText[] = [];

  if (s === 0) {
    const goal = ctx.lesson?.objectives?.[0];
    messages.push(
      "Let's build this one step at a time, and you do the work. I will only tell you what to do at each step, never the answer first.",
    );
    if (goal) messages.push(`The goal of this skill: ${goal}`);
    const note = prerequisiteNote(ctx);
    if (note) messages.push(note);
  } else {
    messages.push("Here is what we have done so far:");
    for (let i = 0; i < Math.min(s, n); i++) {
      const st = steps[i]!;
      messages.push(`**Step ${i + 1}.** ${st.text}${st.math ? `\n\n$$${st.math}$$` : ""}`);
    }
  }

  if (s >= n) {
    messages.push("That is the whole solution. Compare each step with your own work and find where they first differ.");
    const ln = lessonNote(ctx);
    if (ln) messages.push(ln);
    return reply({ messages, followUp: "Which step would you do differently next time?", stepsShown: n });
  }

  if (s === n - 1) {
    messages.push("You are at the last step. Use everything above to finish, then enter your answer.");
    return reply({ messages, followUp: "What do you get when you finish?", stepsShown: s + 1 });
  }

  messages.push(`**Next, step ${s + 1}.** ${steps[s]!.text}`);
  return reply({
    messages,
    followUp: `Try step ${s + 1} yourself. What do you get?`,
    stepsShown: s + 1,
  });
}

/* ---------------------------- explain-mistake ---------------------------- */

function explainMistake(ctx: TutorContext): TutorReply {
  const q = ctx.question;
  const attempts = ctx.attempts ?? [];
  const messages: RichText[] = [];

  if (attempts.length === 0) {
    messages.push("I do not see an attempt yet, and I would rather look at your actual work than guess. Enter your best try and check it, then ask me again.");
    const common = (q.misconceptions ?? [])[0];
    if (common && MISCONCEPTIONS[common]) messages.push(`A common trap on this kind of problem: ${MISCONCEPTIONS[common].tip}`);
    return reply({ messages, followUp: "What would you try first?" });
  }

  const wrong = lastWrong(attempts);
  if (!wrong) {
    messages.push("Your answer is correct, so there is no mistake to fix.");
    messages.push("A good habit: check the result a second way, such as plugging it back in or estimating, so you can trust it on a test.");
    return reply({ messages, followUp: "How could you check this answer without redoing the whole problem?" });
  }

  const r = wrong.result;
  if (r.interpreted) messages.push(`I read your answer as $${r.interpreted}$.`);

  const misId = r.misconception as MisconceptionId | undefined;
  const mis = misId ? MISCONCEPTIONS[misId] : undefined;

  if (r.parseError) {
    messages.push(`I could not understand that entry: ${r.parseError}`);
    if (q.inputHint) messages.push(q.inputHint);
    return reply({ messages, followUp: "Can you re-enter your answer in that format?" });
  }
  if (r.formIssue) {
    messages.push(`The value is right but the form is not what the question asked for: ${r.formIssue}`);
    return reply({ messages, followUp: "How can you rewrite your answer to meet that requirement?" });
  }

  if (r.feedback) messages.push(r.feedback);
  if (mis) {
    messages.push(`**What probably happened:** ${mis.description}`);
    messages.push(`**Tip:** ${mis.tip}`);
  } else if (!r.feedback) {
    messages.push("Your answer does not match, and nothing about it points to one specific slip. The fastest way to find the problem is to compare your work with the method step by step.");
    const common = (q.misconceptions ?? [])[0];
    if (common && MISCONCEPTIONS[common]) messages.push(`One common slip on this type of problem: ${MISCONCEPTIONS[common].tip}`);
  }
  const wrongCount = attempts.filter((a) => !a.result.correct).length;
  if (wrongCount >= 3) messages.push('You have tried this several times. "Explain it differently" will walk through it one step at a time with you.');

  return reply({
    messages,
    followUp: "Redo just the step where that could have happened. What do you get this time?",
  });
}

/* ---------------------------- simpler-example ---------------------------- */

function simplerExample(ctx: TutorContext, gen: NonNullable<TutorOptions["generate"]>): TutorReply {
  const q = ctx.question;
  const variant = ctx.variant ?? 0;
  let simple: Question | null = null;
  for (let salt = 0; salt < 6 && !simple; salt++) {
    try {
      const cand = gen(q.templateId, 1, seedFor(q, "simpler", variant, salt));
      if (cand.prompt !== q.prompt) simple = cand;
    } catch {
      /* try another seed */
    }
  }
  if (!simple) {
    return reply({
      messages: ["I could not make an easier version of this one. Try the hints first, or ask me to explain it differently."],
      followUp: "Which step would you like to start with?",
    });
  }
  const messages: RichText[] = [
    q.difficulty === 1
      ? "This one is already at the friendliest level, so here is another with fresh numbers to build confidence on the same idea."
      : "Let's practice the same idea with friendlier numbers first.",
    `**Warm-up question:** ${simple.prompt}`,
  ];
  const shown = Math.min(2, simple.solution.length - 1);
  for (let i = 0; i < shown; i++) {
    const st = simple.solution[i]!;
    messages.push(`**Start of the warm-up, step ${i + 1}.** ${st.text}${st.math ? `\n\n$$${st.math}$$` : ""}`);
  }
  return reply({
    messages,
    followUp: "Finish the warm-up yourself. Then tell me: what is the matching first step in your original problem?",
    generated: { templateId: simple.templateId, difficulty: simple.difficulty, seed: simple.seed },
  });
}

/* ---------------------------- similar-question ---------------------------- */

function similarQuestion(ctx: TutorContext, gen: NonNullable<TutorOptions["generate"]>): TutorReply {
  const q = ctx.question;
  const variant = ctx.variant ?? 0;
  let next: Question | null = null;
  for (let salt = 0; salt < 8 && !next; salt++) {
    try {
      const cand = gen(q.templateId, q.difficulty, seedFor(q, "similar", variant, salt));
      if (cand.prompt !== q.prompt && cand.seed !== q.seed) next = cand;
    } catch {
      /* try another seed */
    }
  }
  if (!next) {
    return reply({
      messages: ["I could not make a new version of this question. Try another question on the same skill from practice."],
      followUp: "Which part of this skill do you want more practice with?",
    });
  }
  return reply({
    messages: ["Here is a new question that uses the same idea with different numbers. Try it on your own first.", `**New question:** ${next.prompt}`],
    followUp: "Before you start, what is the first step you would take?",
    generated: { templateId: next.templateId, difficulty: next.difficulty, seed: next.seed },
  });
}

/* ------------------------------ why-formula ------------------------------ */

function whyFormula(ctx: TutorContext): TutorReply {
  const q = ctx.question;
  const entry = whyForSkill(q.skillId);
  if (entry) {
    return reply({
      messages: [`**${entry.title}.** Knowing why it works makes it much harder to forget.`, ...entry.paragraphs],
      followUp: entry.check,
    });
  }
  const skill = getSkill(q.skillId);
  const messages: RichText[] = [
    `Let's look at why the method for "${skill?.name ?? q.title}" works instead of just memorizing it.`,
  ];
  if (skill?.description) messages.push(skill.description);
  if (ctx.lesson?.summary) messages.push(ctx.lesson.summary);
  messages.push("Every step in a solution is allowed because it keeps the equation or expression equal to what it was before. Look for the one rule that justifies each step.");
  return reply({ messages, followUp: "Pick one step in the solution. What rule or definition makes that step legal?" });
}

/* ------------------------------ explain-graph ------------------------------ */

function explainGraph(ctx: TutorContext): TutorReply {
  const q = ctx.question;
  if (q.diagram) {
    const d = describeDiagram(q.diagram);
    return reply({
      messages: [d.summary, "**What to look for:**\n" + d.lookFor.map((x) => `- ${x}`).join("\n")],
      followUp: "Which feature of the picture connects most directly to what the question asks?",
    });
  }
  return reply({
    messages: [
      "There is no picture with this question, but you can make one. Graph it yourself and read the answer off the picture.",
      "- If you are solving an equation, graph the left side and the right side as two separate functions and find where they cross. The $x$-values of the crossings are the solutions.",
      "- If you are working with a single function or expression, graph it and look at the intercepts, peaks and valleys, asymptotes and end behavior.",
      "- Use the graph to check an answer you got by algebra: it should match.",
    ],
    followUp: "What would you type into the graphing calculator first?",
  });
}

export function tutorRespond(action: TutorAction, ctx: TutorContext, opts: TutorOptions = {}): TutorReply {
  const gen = opts.generate ?? generateQuestion;
  switch (action) {
    case "hint":
      return hint(ctx);
    case "explain-differently":
      return explainDifferently(ctx);
    case "explain-mistake":
      return explainMistake(ctx);
    case "simpler-example":
      return simplerExample(ctx, gen);
    case "similar-question":
      return similarQuestion(ctx, gen);
    case "why-formula":
      return whyFormula(ctx);
    case "explain-graph":
      return explainGraph(ctx);
  }
}
