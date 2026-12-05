/**
 * Client helper: uses the server AI route only when the student enabled it AND
 * consented, sends the minimum data, and silently falls back to the
 * deterministic tutor on any failure (including 501 not-configured).
 */
import type { Settings } from "@/lib/store/types";
import { responseToText } from "@/lib/exams/format";
import { describeDiagram } from "./diagram";
import { tutorRespond, type TutorOptions } from "./respond";
import { AI_ACTIONS, tutorResponseSchema, type TutorRequest } from "./schema";
import type { TutorAction, TutorContext, TutorReply } from "./types";
import { getSkill } from "@/lib/curriculum";

export interface AskTutorInput {
  action: TutorAction;
  ctx: TutorContext;
  settings: Pick<Settings, "tutor">;
  /** Injected for tests. */
  fetchImpl?: typeof fetch;
  endpoint?: string;
  tutorOptions?: TutorOptions;
}

export function shouldUseAi(action: TutorAction, settings: Pick<Settings, "tutor">): boolean {
  return (
    settings.tutor.aiEnabled &&
    settings.tutor.consent &&
    (AI_ACTIONS as readonly string[]).includes(action)
  );
}

/** The minimum payload the AI route receives. Never includes the answer or solution. */
export function buildAiRequest(action: TutorAction, ctx: TutorContext, settings: Pick<Settings, "tutor">): TutorRequest {
  const q = ctx.question;
  const attempts = (ctx.attempts ?? []).slice(-5).map((a) => ({
    answer: responseToText(q, a.response).slice(0, 500),
    correct: a.result.correct,
    note: (a.result.formIssue ?? a.result.parseError)?.slice(0, 500),
  }));
  const req: TutorRequest = {
    action: action as TutorRequest["action"],
    consent: true,
    question: {
      prompt: q.prompt.slice(0, 4000),
      answerKind: q.answer.kind,
      skillName: getSkill(q.skillId)?.name,
      diagram: q.diagram ? describeDiagram(q.diagram).summary : undefined,
      hintsShown: ctx.hintsShown,
    },
    attempts,
  };
  if (settings.tutor.shareProgress && ctx.mastery?.skill != null) {
    req.shareProgress = true;
    req.mastery = { skill: ctx.mastery.skill };
  }
  return req;
}

export async function askTutor(input: AskTutorInput): Promise<TutorReply> {
  const { action, ctx, settings } = input;
  const fallback = () => tutorRespond(action, ctx, input.tutorOptions);
  if (!shouldUseAi(action, settings)) return fallback();
  try {
    const doFetch = input.fetchImpl ?? fetch;
    const res = await doFetch(input.endpoint ?? "/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildAiRequest(action, ctx, settings)),
    });
    if (!res.ok) return fallback();
    const parsed = tutorResponseSchema.safeParse(await res.json());
    if (!parsed.success) return fallback();
    return { messages: parsed.data.messages, source: "ai" };
  } catch {
    return fallback();
  }
}
