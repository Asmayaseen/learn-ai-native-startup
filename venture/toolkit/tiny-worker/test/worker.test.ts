import { describe, it, expect } from "vitest";
import fixture from "./fixtures/recorded-run.json" with { type: "json" };
import { runWorker, type ModelResponse } from "../src/worker.js";

describe("tiny-worker agent loop", () => {
  it("calls lookupCategories once and stops at end_turn using recorded fixture", async () => {
    const responses = fixture as ModelResponse[];
    const result = await runWorker(
      "Suggest a category for the bank line 'METRO FLOUR SUPPLY 4,250.00 DR' and say why",
      async (_messages, turn) => responses[turn - 1]
    );

    expect(result.stoppedBecause).toBe("end_turn");
    expect(result.turns).toBe(2);
    expect(result.trace[0].toolRequested).toBe("lookupCategories");
    expect(result.trace[1].toolRequested).toBeNull();
    expect(result.finalAnswer).toContain("5100");
  });

  it("stops at the turn cap when the model keeps asking for a tool", async () => {
    const result = await runWorker(
      "Confusing bank line",
      async () => ({
        stopReason: "tool_use",
        toolCall: { name: "lookupCategories", input: {} },
        usage: { inputTokens: 100, outputTokens: 20 }
      }),
      { maxTurns: 5 }
    );

    expect(result.stoppedBecause).toBe("turn_cap");
    expect(result.turns).toBe(5);
  });

  it("stops at the dollar cap when spend reaches the limit", async () => {
    const result = await runWorker(
      "Expensive loop",
      async () => ({
        stopReason: "tool_use",
        toolCall: { name: "lookupCategories", input: {} },
        usage: { inputTokens: 20000, outputTokens: 1000 }
      }),
      { maxCostUsd: 0.05 }
    );

    expect(result.stoppedBecause).toBe("dollar_cap");
    expect(result.turns).toBe(1);
  });
});
