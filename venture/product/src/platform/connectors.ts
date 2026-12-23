export interface ConnectorCredential {
  companyId: string;
  provider: "bank-feed" | "quickbooks" | "xero";
  secretRef: string; // Never raw secret in code/logs
}

export class TenantConnectorStore {
  private creds = new Map<string, ConnectorCredential>();

  setCredential(cred: ConnectorCredential) {
    this.creds.set(`${cred.companyId}:${cred.provider}`, cred);
  }

  // Strictly resolves credentials from the verified assignment companyId
  getCredentialForCompany(
    companyId: string,
    provider: ConnectorCredential["provider"]
  ): ConnectorCredential {
    const cred = this.creds.get(`${companyId}:${provider}`);
    if (!cred) {
      throw new Error(`CONNECTOR_NOT_CONFIGURED: ${provider} for ${companyId}`);
    }
    return cred;
  }

  deleteCompanyCredentials(companyId: string): number {
    let removed = 0;
    for (const key of [...this.creds.keys()]) {
      if (key.startsWith(`${companyId}:`)) {
        this.creds.delete(key);
        removed++;
      }
    }
    return removed;
  }
}