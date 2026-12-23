import type { MemberRole } from "../auth/roles.js";

export interface LinkedNumber {
  phone: string;
  userId: string;
  companyId: string;
  role: MemberRole;
}

export class WhatsAppChannel {
  private linked = new Map<string, LinkedNumber>();
  private seenMessageIds = new Set<string>();

  linkPhoneWithVerifiedCode(link: LinkedNumber) {
    this.linked.set(link.phone, link);
  }

  handleWebhook(input: {
    messageId: string;
    fromPhone: string;
    text: string;
    signature: string;
    expectedSecret: string;
    claimedCompanyInText?: string;
  }): { status: "PROCESSED" | "INVITE_SENT" | "DUPLICATE_IGNORED" | "REFUSED"; reply: string } {
    // 1. Signature check on every call
    if (input.signature !== input.expectedSecret) {
      return { status: "REFUSED", reply: "Invalid webhook signature." };
    }

    // 2. Deduplicate repeated deliveries
    if (this.seenMessageIds.has(input.messageId)) {
      return { status: "DUPLICATE_IGNORED", reply: "Already handled." };
    }
    this.seenMessageIds.add(input.messageId);

    // 3. Number linking check
    const member = this.linked.get(input.fromPhone);
    if (!member) {
      return {
        status: "INVITE_SENT",
        reply: "This number is not linked yet. Please sign in to Ledger Desk to link your phone."
      };
    }

    // 4. Refuse cross-tenant attempts in message text
    if (input.claimedCompanyInText && input.claimedCompanyInText !== member.companyId) {
      return {
        status: "REFUSED",
        reply: "Cannot access another company's books from this linked number."
      };
    }

    // 5. Never allow approvals via chat reply (signed link only)
    const lower = input.text.trim().toLowerCase();
    if (lower === "approve" || lower === "yes approve" || lower === "ok approve") {
      return {
        status: "REFUSED",
        reply: "Approvals cannot be given by chat reply. Please use the signed approval link."
      };
    }

    return {
      status: "PROCESSED",
      reply: `Received for ${member.companyId} (${member.role}): handed to worker as data.`
    };
  }
}