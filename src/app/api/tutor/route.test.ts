import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const create = vi.fn();
vi.mock("@anthropic-ai/sdk", () => {
  class APIError extends Error {}
  class RateLimitError extends APIError {}
  class Anthropic {
    static APIError = APIError;
    static RateLimitError = RateLimitError;
    beta = { messages: { create } };
  }
  return { default: Anthropic };
});

import Anthropic from "@anthropic-ai/sdk";
import { POST } from "./route";

const valid = {
  action: "hint",
  consent: true,
  question: { prompt: "Solve $2x+1=7$.", answerKind: "numeric" },
  attempts: [{ answer: "4", correct: false }],
};
const req = (body: unknown) => new Request("http://localhost/api/tutor", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) });

describe("POST /api/tutor", () => {
  const saved = process.env.ANTHROPIC_API_KEY;
  beforeEach(() => create.mockReset());
  afterEach(() => {
    if (saved === undefined) delete process.env.ANTHROPIC_API_KEY;
    else process.env.ANTHROPIC_API_KEY = saved;
  });

  it("returns 501 not-configured without an API key", async () => {
    delete process.env.ANTHROPIC_API_KEY;
    const res = await POST(req(valid));
    expect(res.status).toBe(501);
    expect(await res.json()).toEqual({ error: "not-configured" });
    expect(create).not.toHaveBeenCalled();
  });

  describe("with a key", () => {
    beforeEach(() => {
      process.env.ANTHROPIC_API_KEY = "test-key";
    });

    it("rejects bad json, missing consent and invalid bodies", async () => {
      expect((await POST(req("{nope"))).status).toBe(400);
      expect((await POST(req({ ...valid, consent: false }))).status).toBe(403);
      expect((await POST(req({ ...valid, consent: undefined }))).status).toBe(403);
      expect((await POST(req({ ...valid, action: "similar-question" }))).status).toBe(400);
      expect((await POST(req({ ...valid, question: { prompt: "", answerKind: "numeric" } }))).status).toBe(400);
      expect(create).not.toHaveBeenCalled();
    });

    it("calls the model with the documented params and returns text blocks", async () => {
      create.mockResolvedValue({ stop_reason: "end_turn", content: [{ type: "thinking", thinking: "x" }, { type: "text", text: "What does $2x$ mean?\n\nTry subtracting 1." }] });
      const res = await POST(req(valid));
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ messages: ["What does $2x$ mean?", "Try subtracting 1."], source: "ai" });
      const args = create.mock.calls[0]![0];
      expect(args).toMatchObject({ model: "claude-opus-5-5", max_tokens: 2000, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default", output_config: { effort: "low" } });
      expect(args).not.toHaveProperty("thinking");
      expect(args).not.toHaveProperty("temperature");
      expect(args).not.toHaveProperty("top_p");
      expect(JSON.stringify(args)).not.toContain("test-key");
    });

    it("only forwards mastery when shareProgress is true", async () => {
      create.mockResolvedValue({ stop_reason: "end_turn", content: [{ type: "text", text: "ok" }] });
      await POST(req({ ...valid, mastery: { skill: 0.42 } }));
      expect(JSON.stringify(create.mock.calls[0]![0])).not.toContain("42%");
      await POST(req({ ...valid, shareProgress: true, mastery: { skill: 0.42 } }));
      expect(JSON.stringify(create.mock.calls[1]![0])).toContain("42%");
    });

    it("maps refusal and SDK errors", async () => {
      create.mockResolvedValueOnce({ stop_reason: "refusal", content: [] });
      const r1 = await POST(req(valid));
      expect(r1.status).toBe(422);
      expect((await r1.json()).error).toBe("refusal");
      create.mockRejectedValueOnce(new Anthropic.RateLimitError(429, undefined, "rate limited", new Headers()));
      expect((await POST(req(valid))).status).toBe(429);
      create.mockRejectedValueOnce(new Anthropic.APIError(500, undefined, "server error", new Headers()));
      expect((await POST(req(valid))).status).toBe(502);
      create.mockRejectedValueOnce(new Error("boom"));
      expect((await POST(req(valid))).status).toBe(500);
    });
  });
});
