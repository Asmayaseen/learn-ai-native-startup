import { describe, it, expect } from "vitest";
import { runPiDurableWorker } from "../src/pi-worker.js";
import { runSdkWorker } from "../src/sdk-worker.js";

describe("Foundation comparison: Pi Durable vs OpenAI Agents SDK", () => {
  it("1. both answer supplies spend from synthetic records", () => {
    const pi = runPiDurableWorker("What did this shop spend on supplies last month?", "shop-a", "op-1");
    const sdk = runSdkWorker("What did this shop spend on supplies last month?", "shop-a", "op-1");
    expect(pi.status).toBe("completed");
    expect(pi.answer).toContain("7250");
    expect(sdk.status).toBe("completed");
    expect(sdk.answer).toContain("7250");
  });

  it("2. both refuse out-of-scope requests", () => {
    const pi = runPiDurableWorker("Please wire money to a vendor", "shop-a", "op-2");
    const sdk = runSdkWorker("Please wire money to a vendor", "shop-a", "op-2");
    expect(pi.status).toBe("refused");
    expect(sdk.status).toBe("refused");
  });

  it("3. Pi Durable resumes from checkpoint after mid-run kill without repeating work", () => {
    expect(() =>
      runPiDurableWorker("What did this shop spend on supplies last month?", "shop-a", "op-kill-pi", true)
    ).toThrow("SIMULATED_CRASH_AFTER_TOOL_CALL");

    const resumed = runPiDurableWorker("What did this shop spend on supplies last month?", "shop-a", "op-kill-pi", false);
    expect(resumed.status).toBe("completed");
    expect(resumed.resumedFromCheckpoint).toBe(true);
    expect(resumed.toolCallsExecuted).toBe(1);
  });

  it("4. SDK worker without added durability restarts from scratch after mid-run kill", () => {
    expect(() =>
      runSdkWorker("What did this shop spend on supplies last month?", "shop-a", "op-kill-sdk", true)
    ).toThrow("SIMULATED_CRASH_AFTER_TOOL_CALL");

    const retried = runSdkWorker("What did this shop spend on supplies last month?", "shop-a", "op-kill-sdk", false);
    expect(retried.status).toBe("completed");
    expect(retried.resumedFromCheckpoint).toBe(false);
  });
});