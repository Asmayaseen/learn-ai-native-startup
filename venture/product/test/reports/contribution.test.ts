import { describe, it, expect } from "vitest";
import { computeContribution, calculatePriceFloor } from "../../reports/contribution.js";
import { runSensitivity } from "../../reports/sensitivity.js";

describe("Step 36 — Contribution I & II, Price Floors & Sensitivity", () => {
  it("ECON-01: computes Contribution I and Contribution II accurately", () => {
    const res = computeContribution(
      [
        {
          companyId: "shop-a",
          workerId: "close-worker",
          revenueUsd: 50,
          modelCostUsd: 0.49,
          runtimeCostUsd: 0.18,
          privacyContainerCostUsd: 0.15,
          reviewMinutes: 30,
          reviewerHourlyRateUsd: 25 // $12.50 review cost
        }
      ],
      2.0
    );

    expect(res.directCostUsd).toBe(13.32);
    expect(res.contributionI).toBe(36.68);
    expect(res.contributionII).toBe(34.68);
  });

  it("ECON-02: calculates 50% and 70% margin price floors", () => {
    expect(calculatePriceFloor(13.32, 0.5)).toBe(26.64);
    expect(calculatePriceFloor(13.32, 0.7)).toBe(44.4);
  });

  it("ECON-03: sensitivity shows review minutes dominate contribution swings", () => {
    const base = {
      companyId: "shop-a",
      workerId: "close-worker",
      revenueUsd: 50,
      modelCostUsd: 0.5,
      runtimeCostUsd: 0.2,
      privacyContainerCostUsd: 0.15,
      reviewMinutes: 30,
      reviewerHourlyRateUsd: 25
    };

    const doubledReview = runSensitivity(base, 2, { reviewMultiplier: 2, modelMultiplier: 1, contextMultiplier: 1 });
    const doubledModel = runSensitivity(base, 2, { reviewMultiplier: 1, modelMultiplier: 2, contextMultiplier: 1 });

    expect(doubledReview.contributionII).toBeLessThan(doubledModel.contributionII);
  });
});