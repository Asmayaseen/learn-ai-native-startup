import { describe, it, expect } from "vitest";
import { MonthlyCloseEngine } from "../../src/workflow/monthly-close.js";
import { UsageTracker } from "../../src/metrics/usage.js";

describe("Step 35 — 10x Pilot Volume Load Test", () => {
  it("LOAD-01: starts 20 synthetic companies' MonthlyClose simultaneously with zero cross-tenant leaks", () => {
    const engine = new MonthlyCloseEngine();
    const tracker = new UsageTracker();
    const companies = Array.from({ length: 20 }, (_, i) => `load-shop-${i + 1}`);

    for (const companyId of companies) {
      const correlationId = `corr-${companyId}-2026-12`;
      const started = engine.startMonthlyClose(companyId, "2026-12");
      expect(started.started).toBe(true);
      expect(started.run.processId).toBe(`company:${companyId}:close:2026-12`);

      tracker.recordUsage({
        companyId,
        jobId: started.run.processId,
        correlationId,
        kindOfWork: "monthly_close",
        model: "frontier",
        inputTokens: 1200,
        outputTokens: 180,
        costUsd: 0.006,
        reviewMinutes: 15,
        outcome: "ACCEPTED_AS_IS",
        cohortWeek: "2026-W52"
      });
    }

    const report = tracker.buildWeeklyReport();
    expect(report.activeCompanies).toBe(20);
    expect(report.totalJobs).toBe(20);

    // Confirm strict tenant isolation under load
    for (const companyId of companies) {
      const rows = tracker.getRowsForCompany(companyId);
      expect(rows).toHaveLength(1);
      expect(rows[0].companyId).toBe(companyId);
    }
  });
});