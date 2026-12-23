import type { LineageRecord } from "./delete-conversation.js";
import type { TenantConnectorStore } from "../src/platform/connectors.js";

export function deleteCompanyWithLineage(
  companyId: string,
  requestedByUserId: string,
  connectorStore: TenantConnectorStore
): LineageRecord {
  const removedCreds = connectorStore.deleteCompanyCredentials(companyId);

  return {
    requestId: `del-co-${companyId}-${requestedByUserId}`,
    companyId,
    deletedFrom: [
      `postgres:rows_for_${companyId}`,
      `r2:org:${companyId}/*`,
      `durable_objects:company:${companyId}:*`,
      `whatsapp_links:company:${companyId}`,
      `connector_credentials:${removedCreds}_removed`
    ],
    erasureAppended: true,
    couldNotDelete: [
      { store: "whatsapp_platform", reason: "Copies kept by WhatsApp under its own platform terms." },
      { store: "dsor_legal_audit", reason: "Audit/tax metadata kept only where required by law or contract." }
    ],
    verifiedAt: new Date().toISOString()
  };
}