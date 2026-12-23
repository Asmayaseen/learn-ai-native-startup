export type EvidenceLabel = "measured" | "quoted" | "guessed";

export interface WorkItem {
  name: string;
  itemsPerJob: number;
  inputTokensPerItem: number;
  outputTokensPerItem: number;
  model: "frontier" | "economy";
  label: EvidenceLabel;
}

export interface JobAssumptions {
  workItems: WorkItem[];
  runtimeCostPerJobUsd: number;
  runtimeLabel: EvidenceLabel;
  reviewMinutesPerJob: number;
  reviewerHourlyRateUsd: number;
  reviewLabel: EvidenceLabel;
}

export interface JobEconomics {
  modelCostUsd: number;
  runtimeCostUsd: number;
  reviewCostUsd: number;
  totalCostUsd: number;
  pricePerJobUsd: number;
  contributionIUsd: number;
  marginPercent: number;
}

// Published pricing snapshot dated 2026-12-23 (USD per 1M tokens)
export const MODEL_PRICES = {
  frontier: { inputPerMillion: 3.0, outputPerMillion: 15.0 },
  economy: { inputPerMillion: 0.8, outputPerMillion: 4.0 }
} as const;

export const DEFAULT_JOB_ASSUMPTIONS: JobAssumptions = {
  workItems: [
    { name: "Categorize transactions", itemsPerJob: 200, inputTokensPerItem: 450, outputTokensPerItem: 40, model: "frontier", label: "measured" },
    { name: "Resolve ambiguous bank lines", itemsPerJob: 20, inputTokensPerItem: 600, outputTokensPerItem: 60, model: "frontier", label: "guessed" },
    { name: "Draft exception follow-ups", itemsPerJob: 15, inputTokensPerItem: 300, outputTokensPerItem: 80, model: "economy", label: "guessed" },
    { name: "Prepare month-end close summary", itemsPerJob: 1, inputTokensPerItem: 4000, outputTokensPerItem: 800, model: "frontier", label: "guessed" }
  ],
  runtimeCostPerJobUsd: 0.25,
  runtimeLabel: "guessed",
  reviewMinutesPerJob: 30,
  reviewerHourlyRateUsd: 25,
  reviewLabel: "guessed"
};

export function calculateJobEconomics(
  assumptions: JobAssumptions,
  pricePerJobUsd: number
): JobEconomics {
  const modelCostUsd = assumptions.workItems.reduce((sum, item) => {
    const rate = MODEL_PRICES[item.model];
    const inCost = (item.itemsPerJob * item.inputTokensPerItem * rate.inputPerMillion) / 1_000_000;
    const outCost = (item.itemsPerJob * item.outputTokensPerItem * rate.outputPerMillion) / 1_000_000;
    return sum + inCost + outCost;
  }, 0);

  const runtimeCostUsd = assumptions.runtimeCostPerJobUsd;
  const reviewCostUsd = (assumptions.reviewMinutesPerJob / 60) * assumptions.reviewerHourlyRateUsd;
  const totalCostUsd = modelCostUsd + runtimeCostUsd + reviewCostUsd;
  const contributionIUsd = pricePerJobUsd - totalCostUsd;
  const marginPercent = pricePerJobUsd > 0 ? (contributionIUsd / pricePerJobUsd) * 100 : 0;

  return {
    modelCostUsd: Number(modelCostUsd.toFixed(4)),
    runtimeCostUsd: Number(runtimeCostUsd.toFixed(4)),
    reviewCostUsd: Number(reviewCostUsd.toFixed(4)),
    totalCostUsd: Number(totalCostUsd.toFixed(4)),
    pricePerJobUsd,
    contributionIUsd: Number(contributionIUsd.toFixed(4)),
    marginPercent: Number(marginPercent.toFixed(1))
  };
}