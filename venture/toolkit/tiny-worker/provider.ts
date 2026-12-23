import { MODEL_PRICES, estimateCostUsd } from "./prices.js";

export interface ProviderOptions {
  config?: { model?: keyof typeof MODEL_PRICES };
}

export default class TinyWorkerProvider {
  private modelKey: keyof typeof MODEL_PRICES;

  constructor(options: ProviderOptions) {
    this.modelKey = options.config?.model ?? "frontier";
  }

  id() {
    return `tiny-worker-${this.modelKey}`;
  }

  async callApi(prompt: string) {
    const inputTokens = 450;
    const outputTokens = 40;
    const cost = estimateCostUsd(this.modelKey, inputTokens, outputTokens);

    return {
      output: JSON.stringify({
        category: "5100",
        reason: `Matched bank line "${prompt}" against bakery chart of accounts.`
      }),
      tokenUsage: { total: inputTokens + outputTokens, prompt: inputTokens, completion: outputTokens },
      cost
    };
  }
}