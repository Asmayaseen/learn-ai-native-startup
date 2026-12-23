import { assertRoleAllowed, type MemberRole } from "../auth/roles.js";

export const PAYLOAD_BUDGET_BYTES = 16 * 1024; // 16 KB

export interface ReviewItem {
  id: string;
  description: string; // UNTRUSTED customer text
  amount: string;
  suggestedCategory: string;
  reason: string;
  decision?: "ACCEPTED" | "CORRECTED";
  correctedCategory?: string;
}

export interface ReviewScreenPayload {
  uiUri: string;
  companyId: string;
  period: string;
  canApprove: boolean;
  items: ReviewItem[];
  textAnswer: string;
}

export function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function draftObjectKey(orgId: string, userId: string): string {
  return `org:${orgId}:user:${userId}`;
}

export class ReviewAppService {
  private drafts = new Map<string, Record<string, { decision: "ACCEPTED" | "CORRECTED"; correctedCategory?: string }>>();

  // Hidden screen-only tool: STILL checked in code on every call
  saveReviewDraft(
    ctx: { companyId: string; userId: string; role: MemberRole },
    itemId: string,
    decision: "ACCEPTED" | "CORRECTED",
    correctedCategory?: string
  ): { ok: boolean; error?: string } {
    if (ctx.role === "viewer") {
      return { ok: false, error: "FORBIDDEN: viewers cannot modify review drafts." };
    }
    const key = draftObjectKey(ctx.companyId, ctx.userId);
    const current = this.drafts.get(key) ?? {};
    current[itemId] = { decision, correctedCategory };
    this.drafts.set(key, current);
    return { ok: true };
  }

  buildScreenPayload(
    ctx: { companyId: string; userId: string; role: MemberRole },
    period: string,
    items: ReviewItem[]
  ): ReviewScreenPayload {
    const key = draftObjectKey(ctx.companyId, ctx.userId);
    const saved = this.drafts.get(key) ?? {};

    const mergedItems: ReviewItem[] = items.map((item) => {
      const d = saved[item.id];
      return {
        ...item,
        description: escapeHtml(item.description),
        reason: escapeHtml(item.reason),
        decision: d?.decision ?? item.decision,
        correctedCategory: d?.correctedCategory ?? item.correctedCategory
      };
    });

    const canApprove = (() => {
      try {
        assertRoleAllowed(ctx.role, "approve_close");
        return true;
      } catch {
        return false;
      }
    })();

    const textLines = mergedItems.map(
      (i, idx) => `${idx + 1}. ${i.description} (${i.amount}) -> Suggested: ${i.suggestedCategory}${i.decision ? ` [${i.decision}]` : ""}`
    );
    const textAnswer =
      `Review Open Questions for ${period} (${mergedItems.length} items):\n` +
      textLines.join("\n") +
      (canApprove ? "\nYou may approve this close when all items are resolved." : "\nRead-only view: reviewer or owner role required to approve.");

    const payload: ReviewScreenPayload = {
      uiUri: "ui://ledger-desk/review-open-questions",
      companyId: ctx.companyId,
      period,
      canApprove,
      items: mergedItems,
      textAnswer
    };

    const bytes = new TextEncoder().encode(JSON.stringify(payload)).length;
    if (bytes > PAYLOAD_BUDGET_BYTES) {
      throw new Error(`PAYLOAD_BUDGET_EXCEEDED: ${bytes} bytes > ${PAYLOAD_BUDGET_BYTES}`);
    }

    return payload;
  }
}