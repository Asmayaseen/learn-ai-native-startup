export interface JobCostInput {
  companyId: string;
  workerId: string;
  revenueUsd: number;
  modelCostUsd: number;
  runtimeCostUsd: number;
  privacyContainerCostUsd: number;
  reviewMinutes: number;
  reviewerHourlyRateUsd: number;
}

export interface ContributionSummary {
  revenueUsd: number;
  directCostUsd: number;
  contributionI: number;
  platformOverheadUsd: number;
  contributionII: number;
}

export function round2(n: number): number {
  return Number(n.toFixed(2));
}

export function computeContribution(
  jobs: JobCostInput[],
  platformOverheadUsd: number
): ContributionSummary {
  const revenueUsd = jobs.reduce((s, j) => s + j.revenueUsd, 0);
  const directCostUsd = jobs.reduce(
    (s, j) =>
      s +
      j.modelCostUsd +
      j.runtimeCostUsd +
      j.privacyContainerCostUsd +
      (j.reviewMinutes / 60) * j.reviewerHourlyRateUsd,
    0
  );
  const contributionI = revenueUsd - directCostUsd;
  const contributionII = contributionI - platformOverheadUsd;

  return {
    revenueUsd: round2(revenueUsd),
    directCostUsd: round2(directCostUsd),
    contributionI: round2(contributionI),
    platformOverheadUsd: round2(platformOverheadUsd),
    contributionII: round2(contributionII)
  };
}

// Price floor to achieve target gross margin (e.g., 0.50 or 0.70)
export function calculatePriceFloor(directCostUsd: number, targetMargin: number): number {
  if (targetMargin <= 0 || targetMargin >= 1) {
    throw new Error("TARGET_MARGIN_OUT_OF_RANGE");
  }
  return round2(directCostUsd / (1 - targetMargin));
}