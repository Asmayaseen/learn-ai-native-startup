export interface ApprovalRequest {
  token: string;
  companyId: string;
  entryKey: string;
  expiresAtMs: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | "EXPIRED";
}

export function conversationObjectName(companyId: string, conversationId: string): string {
  return `company:${companyId}:conversation:${conversationId}`;
}

export function decideApproval(
  req: ApprovalRequest,
  tokenProvided: string,
  action: "APPROVE" | "REJECT",
  nowMs: number
): ApprovalRequest {
  if (req.token !== tokenProvided) {
    throw new Error("INVALID_APPROVAL_SIGNATURE");
  }
  if (nowMs > req.expiresAtMs) {
    return { ...req, status: "EXPIRED" };
  }
  if (req.status !== "PENDING") {
    return req;
  }
  return { ...req, status: action === "APPROVE" ? "APPROVED" : "REJECTED" };
}