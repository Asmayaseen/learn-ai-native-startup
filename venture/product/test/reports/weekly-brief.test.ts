import { describe, it, expect } from "vitest";
import { generateWeeklyBrief } from "../../reports/weekly-brief.js";

describe("Step 42 — Automated Weekly Metrics Brief", () => {
  it("OPS-01: generates aggregated brief with no customer names and triggers threshold alerts", () => {
    const brief = generateWeeklyBrief({
      weekLabel: "2026-W52",
      activeCompanies: 5,
      closesCompletedOnTime: 4,
      totalCloses: 5,
      openExceptions: 3,
      avgCostPerCloseUsd: 18,
      previousWeekAvgCostUsd: 10,
      newChannelCustomers: 1
    });

    expect(brief.onTimeRatePercent).toBe(80);
    expect(brief.costDeltaPercent).toBe(80);
    expect(brief.alerts).toHaveLength(2);
    expect(brief.summaryText).toContain("Active companies: 5");
  });
});