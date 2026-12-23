import { describe, it, expect } from "vitest";
import { MonthlyCloseEngine, buildCloseProcessId } from "../src/workflow/monthly-close.js";

describe("Step 19 — Workflows, SSoR Case File, Webhooks & Coordinator", () => {
  it("WF-01: restart never starts the same company/period MonthlyClose twice", () => {
    const engine = new MonthlyCloseEngine();
    const first = engine.startMonthlyClose("shop-a", "2026-12");
    const second = engine.startMonthlyClose("shop-a", "2026-12");

    expect(first.started).toBe(true);
    expect(second.started).toBe(false);
    expect(second.run.processId).toBe(buildCloseProcessId("shop-a", "2026-12"));
  });

  it("WF-02: accepts each signed web event once and refuses bad signatures", () => {
    const engine = new MonthlyCloseEngine();
    const bad = engine.acceptWebhookEvent("shop-a", "evt-1", "bank deposit", "wrong-sig", "sec-123");
    expect(bad.accepted).toBe(false);
    expect(bad.reason).toBe("INVALID_SIGNATURE");

    const ok1 = engine.acceptWebhookEvent("shop-a", "evt-1", "bank deposit", "sec-123", "sec-123");
    const ok2 = engine.acceptWebhookEvent("shop-a", "evt-1", "bank deposit", "sec-123", "sec-123");
    expect(ok1.accepted).toBe(true);
    expect(ok2.accepted).toBe(false);
    expect(ok2.reason).toBe("DUPLICATE_EVENT_IGNORED");
  });

  it("WF-03: stop switch halts new Workflow starts", () => {
    const engine = new MonthlyCloseEngine();
    engine.setStopSwitch(true);
    expect(() => engine.startMonthlyClose("shop-a", "2026-12")).toThrow("WORKER_STOPPED_BY_SWITCH");
  });

  it("SSoR-01: append-only case file lets a fresh worker resume without chat history", () => {
    const engine = new MonthlyCloseEngine();
    const d1 = engine.appendCaseRecord({
      matterId: "m-2026-12",
      companyId: "shop-a",
      kind: "decision",
      origin: "confirmed",
      content: "Categorized flour supply as 5100",
      ksorVersions: ["rule-02@v1"],
      trueAt: "2026-12-10T10:00:00Z"
    });
    const d2 = engine.appendCaseRecord({
      matterId: "m-2026-12",
      companyId: "shop-a",
      kind: "decision",
      origin: "confirmed",
      content: "Correction: split delivery fee to 5200",
      supersedesId: d1.id,
      ksorVersions: ["rule-02@v1", "rule-12@v1"],
      trueAt: "2026-12-11T09:00:00Z"
    });

    const historyA = engine.getMatterHistory("shop-a", "m-2026-12");
    const historyB = engine.getMatterHistory("shop-b", "m-2026-12");
    expect(historyA).toHaveLength(2);
    expect(historyA[1].supersedesId).toBe(d1.id);
    expect(historyB).toHaveLength(0); // tenant isolation
  });
});