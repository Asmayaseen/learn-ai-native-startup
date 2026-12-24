import { describe, it, expect } from "vitest";
import { QboSandboxAdapter } from "../../src/dsor/qbo-adapter.js";

describe("Step 45 — External QBO DSoR Adapter Isolation & OUTCOME_UNKNOWN", () => {
  it("QBO-01: keeps OAuth tokens isolated per company and handles timeout as OUTCOME_UNKNOWN", () => {
    const qbo = new QboSandboxAdapter();
    qbo.connectCompany("shop-a", "realm-A");
    qbo.connectCompany("shop-b", "realm-B");

    expect(qbo.getTokenForCompany("shop-a").tokenKey).toBe("org:shop-a:qbo");
    expect(qbo.getTokenForCompany("shop-b").tokenKey).toBe("org:shop-b:qbo");

    const timeoutRes = qbo.postJournalDraft("shop-a", "k-timeout", { simulateTimeout: true });
    expect(timeoutRes.status).toBe("OUTCOME_UNKNOWN");
    expect(qbo.reconcileOutcome("shop-a", "k-timeout")).toBe("NEEDS_HUMAN");

    const ok1 = qbo.postJournalDraft("shop-a", "k-ok-1");
    const ok2 = qbo.postJournalDraft("shop-a", "k-ok-1");
    expect(ok1.status).toBe("POSTED");
    expect(ok2.status).toBe("ALREADY_POSTED");
    expect(() => qbo.postJournalDraft("shop-c", "k-c")).toThrow("QBO_NOT_CONNECTED");
  });
});