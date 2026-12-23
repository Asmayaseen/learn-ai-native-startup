// Pricing snapshot recorded 2026-12-23 (USD per 1M tokens)
export const MODEL_PRICES = {
  frontier: {
    name: "claude-sonnet-4-5",
    inputPerMillion: 3.0,
    outputPerMillion: 15.0
  },
  economy: {
    name: "claude-haiku-4-5",
    inputPerMillion: 0.8,
    outputPerMillion: 4.0
  }
} as const;

export function estimateCostUsd(
  model: keyof typeof MODEL_PRICES,
  inputTokens: number,
  outputTokens: number
): number {
  const rate = MODEL_PRICES[model];
  return (inputTokens * rate.inputPerMillion + outputTokens * rate.outputPerMillion) / 1_000_000;
}