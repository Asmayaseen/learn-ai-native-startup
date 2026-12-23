import { describe, it, expect } from "vitest";
import { UsageTracker } from "../../src/metrics/usage.js";

describe("Step 25 — Usage Rows, Correlation IDs & Weekly Report", () => {
  it("MET-01: records usage with correlationId and isolates companies", () => {
    const tracker = new UsageTracker();
    tracker.recordUsage({
      companyId: "shop-a",
      jobId: "job-1",
      correlationId: "corr-001",
      kindOfWork: "categorize",
      model: "frontier",
      inputTokens: 450,
      outputTokens: 40,
      costUsd: 0.002,
      reviewMinutes: 10,
      outcome: "ACCEPTED_AS_IS",
      cohortWeek: "2026-W52"
    });
    tracker.recordUsage({
      companyId: "shop-b",
      jobId: "job-2",
      correlationId: "corr-002",
      kindOfWork: "categorize",
      model: "frontier",
      inputTokens: 500,
      outputTokens: 50,
      costUsd: 0.0023,
      reviewMinutes: 20,
      outcome: "CORRECTED",
      cohortWeek: "2026-W52"
    });

    expect(tracker.getRowsForCompany("shop-a")).toHaveLength(1);
    expect(tracker.getRowsForCompany("shop-a")[0].correlationId).toBe("corr-001");
    expect(tracker.getRowsForCompany("shop-b")).toHaveLength(1);
  });

  it("MET-02: weekly report computes verified autonomy rate and cost per job accurately", () => {
    const tracker = new UsageTracker();
    tracker.recordUsage({
      companyId: "shop-a",
      jobId: "j1",
      correlationId: "c1",
      kindOfWork: "monthly_close",
      model: "frontier",
      inputTokens: 1000,
      outputTokens: 200,
      costUsd: 0.5,
      reviewMinutes: 15,
      outcome: "ACCEPTED_AS_IS",
      cohortWeek: "2026-W52"
    });
    tracker.recordUsage({
      companyId: "shop-a",
      jobId: "j2",
      correlationId: "c2",
      kindOfWork: "monthly_close",
      model: "frontier",
      inputTokens: 1000,
      outputTokens: 200,
      costUsd: 0.5,
      reviewMinutes: 30,
      outcome: "CORRECTED",
      cohortWeek: "2026-W52"
    });

    const report = tracker.buildWeeklyReport();
    expect(report.activeCompanies).toBe(1);
    expect(report.totalJobs).toBe(2);
    expect(report.averageCostPerJobUsd).toBe(0.5);
    expect(report.verifiedAutonomyRatePercent).toBe(50);
  });
});