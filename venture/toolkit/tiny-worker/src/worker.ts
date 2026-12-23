export interface Category {
  code: string;
  name: string;
  description: string;
}

export interface ModelMessage {
  role: "user" | "assistant" | "tool";
  content: string;
  toolName?: string;
}

export interface ModelResponse {
  stopReason: "tool_use" | "end_turn";
  text?: string;
  toolCall?: { name: string; input: Record<string, string> };
  usage: { inputTokens: number; outputTokens: number };
}

export interface TraceEntry {
  turn: number;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  stopReason: string;
  toolRequested: string | null;
  durationMs: number;
}

export interface RunResult {
  finalAnswer: string | null;
  stoppedBecause: "end_turn" | "turn_cap" | "dollar_cap";
  turns: number;
  totalCostUsd: number;
  trace: TraceEntry[];
}

// Made-up bakery chart of accounts for Ledger Desk
export function lookupCategories(): Category[] {
  return [
    { code: "5100", name: "Raw Materials & Ingredients", description: "Flour, sugar, butter, yeast, and baking supplies" },
    { code: "5200", name: "Packaging Supplies", description: "Boxes, bags, labels, and takeaway containers" },
    { code: "6100", name: "Rent & Utilities", description: "Shop rent, electricity, gas, and water bills" },
    { code: "6200", name: "Salaries & Wages", description: "Staff payroll and daily bakery wages" }
  ];
}

// Approximate pricing helper ($3 / 1M input, $15 / 1M output)
export function calculateCostUsd(inputTokens: number, outputTokens: number): number {
  return (inputTokens * 3 + outputTokens * 15) / 1_000_000;
}

export async function runWorker(
  task: string,
  callModel: (messages: ModelMessage[], turn: number) => Promise<ModelResponse>,
  options: { maxTurns?: number; maxCostUsd?: number } = {}
): Promise<RunResult> {
  const maxTurns = options.maxTurns ?? 5;
  const maxCostUsd = options.maxCostUsd ?? 0.05;

  const messages: ModelMessage[] = [{ role: "user", content: task }];
  const trace: TraceEntry[] = [];
  let totalCostUsd = 0;

  for (let turn = 1; turn <= maxTurns; turn++) {
    const start = Date.now();
    const response = await callModel(messages, turn);
    const costUsd = calculateCostUsd(response.usage.inputTokens, response.usage.outputTokens);
    totalCostUsd += costUsd;

    trace.push({
      turn,
      inputTokens: response.usage.inputTokens,
      outputTokens: response.usage.outputTokens,
      costUsd: Number(costUsd.toFixed(6)),
      stopReason: response.stopReason,
      toolRequested: response.toolCall?.name ?? null,
      durationMs: Date.now() - start
    });

    if (totalCostUsd >= maxCostUsd) {
      return {
        finalAnswer: response.text ?? null,
        stoppedBecause: "dollar_cap",
        turns: turn,
        totalCostUsd: Number(totalCostUsd.toFixed(6)),
        trace
      };
    }

    if (response.stopReason === "tool_use" && response.toolCall?.name === "lookupCategories") {
      const categories = lookupCategories();
      messages.push({
        role: "tool",
        toolName: "lookupCategories",
        content: JSON.stringify(categories)
      });
      continue;
    }

    return {
      finalAnswer: response.text ?? null,
      stoppedBecause: "end_turn",
      turns: turn,
      totalCostUsd: Number(totalCostUsd.toFixed(6)),
      trace
    };
  }

  return {
    finalAnswer: null,
    stoppedBecause: "turn_cap",
    turns: maxTurns,
    totalCostUsd: Number(totalCostUsd.toFixed(6)),
    trace
  };
}
