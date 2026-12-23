import { describe, it, expect } from "vitest";
import { PrivacyModule } from "../../src/privacy/filter.js";

describe("Step 31 — Privacy Filter, Canaries, Fail-Closed & Tenant Mapping", () => {
  it("PRIV-01: canary values never appear in masked output", () => {
    const privacy = new PrivacyModule();
    const input = "Paid 45,000, account 0123-4567-8901, email canary@example.test, phone 555 0142";
    const masked = privacy.mask(input);

    expect(masked).not.toContain("0123-4567-8901");
    expect(masked).not.toContain("canary@example.test");
    expect(masked).not.toContain("555 0142");
    expect(masked).toContain("[ACCOUNT_NUMBER]");
    expect(masked).toContain("[PRIVATE_EMAIL]");
    expect(masked).toContain("[PRIVATE_PHONE]");
  });

  it("PRIV-02: maskAndRestore keeps mapping scoped per company and restores in code", () => {
    const privacy = new PrivacyModule();
    const { maskedText } = privacy.maskAndRestore("shop-a", "Account 9999-8888-7777");
    expect(maskedText).not.toContain("9999-8888-7777");

    // Shop A restores real value
    expect(privacy.restore("shop-a", maskedText)).toContain("9999-8888-7777");
    // Shop B cannot restore Shop A's placeholder
    expect(privacy.restore("shop-b", maskedText)).not.toContain("9999-8888-7777");

    // Deletion clears mapping
    privacy.deleteCompanyMappings("shop-a");
    expect(privacy.restore("shop-a", maskedText)).not.toContain("9999-8888-7777");
  });

  it("PRIV-03: fails closed when filter container is unavailable", () => {
    const privacy = new PrivacyModule();
    privacy.setFilterAvailable(false);
    expect(() => privacy.mask("Account 0123-4567-8901")).toThrow("PRIVACY_FILTER_UNAVAILABLE");
  });
});