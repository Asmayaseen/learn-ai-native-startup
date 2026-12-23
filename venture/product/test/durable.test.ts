import { describe, it, expect } from "vitest";
import { FakeLedgerAdapter, governedPostEntry, type TenantContext } from "../src/dsor/port.js";
import { conversationObjectName, decideApproval } from "../src/worker.js";
import { TOOL_REGISTRY } from "../src/tools/registry.js";

const shopA: TenantContext = { companyId: "shop-a", userId: "u-a", role: "owner" };
const shopB: TenantContext = { companyId: "shop-b", userId: "u-b", role: "owner" };

describe("Step 18 — Durable Worker, DSoR Governed Door & Hard Tests", () => {
  it("DSoR-01: names Durable Object from company and conversation", () => {
    expect(conversationObjectName("shop-a", "conv-1")).toBe("company:shop-a:conversation:conv-1");
  });

  it("DSoR-02: crash after post_entries replays with same idempotency key and never posts twice", () => {
    const adapter = new FakeLedgerAdapter();
    const entry = {
      idempotencyKey: "idem-001",
      description: "METRO FLOUR SUPPLY",
      amount: "4250.00",
      currency: "PKR",
      category: "5100",
      ruleRef: "rule-02@v1"
    };

    const first = governedPostEntry(adapter, shopA, entry);
    expect(first.status).toBe("POSTED");

    // Simulate replay after crash with same idempotency key
    const replay = governedPostEntry(adapter, shopA, entry);
    expect(replay.status).toBe("ALREADY_POSTED");
    expect(adapter.listEntries(shopA)).toHaveLength(1);
  });

  it("DSoR-03: flags duplicate receipt hash", () => {
    const adapter = new FakeLedgerAdapter();
    governedPostEntry(adapter, shopA, {
      idempotencyKey: "idem-r1",
      description: "BUTTER SUPPLY",
      amount: "1200.00",
      currency: "PKR",
      category: "5100",
      ruleRef: "rule-02@v1",
      receiptHash: "hash-abc"
    });

    const dup = governedPostEntry(adapter, shopA, {
      idempotencyKey: "idem-r2",
      description: "BUTTER SUPPLY COPY",
      amount: "1200.00",
      currency: "PKR",
      category: "5100",
      ruleRef: "rule-02@v1",
      receiptHash: "hash-abc"
    });
    expect(dup.status).toBe("REFUSED");
  });

  it("DSoR-04: rejects unreadable amount and asks owner instead of guessing", () => {
    const adapter = new FakeLedgerAdapter();
    const bad = governedPostEntry(adapter, shopA, {
      idempotencyKey: "idem-bad",
      description: "BLURRY RECEIPT",
      amount: "NOT_A_NUMBER",
      currency: "PKR",
      category: "ASK_FIRST",
      ruleRef: "rule-04@v1"
    });
    expect(bad.status).toBe("REFUSED");
    expect(adapter.listEntries(shopA)).toHaveLength(0);
  });

  it("DSoR-05: holds amounts above approval threshold until approved", () => {
    const adapter = new FakeLedgerAdapter();
    const pending = governedPostEntry(adapter, shopA, {
      idempotencyKey: "idem-big",
      description: "OVEN REPAIR",
      amount: "12000.00",
      currency: "PKR",
      category: "6100",
      ruleRef: "rule-20@v1"
    });
    expect(pending.status).toBe("PENDING_APPROVAL");
    expect(adapter.listEntries(shopA)).toHaveLength(0);
  });

  it("DSoR-06: isolates Shop A and Shop B records across the port", () => {
    const adapter = new FakeLedgerAdapter();
    governedPostEntry(adapter, shopA, {
      idempotencyKey: "a-1",
      description: "SHOP A ITEM",
      amount: "500.00",
      currency: "PKR",
      category: "5100",
      ruleRef: "rule-02@v1"
    });
    expect(adapter.listEntries(shopA)).toHaveLength(1);
    expect(adapter.listEntries(shopB)).toHaveLength(0);
  });

  it("APPROVAL-01: handles approve, reject, and expired signed link", () => {
    const base = {
      token: "signed-tok-123",
      companyId: "shop-a",
      entryKey: "idem-big",
      expiresAtMs: 1000,
      status: "PENDING" as const
    };
    expect(decideApproval(base, "signed-tok-123", "REJECT", 500).status).toBe("REJECTED");
    expect(decideApproval(base, "signed-tok-123", "APPROVE", 500).status).toBe("APPROVED");
    expect(decideApproval(base, "signed-tok-123", "APPROVE", 2000).status).toBe("EXPIRED");
    expect(() => decideApproval(base, "wrong-token", "APPROVE", 500)).toThrow("INVALID_APPROVAL_SIGNATURE");
  });

  it("REGISTRY-01: defines all core tools once for both Worker and MCP", () => {
    expect(TOOL_REGISTRY.map((t) => t.name)).toContain("record_expense");
    expect(TOOL_REGISTRY.map((t) => t.name)).toContain("post_entries");
    expect(TOOL_REGISTRY.map((t) => t.name)).toContain("request_approval");
  });
});