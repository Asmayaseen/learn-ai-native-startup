import { describe, it, expect } from "vitest";
import { ReviewAppService, draftObjectKey } from "../../src/screens/review-app.js";

describe("Step 22 — MCP App Review Screen Tests", () => {
  const sampleItems = [
    {
      id: "q1",
      description: "<script>alert('xss')</script>METRO FLOUR",
      amount: "4250.00",
      suggestedCategory: "5100",
      reason: "Recurring bakery supplier"
    }
  ];

  it("UI-01: returns a complete text answer behind the screen and escapes HTML/script", () => {
    const app = new ReviewAppService();
    const payload = app.buildScreenPayload(
      { companyId: "shop-a", userId: "u-owner", role: "owner" },
      "2026-12",
      sampleItems
    );

    expect(payload.uiUri).toBe("ui://ledger-desk/review-open-questions");
    expect(payload.canApprove).toBe(true);
    expect(payload.items[0].description).not.toContain("<script>");
    expect(payload.items[0].description).toContain("&lt;script&gt;");
    expect(payload.textAnswer).toContain("METRO FLOUR");
  });

  it("UI-02: hidden screen-only tool refuses viewer role on the server", () => {
    const app = new ReviewAppService();
    const res = app.saveReviewDraft(
      { companyId: "shop-a", userId: "u-viewer", role: "viewer" },
      "q1",
      "ACCEPTED"
    );
    expect(res.ok).toBe(false);
    expect(res.error).toContain("FORBIDDEN");
  });

  it("UI-03: persists half-finished review per org:user and isolates other users/companies", () => {
    const app = new ReviewAppService();
    app.saveReviewDraft({ companyId: "shop-a", userId: "u-1", role: "owner" }, "q1", "CORRECTED", "5200");

    expect(draftObjectKey("shop-a", "u-1")).toBe("org:shop-a:user:u-1");

    const ownerView = app.buildScreenPayload({ companyId: "shop-a", userId: "u-1", role: "owner" }, "2026-12", sampleItems);
    const otherUserView = app.buildScreenPayload({ companyId: "shop-a", userId: "u-2", role: "owner" }, "2026-12", sampleItems);

    expect(ownerView.items[0].decision).toBe("CORRECTED");
    expect(ownerView.items[0].correctedCategory).toBe("5200");
    expect(otherUserView.items[0].decision).toBeUndefined();
  });

  it("UI-04: enforces the 16 KB payload budget", () => {
    const app = new ReviewAppService();
    const hugeItems = Array.from({ length: 200 }, (_, i) => ({
      id: `q${i}`,
      description: "X".repeat(120),
      amount: "100.00",
      suggestedCategory: "5100",
      reason: "Y".repeat(120)
    }));

    expect(() =>
      app.buildScreenPayload({ companyId: "shop-a", userId: "u-1", role: "owner" }, "2026-12", hugeItems)
    ).toThrow("PAYLOAD_BUDGET_EXCEEDED");
  });
});