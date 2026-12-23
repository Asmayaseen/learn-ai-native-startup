import { describe, it, expect } from "vitest";
import { GenerativeDashboardService } from "../../src/screens/dashboard.js";

describe("Step 38 — Approved-Parts Generative UI Dashboard Tests", () => {
  const setup = () => {
    const svc = new GenerativeDashboardService();
    svc.seedCompanyData("shop-a", {
      close_status_overview: "2026-12: waiting_for_review (3 open)",
      spend_comparison: "Flour: Nov 4,000 vs Dec 5,250",
      monthly_trend: "Oct 12,000 -> Nov 13,500 -> Dec 14,100",
      open_questions_list: "<script>alert(1)</script>3 items awaiting owner",
      period_total: "5,250.00 PKR"
    });
    svc.seedCompanyData("shop-b", {
      close_status_overview: "SECRET SHOP B",
      spend_comparison: "SECRET SHOP B",
      monthly_trend: "SECRET SHOP B",
      open_questions_list: "SECRET SHOP B",
      period_total: "99,999.00 PKR"
    });
    return svc;
  };

  it("GEN-01: refuses unapproved part names and unapproved data queries", () => {
    const svc = setup();
    expect(() =>
      svc.showDashboard({ companyId: "shop-a", userId: "u-a", role: "owner" }, [
        { part: "custom_html_widget", query: "period_total", title: "Bad" }
      ])
    ).toThrow("UNAPPROVED_PART");

    expect(() =>
      svc.showDashboard({ companyId: "shop-a", userId: "u-a", role: "owner" }, [
        { part: "single_figure", query: "select * from shop_b", title: "Bad" }
      ])
    ).toThrow("UNAPPROVED_QUERY");
  });

  it("GEN-02: fetches server data per company, escapes HTML, links to Step 22/23, and returns text answer", () => {
    const svc = setup();
    const res = svc.showDashboard({ companyId: "shop-a", userId: "u-a", role: "owner" }, [
      { part: "status_board", query: "close_status_overview", title: "Close Status" },
      { part: "action_list", query: "open_questions_list", title: "Open Items" }
    ]);

    expect(res.companyId).toBe("shop-a");
    expect(res.blocks[0].linkTo).toBe("mcp://tasks/get_job_status");
    expect(res.blocks[1].linkTo).toBe("ui://ledger-desk/review-open-questions");
    expect(res.blocks[1].valueSummary).not.toContain("<script>");
    expect(res.blocks[1].ariaLabel).toBe("action_list: Open Items");
    expect(res.textAnswer).not.toContain("SECRET SHOP B");
    expect(res.textAnswer).toContain("waiting_for_review");
  });
});