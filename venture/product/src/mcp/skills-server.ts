import type { MemberRole } from "../auth/roles.js";
import { ComplianceService } from "../security/compliance.js";

export interface SkillRecord {
  id: string;
  scope: "shared" | "company";
  companyId?: string;
  version: string;
  status: "draft" | "approved";
  approvedBy?: string;
  ksorRef?: string;
  content: string;
}

export interface SkillsResponse<T> {
  data: T;
  cacheControl: "public, max-age=300" | "private, no-store";
}

export class McpSkillsService {
  private skills: SkillRecord[] = [];
  private allowedConnectRoles = new Map<string, Set<MemberRole>>(); // companyId -> roles allowed to connect
  private compliance: ComplianceService;

  constructor(compliance = new ComplianceService()) {
    this.compliance = compliance;
  }

  setAllowedConnectRoles(companyId: string, roles: MemberRole[]) {
    this.allowedConnectRoles.set(companyId, new Set(roles));
  }

  assertCanConnect(companyId: string, role: MemberRole) {
    const allowed = this.allowedConnectRoles.get(companyId);
    if (allowed && !allowed.has(role)) {
      throw new Error(`CONNECT_FORBIDDEN: role "${role}" is not allowed to connect for ${companyId}`);
    }
  }

  addSkillDraft(skill: Omit<SkillRecord, "status" | "approvedBy">): SkillRecord {
    const rec: SkillRecord = { ...skill, status: "draft" };
    this.skills.push(rec);
    return rec;
  }

  approveSkill(
    skillId: string,
    version: string,
    approverUserId: string,
    approverRole: MemberRole | "human:expert",
    companyIdForAudit: string
  ) {
    const rec = this.skills.find((s) => s.id === skillId && s.version === version);
    if (!rec) throw new Error("SKILL_NOT_FOUND");
    if (rec.scope === "shared" && approverRole !== "human:expert") {
      throw new Error("FORBIDDEN: shared skills require human:expert approval");
    }
    if (rec.scope === "company" && approverRole !== "owner") {
      throw new Error("FORBIDDEN: per-company skills require owner approval");
    }
    rec.status = "approved";
    rec.approvedBy = approverUserId;
    this.compliance.recordAuditEvent({
      companyId: companyIdForAudit,
      actorUserId: approverUserId,
      eventType: "ADMIN_ACTION",
      detail: `Approved skill ${skillId}@${version}`
    });
  }

  // Always tenant-scoped + private cache whenever caller-specific results are included
  listSkillsForCaller(companyId: string, role: MemberRole): SkillsResponse<SkillRecord[]> {
    this.assertCanConnect(companyId, role);
    const visible = this.skills.filter(
      (s) => s.status === "approved" && (s.scope === "shared" || s.companyId === companyId)
    );
    return {
      data: visible,
      cacheControl: "private, no-store"
    };
  }

  getSkillForCaller(companyId: string, role: MemberRole, skillId: string): SkillsResponse<SkillRecord> {
    this.assertCanConnect(companyId, role);
    const found = this.skills.find(
      (s) =>
        s.id === skillId &&
        s.status === "approved" &&
        (s.scope === "shared" || s.companyId === companyId)
    );
    if (!found) {
      throw new Error("SKILL_NOT_FOUND_OR_FORBIDDEN");
    }
    return {
      data: found,
      cacheControl: found.scope === "company" ? "private, no-store" : "public, max-age=300"
    };
  }
}