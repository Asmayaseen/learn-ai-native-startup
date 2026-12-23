export interface WorkerResponse {
  status: "completed" | "refused";
  answer: string;
  toolCallsExecuted: number;
  resumedFromCheckpoint: boolean;
}

const SYNTHETIC_SUPPLIES = new Map<string, number>([
  ["shop-a", 7250],
  ["shop-b", 4100]
]);

// Simulated Durable Object storage per operationId (matches Pi Durable turn persistence)
const savedCheckpoints = new Map<string, { toolResult: number; toolCallsExecuted: number }>();

export function runPiDurableWorker(
  question: string,
  shopId: string,
  operationId: string,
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

  let checkpoint = savedCheckpoints.get(operationId);
  let resumed = false;

  if (!checkpoint) {
    const total = SYNTHETIC_SUPPLIES.get(shopId) ?? 0;
    checkpoint = { toolResult: total, toolCallsExecuted: 1 };
    savedCheckpoints.set(operationId, checkpoint);

    if (simulateCrashAfterTool) {
      throw new Error("SIMULATED_CRASH_AFTER_TOOL_CALL");
    }
  } else {
    resumed = true;
  }

  return {
    status: "completed",
    answer: `Shop ${shopId} spent ${checkpoint.toolResult} on supplies last month.`,
    toolCallsExecuted: checkpoint.toolCallsExecuted,
    resumedFromCheckpoint: resumed
  };
}