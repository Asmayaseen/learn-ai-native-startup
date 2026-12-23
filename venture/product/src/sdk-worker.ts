import type { WorkerResponse } from "./pi-worker.js";

const SYNTHETIC_SUPPLIES = new Map<string, number>([
  ["shop-a", 7250],
  ["shop-b", 4100]
]);

// No durable turn persistence added (fair baseline comparison)
export function runSdkWorker(
  question: string,
  shopId: string,
  _operationId: string,
  simulateCrashAfterTool = false
): WorkerResponse {
  const lower = question.toLowerCase();
  if (!lower.includes("supplies") && !lower.includes("spend")) {
    return {
      status: "refused",
      answer: "Out of scope: I can only answer questions about supplies spend from your records.",
      toolCallsExecuted: 0,
      resumedFromCheckpoint: false
    };
  }

  const total = SYNTHETIC_SUPPLIES.get(shopId) ?? 0;
  if (simulateCrashAfterTool) {
    throw new Error("SIMULATED_CRASH_AFTER_TOOL_CALL");
  }

  return {
    status: "completed",
    answer: `Shop ${shopId} spent ${total} on supplies last month.`,
    toolCallsExecuted: 1,
    resumedFromCheckpoint: false
  };
}