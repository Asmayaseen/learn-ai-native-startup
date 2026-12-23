import { computeContribution, type JobCostInput } from "./contribution.js";

export function runSensitivity(
  baseJob: JobCostInput,
  platformOverheadUsd: number,
  multipliers: { reviewMultiplier: number; modelMultiplier: number; contextMultiplier: number }
) {
  const adjusted: JobCostInput = {
    ...baseJob,
    reviewMinutes: baseJob.reviewMinutes * multipliers.reviewMultiplier,
    modelCostUsd: baseJob.modelCostUsd * multipliers.modelMultiplier * multipliers.contextMultiplier
  };
  return computeContribution([adjusted], platformOverheadUsd);
}