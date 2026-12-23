import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { BillingService } from "../../src/billing/billing.js";

describe("Step 40 — Plugin Free Door & Server-Side Paid Check", () => {
  it("PLG-01: plugin.json is versioned and carries no paid rules or secrets", () => {
    const raw = readFileSync("../plugin/plugin.json", "utf8");
    const manifest = JSON.parse(raw);
    expect(manifest.version).toBe("1.0.0");
    expect(manifest.mcpServers["ledger-desk"].url).toContain("/mcp");
    expect(raw).not.toMatch(/\bsk-[a-zA-Z0-9]{10,}/);
  });

  it("PLG-02: unpaid company calling plugin commands gets no paid work and receives external payment URL", () => {
    const billing = new BillingService();
    expect(() => billing.assertCanStartWork("shop-unpaid-plugin")).toThrow("PAYMENT_REQUIRED");
    expect(() => billing.assertCanStartWork("shop-unpaid-plugin")).toThrow("https://billing.ledgerdesk.example/pay");

    billing.setSubscription({ companyId: "shop-paid-plugin", plan: "starter", active: true, monthlyIncludedCloses: 1 });
    expect(() => billing.assertCanStartWork("shop-paid-plugin")).not.toThrow();
  });
});