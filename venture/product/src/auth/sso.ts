export const SANDBOX_TENANT_ID = "sandbox:demo";

export interface SsoProviderConfig {
  companyId: string;
  protocol: "oidc" | "saml";
  issuerUrl: string;
  allowedDomain: string;
}

export class EnterpriseSsoService {
  private providers = new Map<string, SsoProviderConfig>(); // companyId -> config
  private sandboxEntries: string[] = [];

  registerProvider(config: SsoProviderConfig) {
    this.providers.set(config.companyId, config);
  }

  // Strictly enforces that a user from an IdP domain can ONLY join that company's organization
  authenticateSsoUser(email: string, targetCompanyId: string): { companyId: string; email: string; ok: true } {
    const config = this.providers.get(targetCompanyId);
    if (!config) {
      throw new Error(`SSO_NOT_CONFIGURED: no IdP registered for ${targetCompanyId}`);
    }
    const domain = email.split("@")[1]?.toLowerCase();
    if (!domain || domain !== config.allowedDomain.toLowerCase()) {
      throw new Error(`SSO_DOMAIN_MISMATCH: user domain cannot join ${targetCompanyId}`);
    }
    return { companyId: targetCompanyId, email, ok: true };
  }

  // Sandbox tenant: synthetic data only, resets nightly
  seedSandboxEntry(entry: string) {
    this.sandboxEntries.push(entry);
  }

  getSandboxEntries(callerTenantId: string): string[] {
    if (callerTenantId !== SANDBOX_TENANT_ID) {
      throw new Error("SANDBOX_ISOLATION_DENIED: only sandbox:demo may read sandbox entries");
    }
    return [...this.sandboxEntries];
  }

  resetSandboxNightly(): { cleared: number; active: string[] } {
    const cleared = this.sandboxEntries.length;
    this.sandboxEntries = ["SYNTHETIC: Sample Flour Purchase 4,250.00 PKR"];
    return { cleared, active: [...this.sandboxEntries] };
  }
}