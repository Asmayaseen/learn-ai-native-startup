export interface WeeklyBriefInput {
  weekLabel: string;
  activeCompanies: number;
  closesCompletedOnTime: number;
  totalCloses: number;
  openExceptions: number;
  avgCostPerCloseUsd: number;
  newChannelCustomers: number;
  previousWeekAvgCostUsd: number;
}

export interface WeeklyBrief {
  weekLabel: string;
  headline: string;
  onTimeRatePercent: number;
  costDeltaPercent: number;
  alerts: string[];
  summaryText: string;
}

// Aggregated metrics brief — zero customer names or PII
export function generateWeeklyBrief(input: WeeklyBriefInput): WeeklyBrief {
  const onTimeRatePercent =
    input.totalCloses > 0
      ? Number(((input.closesCompletedOnTime / input.totalCloses) * 100).toFixed(1))
      : 0;

  const costDeltaPercent =
    input.previousWeekAvgCostUsd > 0
      ? Number(
          (((input.avgCostPerCloseUsd - input.previousWeekAvgCostUsd) / input.previousWeekAvgCostUsd) * 100).toFixed(1)
        )
      : 0;

  const alerts: string[] = [];
  if (input.totalCloses > 0 && onTimeRatePercent < 90) {
    alerts.push("ALERT: On-time close rate below 90% threshold.");
  }
  if (costDeltaPercent > 50) {
    alerts.push("ALERT: Average cost per close jumped more than 50%.");
  }

  const headline =
    alerts.length > 0
      ? alerts[0]
      : `Week ${input.weekLabel}: ${onTimeRatePercent}% on-time closes, $${input.avgCostPerCloseUsd.toFixed(2)} avg cost.`;

  const summaryText = [
    `# Weekly Brief — ${input.weekLabel}`,
    `- Active companies: ${input.activeCompanies}`,
    `- On-time closes: ${input.closesCompletedOnTime}/${input.totalCloses} (${onTimeRatePercent}%)`,
    `- Open exceptions: ${input.openExceptions}`,
    `- Avg cost/close: $${input.avgCostPerCloseUsd.toFixed(2)} (${costDeltaPercent >= 0 ? "+" : ""}${costDeltaPercent}% WoW)`,
    `- New channel customers: ${input.newChannelCustomers}`
  ].join("\n");

  return {
    weekLabel: input.weekLabel,
    headline,
    onTimeRatePercent,
    costDeltaPercent,
    alerts,
    summaryText
  };
}