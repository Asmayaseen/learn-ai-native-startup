import type { MemberRole } from "./roles.js";

export interface SessionRecord {
  sessionId: string;
  userId: string;
  activeOrganizationId: string;
}

export interface MembershipRecord {
  userId: string;
  companyId: string;
  role: MemberRole;
  active: boolean;
}

export interface ResolvedTenant {
  userId: string;
  companyId: string;
  role: MemberRole;
}

export class TenantResolver {
  private sessions = new Map<string, SessionRecord>();
  private memberships: MembershipRecord[] = [];

  registerSession(session: SessionRecord) {
    this.sessions.set(session.sessionId, session);
  }

  setMembership(membership: MembershipRecord) {
    const idx = this.memberships.findIndex(
      (m) => m.userId === membership.userId && m.companyId === membership.companyId
    );
    if (idx >= 0) this.memberships[idx] = membership;
    else this.memberships.push(membership);
  }

  // ALWAYS resolves company & role from verified session + live membership table.
  // Rejects any caller-supplied companyId that does not match the session.
  resolveFromSession(sessionId: string, claimedCompanyId?: string): ResolvedTenant {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error("UNAUTHORIZED: invalid session");

    const membership = this.memberships.find(
      (m) => m.userId === session.userId && m.companyId === session.activeOrganizationId
    );
    if (!membership || !membership.active) {
      throw new Error("FORBIDDEN: membership revoked or not found");
    }

    if (claimedCompanyId && claimedCompanyId !== membership.companyId) {
      throw new Error("FORBIDDEN: cross-tenant company override rejected");
    }

    return {
      userId: session.userId,
      companyId: membership.companyId,
      role: membership.role
    };
  }
}