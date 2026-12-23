import { createHash, createHmac, randomBytes } from "node:crypto";
import { TOOL_REGISTRY } from "../tools/registry.js";
import { assertRoleAllowed, type ActionName, type MemberRole } from "../auth/roles.js";

export interface StoredApiKey {
  id: string;
  companyId: string;
  role: MemberRole;
  keyHash: string; // Stored ONLY as SHA-256 hash
  revoked: boolean;
}

function hashKey(rawKey: string): string {
  return createHash("sha256").update(rawKey).digest("hex");
}

export class PublicApiGateway {
  private keys: StoredApiKey[] = [];
  private seenWebhookIds = new Set<string>();

  // Issues key once; stores only SHA-256 hash
  createApiKey(companyId: string, role: MemberRole): { keyId: string; rawKeyOnce: string } {
    const rawKeyOnce = `ld_${randomBytes(16).toString("hex")}`;
    const keyId = `key_${this.keys.length + 1}`;
    this.keys.push({
      id: keyId,
      companyId,
      role,
      keyHash: hashKey(rawKeyOnce),
      revoked: false
    });
    return { keyId, rawKeyOnce };
  }

  revokeApiKey(companyId: string, keyId: string) {
    const k = this.keys.find((x) => x.id === keyId && x.companyId === companyId);
    if (k) k.revoked = true;
  }

  authenticateAndAuthorize(
    rawKey: string,
    action: ActionName,
    claimedCompanyId?: string
  ): { companyId: string; role: MemberRole } {
    const h = hashKey(rawKey);
    const stored = this.keys.find((x) => x.keyHash === h);
    if (!stored || stored.revoked) {
      throw new Error("UNAUTHORIZED: invalid or revoked API key");
    }
    if (claimedCompanyId && claimedCompanyId !== stored.companyId) {
      throw new Error("FORBIDDEN: API key cannot access another company");
    }
    assertRoleAllowed(stored.role, action);
    return { companyId: stored.companyId, role: stored.role };
  }

  generateOpenApiSpec(): Record<string, unknown> {
    const paths: Record<string, unknown> = {};
    for (const tool of TOOL_REGISTRY) {
      paths[`/api/v1/tools/${tool.name}`] = {
        post: {
          summary: tool.description,
          "x-required-role": tool.requiredRole,
          "x-read-only": tool.readOnly
        }
      };
    }
    return { openapi: "3.1.0", info: { title: "Ledger Desk Public API", version: "1.0.0" }, paths };
  }

  signWebhook(payload: string, secret: string): string {
    return createHmac("sha256", secret).update(payload).digest("hex");
  }

  receiveWebhookOnce(eventId: string, payload: string, signature: string, secret: string): boolean {
    if (this.signWebhook(payload, secret) !== signature) {
      throw new Error("INVALID_WEBHOOK_SIGNATURE");
    }
    if (this.seenWebhookIds.has(eventId)) return false;
    this.seenWebhookIds.add(eventId);
    return true;
  }
}