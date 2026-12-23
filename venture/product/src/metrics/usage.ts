export interface UsageRow {
  companyId: string;
  jobId: string;
  correlationId: string; // Follows job across Worker, Workflow, MCP & logs
  kindOfWork: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
  costUsd: number;
  reviewMinutes: number;
  outcome: "ACCEPTED_AS_IS" | "CORRECTED";
  cohortWeek: string;
}

export interface WeeklyReport {
  activeCompanies: number;
  totalJobs: number;
  averageCostPerJobUsd: number;
  verifiedAutonomyRatePercent: number;
  cohorts: Record<string, number>;
}

export class UsageTracker {
  private rows: UsageRow[] = [];

  recordUsage(row: UsageRow) {
    this.rows.push(row);
  }

  // Enforces tenant isolation (mirrors FORCED RLS in Neon)
  getRowsForCompany(companyId: string): UsageRow[] {
    return this.rows.filter((r) => r.companyId === companyId);
  }

  buildWeeklyReport(): WeeklyReport {
    const activeCompanies = new Set(this.rows.map((r) => r.companyId)).size;
    const totalJobs = this.rows.length;
    const totalCost = this.rows.reduce((sum, r) => sum + r.costUsd, 0);
    const acceptedAsIs = this.rows.filter((r) => r.outcome === "ACCEPTED_AS_IS").length;

    const cohorts: Record<string, number> = {};
    for (const r of this.rows) {
      cohorts[r.cohortWeek] = (cohorts[r.cohortWeek] ?? 0) + 1;
    }

    return {
      activeCompanies,
      totalJobs,
      averageCostPerJobUsd: totalJobs > 0 ? Number((totalCost / totalJobs).toFixed(4)) : 0,
      verifiedAutonomyRatePercent: totalJobs > 0 ? Number(((acceptedAsIs / totalJobs) * 100).toFixed(1)) : 0,
      cohorts
    };
  }
}