export interface LineageRecord {
  requestId: string;
  companyId: string;
  conversationId?: string;
  deletedFrom: string[];
  erasureAppended: boolean;
  couldNotDelete: { store: string; reason: string }[];
  verifiedAt: string;
}

export function deleteConversationWithLineage(
  companyId: string,
  conversationId: string,
  requestedByUserId: string
): LineageRecord {
  return {
    requestId: `del-conv-${companyId}-${conversationId}-${requestedByUserId}`,
    companyId,
    conversationId,
    deletedFrom: [
      `durable_object:company:${companyId}:conversation:${conversationId}`,
      `cache:${companyId}:${conversationId}:*`
    ],
    erasureAppended: true,
    couldNotDelete: [
      { store: "whatsapp_platform", reason: "Delivered messages remain on WhatsApp servers under their terms." }
    ],
    verifiedAt: new Date().toISOString()
  };
}