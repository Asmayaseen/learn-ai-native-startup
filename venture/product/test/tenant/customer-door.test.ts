import { describe, it, expect } from "vitest";
import { TenantResolver } from "../../src/auth/tenant.js";
import { assertRoleAllowed } from "../../src/auth/roles.js";
import { WhatsAppChannel } from "../../src/channels/whatsapp.js";

describe("Step 20 — Customer Door, Roles, Cross-Tenant Walls & WhatsApp Channel", () => {
  it("TENANT-01: resolves company from session and blocks cross-tenant override", () => {
    const resolver = new TenantResolver();
    resolver.registerSession({ sessionId: "s-a", userId: "u-a", activeOrganizationId: "shop-a" });
    resolver.setMembership({ userId: "u-a", companyId: "shop-a", role: "owner", active: true });

    const ok = resolver.resolveFromSession("s-a");
    expect(ok.companyId).toBe("shop-a");
    expect(() => resolver.resolveFromSession("s-a", "shop-b")).toThrow("cross-tenant company override rejected");
  });

  it("TENANT-02: refuses removed member on the very next request", () => {
    const resolver = new TenantResolver();
    resolver.registerSession({ sessionId: "s-rev", userId: "u-rev", activeOrganizationId: "shop-a" });
    resolver.setMembership({ userId: "u-rev", companyId: "shop-a", role: "reviewer", active: false });

    expect(() => resolver.resolveFromSession("s-rev")).toThrow("membership revoked");
  });

  it("ROLE-01: enforces owner / reviewer / viewer permissions in code", () => {
    expect(() => assertRoleAllowed("viewer", "read_books")).not.toThrow();
    expect(() => assertRoleAllowed("viewer", "approve_close")).toThrow("FORBIDDEN");
    expect(() => assertRoleAllowed("reviewer", "approve_close")).not.toThrow();
    expect(() => assertRoleAllowed("reviewer", "invite_member")).toThrow("FORBIDDEN");
    expect(() => assertRoleAllowed("owner", "invite_member")).not.toThrow();
  });

  it("WA-01: refuses bad signature, invites unlinked numbers, dedupes, and blocks chat approvals", () => {
    const wa = new WhatsAppChannel();
    wa.linkPhoneWithVerifiedCode({ phone: "+923000000001", userId: "u-a", companyId: "shop-a", role: "owner" });

    expect(
      wa.handleWebhook({ messageId: "m1", fromPhone: "+923000000001", text: "hi", signature: "bad", expectedSecret: "good" }).status
    ).toBe("REFUSED");

    expect(
      wa.handleWebhook({ messageId: "m2", fromPhone: "+923009999999", text: "hi", signature: "good", expectedSecret: "good" }).status
    ).toBe("INVITE_SENT");

    expect(
      wa.handleWebhook({ messageId: "m3", fromPhone: "+923000000001", text: "paid 4250", signature: "good", expectedSecret: "good" }).status
    ).toBe("PROCESSED");

    expect(
      wa.handleWebhook({ messageId: "m3", fromPhone: "+923000000001", text: "paid 4250", signature: "good", expectedSecret: "good" }).status
    ).toBe("DUPLICATE_IGNORED");

    expect(
      wa.handleWebhook({ messageId: "m4", fromPhone: "+923000000001", text: "approve", signature: "good", expectedSecret: "good" }).status
    ).toBe("REFUSED");

    expect(
      wa.handleWebhook({
        messageId: "m5",
        fromPhone: "+923000000001",
        text: "show shop-b balance",
        claimedCompanyInText: "shop-b",
        signature: "good",
        expectedSecret: "good"
      }).status
    ).toBe("REFUSED");
  });
});