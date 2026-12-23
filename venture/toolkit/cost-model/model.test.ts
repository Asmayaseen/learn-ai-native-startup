import { describe, it, expect } from "vitest";
import { calculateJobEconomics, DEFAULT_JOB_ASSUMPTIONS } from "./model.js";

describe("Ledger Desk cost model", () => {
  it("1. total job cost equals sum of model, runtime, and review costs", () => {
    const res = calculateJobEconomics(DEFAULT_JOB_ASSUMPTIONS, 50);
    const expectedSum = Number((res.modelCostUsd + res.runtimeCostUsd + res.reviewCostUsd).toFixed(4));
    expect(Number(res.totalCostUsd.toFixed(4))).toBe(expectedSum);
    expect(Number(res.contributionIUsd.toFixed(4))).toBe(Number((50 - res.totalCostUsd).toFixed(4)));
  });

  it("2. returns negative Contribution I when price is below cost", () => {
    const res = calculateJobEconomics(DEFAULT_JOB_ASSUMPTIONS, 5);
    expect(res.contributionIUsd).toBeLessThan(0);
  });

  it("3. doubling review minutes only changes review cost, not model or runtime", () => {
    const base = calculateJobEconomics(DEFAULT_JOB_ASSUMPTIONS, 50);
    const doubled = calculateJobEconomics(
      { ...DEFAULT_JOB_ASSUMPTIONS, reviewMinutesPerJob: DEFAULT_JOB_ASSUMPTIONS.reviewMinutesPerJob * 2 },
      50
    );

    expect(doubled.modelCostUsd).toBe(base.modelCostUsd);
    expect(doubled.runtimeCostUsd).toBe(base.runtimeCostUsd);
    expect(doubled.reviewCostUsd).toBeCloseTo(base.reviewCostUsd * 2, 4);
    expect(doubled.totalCostUsd).toBeGreaterThan(base.totalCostUsd);
  });
});