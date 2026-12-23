import { escapeHtml, PAYLOAD_BUDGET_BYTES } from "./review-app.js";
import type { MemberRole } from "../auth/roles.js";

export type ApprovedPartName =
  | "status_board"
  | "comparison"
  | "trend"
  | "action_list"
  | "single_figure";

export type ApprovedDataQuery =
  | "close_status_overview"
  | "spend_comparison"
  | "monthly_trend"
  | "open_questions_list"
  | "period_total";

const ALLOWED_PARTS = new Set<string>([
  "status_board",
  "comparison",
  "trend",
  "action_list",
  "single_figure"
]);

const ALLOWED_QUERIES = new Set<string>([
  "close_status_overview",
  "spend_comparison",
  "monthly_trend",
  "open_questions_list",
  "period_total"
]);

export interface DashboardBlockRequest {
  part: string;
  query: string;
  title: string;
}

export interface RenderedBlock {
  part: ApprovedPartName;
  query: ApprovedDataQuery;
  title: string;
  ariaLabel: string;
  linkTo?: string;
  valueSummary: string;
}

export interface DashboardResponse {
  uiUri: string;
  companyId: string;
  blocks: RenderedBlock[];
  textAnswer: string;
}

export class GenerativeDashboardService {
  private companySummaries = new Map<string, Record<ApprovedDataQuery, string>>();

  seedCompanyData(companyId: string, summaries: Record<ApprovedDataQuery, string>) {
    this.companySummaries.set(companyId, summaries);
  }

  // Model supplies ONLY layout (part + query enum + title). Server validates and fetches data.
  showDashboard(
    ctx: { companyId: string; userId: string; role: MemberRole },
    layout: DashboardBlockRequest[]
  ): DashboardResponse {
    const companyData = this.companySummaries.get(ctx.companyId);
    const blocks: RenderedBlock[] = [];

    for (const req of layout) {
      if (!ALLOWED_PARTS.has(req.part)) {
        throw new Error(`UNAPPROVED_PART: "${req.part}" is not in the approved parts library`);
      }
      if (!ALLOWED_QUERIES.has(req.query)) {
        throw new Error(`UNAPPROVED_QUERY: "${req.query}" is not in the fixed query enum`);
      }

      const part = req.part as ApprovedPartName;
      const query = req.query as ApprovedDataQuery;
      const safeTitle = escapeHtml(req.title);
      const rawValue = companyData?.[query] ?? "No data available for this company.";
      const safeValue = escapeHtml(rawValue);

      blocks.push({
        part,
        query,
        title: safeTitle,
        ariaLabel: `${part}: ${safeTitle}`,
        linkTo:
          part === "action_list"
            ? "ui://ledger-desk/review-open-questions"
            : part === "status_board"
              ? "mcp://tasks/get_job_status"
              : undefined,
        valueSummary: safeValue
      });
    }

    const textAnswer =
      `Dashboard for ${ctx.companyId}:\n` +
      blocks.map((b, i) => `${i + 1}. ${b.title} (${b.part}): ${b.valueSummary}`).join("\n");

    const response: DashboardResponse = {
      uiUri: "ui://ledger-desk/dashboard",
      companyId: ctx.companyId,
      blocks,
      textAnswer
    };

    const bytes = new TextEncoder().encode(JSON.stringify(response)).length;
    if (bytes > PAYLOAD_BUDGET_BYTES) {
      throw new Error(`PAYLOAD_BUDGET_EXCEEDED: ${bytes} bytes > ${PAYLOAD_BUDGET_BYTES}`);
    }

    return response;
  }
}