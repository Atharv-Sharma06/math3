/** Request contract shared by the AI route and the client helper. */
import { z } from "zod";

export const ANSWER_KINDS = [
  "numeric",
  "expression",
  "equation",
  "set",
  "interval",
  "point",
  "points",
  "choice",
  "multi",
  "match",
  "plot",
  "text",
  "composite",
] as const;

export const AI_ACTIONS = [
  "hint",
  "explain-differently",
  "explain-mistake",
  "why-formula",
  "explain-graph",
] as const;

export const tutorRequestSchema = z.object({
  action: z.enum(AI_ACTIONS),
  consent: z.literal(true),
  shareProgress: z.boolean().optional(),
  question: z.object({
    prompt: z.string().min(1).max(4000),
    answerKind: z.enum(ANSWER_KINDS),
    skillName: z.string().max(200).optional(),
    /** Plain-language description of the diagram (never raw data). */
    diagram: z.string().max(1500).optional(),
    hintsShown: z.number().int().min(0).max(10).optional(),
  }),
  attempts: z
    .array(
      z.object({
        answer: z.string().max(500),
        correct: z.boolean(),
        note: z.string().max(500).optional(),
      }),
    )
    .max(5),
  /** Only used when shareProgress === true. */
  mastery: z.object({ skill: z.number().min(0).max(1) }).optional(),
});

export type TutorRequest = z.infer<typeof tutorRequestSchema>;

export const tutorResponseSchema = z.object({
  messages: z.array(z.string().min(1)).min(1),
  source: z.literal("ai"),
});
