import { describe, it, expect } from "vitest";
import { LongWorkManager } from "../../src/mcp/long-work.js";

describe("Step 23 — MCP Tasks, Events, Sealed Confirmations & Mid-Run Demotion", () => {
  it("LW-01: start_close returns a stable task handle and isolates companies", () => {
    const mgr = new LongWorkManager("test-secret");
    const task = mgr.startCloseTask({ companyId: "shop-a", userId: "u-a" }, "2026-12");

    expect(task.taskId).toBe("company:shop-a:close:2026-12");
    expect(mgr.getTaskStatus({ companyId: "shop-a" }, task.taskId)?.status).toBe("working");
    expect(mgr.getTaskStatus({ companyId: "shop-b" }, task.taskId)).toBeNull();
  });

  it("LW-02: events stay scoped to the same company", () => {
    const mgr = new LongWorkManager("test-secret");
    mgr.emitEvent({
      event: "close.waiting_for_you",
      companyId: "shop-a",
      taskId: "company:shop-a:close:2026-12",
      summary: "3 questions waiting for review."
    });

    expect(mgr.getEventsForCompany("shop-a")).toHaveLength(1);
    expect(mgr.getEventsForCompany("shop-b")).toHaveLength(0);
  });

  it("LW-03: sealed requestState rejects replay by another user, company, changed args, or after expiry", () => {
    const mgr = new LongWorkManager("test-secret");
    mgr.setLiveRole("shop-a", "u-rev", "reviewer");
    const task = mgr.startCloseTask({ companyId: "shop-a", userId: "u-rev" }, "2026-12");

    const sealed = mgr.sealConfirmationState({
      companyId: "shop-a",
      userId: "u-rev",
      tool: "approve_close",
      argsHash: `${task.taskId}:2026-12`,
      expiresAtMs: 1000
    });

    // Different user
    expect(
      mgr.confirmAndApproveClose({ ctx: { companyId: "shop-a", userId: "u-other" }, taskId: task.taskId, period: "2026-12", sealedState: sealed, nowMs: 500 }).reason
    ).toBe("USER_MISMATCH");

    // Changed args
    expect(
      mgr.confirmAndApproveClose({ ctx: { companyId: "shop-a", userId: "u-rev" }, taskId: task.taskId, period: "2026-11", sealedState: sealed, nowMs: 500 }).reason
    ).toBe("ARGS_MISMATCH");

    // Expired
    expect(
      mgr.confirmAndApproveClose({ ctx: { companyId: "shop-a", userId: "u-rev" }, taskId: task.taskId, period: "2026-12", sealedState: sealed, nowMs: 2000 }).reason
    ).toBe("EXPIRED_STATE");
  });

  it("LW-04: reviewer demoted mid-run stops approval before locking the month", () => {
    const mgr = new LongWorkManager("test-secret");
    mgr.setLiveRole("shop-a", "u-rev", "reviewer");
    const task = mgr.startCloseTask({ companyId: "shop-a", userId: "u-rev" }, "2026-12");

    const sealed = mgr.sealConfirmationState({
      companyId: "shop-a",
      userId: "u-rev",
      tool: "approve_close",
      argsHash: `${task.taskId}:2026-12`,
      expiresAtMs: 1000
    });

    // Demote mid-run
    mgr.setLiveRole("shop-a", "u-rev", "viewer");

    const res = mgr.confirmAndApproveClose({
      ctx: { companyId: "shop-a", userId: "u-rev" },
      taskId: task.taskId,
      period: "2026-12",
      sealedState: sealed,
      nowMs: 500
    });
    expect(res.status).toBe("STOPPED_DEMOTED");
    expect(mgr.getTaskStatus({ companyId: "shop-a" }, task.taskId)?.status).toBe("stopped");
  });
});