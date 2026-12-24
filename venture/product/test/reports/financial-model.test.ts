import { describe, it, expect } from "vitest";
import {
  calculateBreakEvenShops,
  calculateRunwayMonths,
  runTwelveMonthModel,
  calculateFounderShareAfterRounds
} from "../../reports/financial-model.js";

describe("Step 49 — 12-Month Financial Model, Break-Even, Runway & Dilution", () => {
  it("FIN-01: calculates break-even shop count and runway accurately", () => {
    // Fixed $1,500/mo, price $49, direct cost $13.32 -> contribution $35.68/shop -> ceil(42.04) = 43 shops
    expect(calculateBreakEvenShops(1500, 49, 13.32)).toBe(43);
    expect(calculateRunwayMonths(18000, 1500)).toBe(12);
    expect(calculateRunwayMonths(18000, 0)).toBe(Infinity);
  });

  it("FIN-02: projects monthly cash and ending balance across three earning routes", () => {
    const rows = runTwelveMonthModel(10000, [
      {
        month: 1,
        activeShops: 10,
        pricePerShopUsd: 49,
        directCostPerShopUsd: 13.32,
        servicesRevenueUsd: 200,
        trainingRevenueUsd: 0,
        fixedCostsUsd: 1500
      }
    ]);

    expect(rows[0].recurringRevenueUsd).toBe(490);
    expect(rows[0].totalRevenueUsd).toBe(690);
    expect(rows[0].contributionI).toBe(556.8);
    expect(rows[0].netCashFlowUsd).toBe(-943.2);
    expect(rows[0].endingCashUsd).toBe(9056.8);
  });

  it("FIN-03: computes sequential dilution correctly across 3 rounds", () => {
    // 100% -> -20% (Round 1) = 80% -> -25% (Round 2) = 60% -> -15% (Round 3) = 51%
    const shares = calculateFounderShareAfterRounds(100, [0.2, 0.25, 0.15]);
    expect(shares).toEqual([80, 60, 51]);
  });
});