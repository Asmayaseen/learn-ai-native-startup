import { describe, it, expect } from "vitest";
import { EnterpriseSsoService, SANDBOX_TENANT_ID } from "../../src/auth/sso.js";

describe("Step 47 — Enterprise SSO Isolation & Nightly Sandbox Reset", () => {
  it("SSO-01: allows users only from the company's registered IdP domain", () => {
    const sso = new EnterpriseSsoService();
    sso.registerProvider({
      companyId: "firm-a",
      protocol: "oidc",
      issuerUrl: "https://idp.firma.example",
      allowedDomain: "firma.example"
    });
    sso.registerProvider({
      companyId: "firm-b",
      protocol: "saml",
      issuerUrl: "https://idp.firmb.example",
      allowedDomain: "firmb.example"
    });

    expect(sso.authenticateSsoUser("staff@firma.example", "firm-a").ok).toBe(true);
    expect(() => sso.authenticateSsoUser("staff@firmb.example", "firm-a")).toThrow("SSO_DOMAIN_MISMATCH");
    expect(() => sso.authenticateSsoUser("staff@firma.example", "firm-c")).toThrow("SSO_NOT_CONFIGURED");
  });

  it("SBX-01: sandbox holds synthetic data only, resets nightly, and blocks cross-tenant access", () => {
    const sso = new EnterpriseSsoService();
    sso.seedSandboxEntry("TEMP_DEMO_ITEM");
    expect(sso.getSandboxEntries(SANDBOX_TENANT_ID)).toHaveLength(1);
    expect(() => sso.getSandboxEntries("firm-a")).toThrow("SANDBOX_ISOLATION_DENIED");

    const reset = sso.resetSandboxNightly();
    expect(reset.cleared).toBe(1);
    expect(reset.active[0]).toContain("SYNTHETIC");
  });
});